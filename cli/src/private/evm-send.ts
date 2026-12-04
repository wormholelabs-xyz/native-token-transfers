// Ethereum NTT send and redeem over an injected signer. One path per operation, chosen before
// any broadcast; a broadcast whose receipt is not confirmed ends the operation.
import { AbiCoder, Interface, id } from "ethers";

import type {
  ChainName,
  Deployment,
  NetworkName,
  PrivateRegistry,
} from "./config.js";
import { chainLegIdentity } from "./transfer-route.js";
import {
  checkEvmReceiptLogsAgreeWithState,
  classifyEvmInboundViews,
  runInboundRedeem,
  runInboundRelease,
  type EvmInboundQueue,
  type EvmInboundViews,
  type InboundFlowResult,
  type InboundTransferState,
} from "./inbound-transfer.js";
import { bytesToHex } from "./hex.js";
import {
  parseHex32,
  type EvmAddress,
  type Hex32,
  type ManagerMessageDigestHex32,
  type RawAmount,
} from "./types.js";

export const EVM_RECEIPT_CONFIRMATIONS = 1;
export const EVM_RECEIPT_WAIT_TIMEOUT_MS = 180_000;

const ETHEREUM_CHAIN_ID_BY_NETWORK: Record<NetworkName, bigint> = {
  Mainnet: 1n,
  Testnet: 11155111n,
};

// Encoded empty TransceiverInstructions; the 3-argument transfer passes new bytes(1).
const EMPTY_TRANSCEIVER_INSTRUCTIONS = "0x00";
const LOG_MESSAGE_PUBLISHED_TOPIC = id(
  "LogMessagePublished(address,uint64,uint32,bytes,uint8)"
);

const managerInterface = new Interface([
  "function getPeer(uint16) view returns (tuple(bytes32 peerAddress, uint8 tokenDecimals))",
  "function quoteDeliveryPrice(uint16, bytes) view returns (uint256[], uint256)",
  "function transfer(uint256, uint16, bytes32) payable returns (uint64)",
]);
const tokenInterface = new Interface([
  "function allowance(address, address) view returns (uint256)",
  "function approve(address, uint256) returns (bool)",
]);
const tokenReadInterface = new Interface([
  "function decimals() view returns (uint8)",
]);
const managerTokenInterface = new Interface([
  "function token() view returns (address)",
]);
const transceiverInterface = new Interface(["function receiveMessage(bytes)"]);
const inboundManagerInterface = new Interface([
  "function isMessageApproved(bytes32) view returns (bool)",
  "function isMessageExecuted(bytes32) view returns (bool)",
  "function getInboundQueuedTransfer(bytes32) view returns (tuple(uint72 amount, uint64 txTimestamp, address recipient))",
  "function rateLimitDuration() view returns (uint64)",
  "function isPaused() view returns (bool)",
  "function completeInboundQueuedTransfer(bytes32)",
]);
// INttManager.NotImplemented(), from NttManagerNoRateLimiting queue views.
const NOT_IMPLEMENTED_REVERT_DATA = id("NotImplemented()").slice(0, 10);

export interface EthereumTransactionRequest {
  to: string;
  data: string;
  value: bigint;
}

export interface EthereumLogSummary {
  address: string;
  topics: readonly string[];
  data: string;
}

export interface EthereumReceiptSummary {
  hash: string;
  blockNumber: bigint;
  status: number;
  logs: readonly EthereumLogSummary[];
}

export type EthereumCallResult =
  | { kind: "returned"; returnData: string }
  | { kind: "reverted"; revertData: string };

export interface EthereumBlockSummary {
  number: bigint;
  timestampSeconds: bigint;
}

export interface SignedEthereumTransaction {
  signedTransactionHex: string;
  hash: string;
}

export interface EthereumSigner {
  getAddress(): Promise<string>;
  getChainId(): Promise<bigint>;
  call(request: EthereumTransactionRequest): Promise<string>;
  /** A revert resolves as "reverted"; other errors reject. */
  callAtBlock(
    request: EthereumTransactionRequest,
    blockNumber: bigint
  ): Promise<EthereumCallResult>;
  readBlock(blockTag: bigint | "latest"): Promise<EthereumBlockSummary>;
  estimateGas(request: EthereumTransactionRequest): Promise<bigint>;
  signTransaction(
    request: EthereumTransactionRequest
  ): Promise<SignedEthereumTransaction>;
  broadcastSignedTransaction(signed: SignedEthereumTransaction): Promise<void>;
  waitForReceipt(
    hash: string,
    confirmations: number,
    timeoutMs: number
  ): Promise<EthereumReceiptSummary | null>;
}

export class TransferBroadcastUnconfirmedError extends Error {
  constructor(
    readonly description: string,
    readonly txHash: string,
    cause: Error
  ) {
    super(
      `${description} was broadcast as ${txHash} but its receipt was not confirmed (${cause.message}); ` +
        `do not re-run; check the hash on an explorer`
    );
    this.name = "TransferBroadcastUnconfirmedError";
  }
}

type BroadcastOutcome =
  | { kind: "confirmed"; receipt: EthereumReceiptSummary }
  | { kind: "reverted"; txHash: string }
  | { kind: "broadcastUnconfirmed"; txHash: string; cause: Error };

/** Signs, prints the hash, then broadcasts. Every error after the signature is "unconfirmed". */
async function broadcastAndWait(
  signer: EthereumSigner,
  request: EthereumTransactionRequest,
  description: string
): Promise<BroadcastOutcome> {
  const signed = await signer.signTransaction(request);
  console.log(`  ${description}: tx ${signed.hash}`);
  try {
    await signer.broadcastSignedTransaction(signed);
    const receipt = await signer.waitForReceipt(
      signed.hash,
      EVM_RECEIPT_CONFIRMATIONS,
      EVM_RECEIPT_WAIT_TIMEOUT_MS
    );
    if (!receipt) {
      return {
        kind: "broadcastUnconfirmed",
        txHash: signed.hash,
        cause: new Error("no receipt"),
      };
    }
    if (receipt.status !== 1) return { kind: "reverted", txHash: signed.hash };
    return { kind: "confirmed", receipt };
  } catch (err) {
    return {
      kind: "broadcastUnconfirmed",
      txHash: signed.hash,
      cause: err as Error,
    };
  }
}

async function broadcastConfirmedOrThrow(
  signer: EthereumSigner,
  request: EthereumTransactionRequest,
  description: string
): Promise<EthereumReceiptSummary> {
  const outcome = await broadcastAndWait(signer, request, description);
  if (outcome.kind === "reverted") {
    throw new Error(`${description} ${outcome.txHash} reverted on chain`);
  }
  if (outcome.kind === "broadcastUnconfirmed") {
    throw new TransferBroadcastUnconfirmedError(
      description,
      outcome.txHash,
      outcome.cause
    );
  }
  return outcome.receipt;
}

async function simulate(
  signer: EthereumSigner,
  request: EthereumTransactionRequest,
  description: string
) {
  try {
    await signer.call(request);
  } catch (err) {
    throw new Error(
      `[dry-run] ${description} would revert: ${(err as Error).message}`
    );
  }
  console.log(
    `  [dry-run] ${description}: ok, ~${await signer.estimateGas(request)} gas`
  );
}

export async function checkEthereumChainId(
  signer: EthereumSigner,
  network: NetworkName
): Promise<void> {
  const chainId = await signer.getChainId();
  const expectedChainId = ETHEREUM_CHAIN_ID_BY_NETWORK[network];
  if (chainId !== expectedChainId) {
    throw new Error(
      `Ethereum RPC chain id is ${chainId}; network ${network} needs chain id ${expectedChainId}`
    );
  }
}

export async function checkManagerPeerIsRegistryManager(
  signer: EthereumSigner,
  manager: EvmAddress,
  destinationChainId: number,
  expectedPeerManager: Hex32
): Promise<void> {
  const result = await signer.call({
    to: manager,
    data: managerInterface.encodeFunctionData("getPeer", [destinationChainId]),
    value: 0n,
  });
  const [peer] = managerInterface.decodeFunctionResult("getPeer", result);
  const peerManager = parseHex32(String(peer.peerAddress));
  if (peerManager !== expectedPeerManager) {
    throw new Error(
      `NttManager ${manager} peer for chain ${destinationChainId} is 0x${peerManager}; the registry manager is 0x${expectedPeerManager}`
    );
  }
}

/** The manager token and its decimals must equal the registry values. */
export async function checkTokenMatchesRegistry(
  signer: EthereumSigner,
  manager: EvmAddress,
  token: EvmAddress,
  registryDecimals: number
): Promise<void> {
  const managerTokenResult = await signer.call({
    to: manager,
    data: managerTokenInterface.encodeFunctionData("token", []),
    value: 0n,
  });
  const [managerToken] = managerTokenInterface.decodeFunctionResult(
    "token",
    managerTokenResult
  );
  if (String(managerToken).toLowerCase() !== token.toLowerCase()) {
    throw new Error(
      `NttManager ${manager} token is ${managerToken}; the registry token is ${token}`
    );
  }
  const decimalsResult = await signer.call({
    to: token,
    data: tokenReadInterface.encodeFunctionData("decimals", []),
    value: 0n,
  });
  const [onChainDecimals] = tokenReadInterface.decodeFunctionResult(
    "decimals",
    decimalsResult
  );
  if (Number(onChainDecimals) !== registryDecimals) {
    throw new Error(
      `token ${token} has ${onChainDecimals} decimals; the registry says ${registryDecimals}`
    );
  }
}

async function quoteDeliveryPriceWei(
  signer: EthereumSigner,
  manager: EvmAddress,
  destinationChainId: number
) {
  try {
    const result = await signer.call({
      to: manager,
      data: managerInterface.encodeFunctionData("quoteDeliveryPrice", [
        destinationChainId,
        EMPTY_TRANSCEIVER_INSTRUCTIONS,
      ]),
      value: 0n,
    });
    const [, totalPriceWei] = managerInterface.decodeFunctionResult(
      "quoteDeliveryPrice",
      result
    );
    return BigInt(totalPriceWei);
  } catch (err) {
    throw new Error(`quoteDeliveryPrice failed: ${(err as Error).message}`);
  }
}

/** Wormhole core sequence from the LogMessagePublished event that the transceiver emitted. */
export function coreSequenceFromReceipt(
  receipt: EthereumReceiptSummary,
  transceiver: EvmAddress
): string | undefined {
  const transceiverTopic = AbiCoder.defaultAbiCoder()
    .encode(["address"], [transceiver])
    .toLowerCase();
  const matches = receipt.logs.filter(
    (log) =>
      log.topics[0]?.toLowerCase() === LOG_MESSAGE_PUBLISHED_TOPIC &&
      log.topics[1]?.toLowerCase() === transceiverTopic
  );
  if (matches.length !== 1) return undefined;
  const [sequence] = AbiCoder.defaultAbiCoder().decode(
    ["uint64", "uint32", "bytes", "uint8"],
    matches[0].data
  );
  return BigInt(sequence).toString();
}

export interface EvmSendParameters {
  registry: PrivateRegistry;
  deployment: Deployment;
  destinationChain: ChainName;
  rawAmount: RawAmount;
  recipient: Hex32;
}

export interface EvmSendResult {
  txHash: string;
  sequence?: string;
}

export async function evmSendWithSigner(
  signer: EthereumSigner,
  parameters: EvmSendParameters,
  options: { dryRun: boolean }
): Promise<EvmSendResult | undefined> {
  const ethereum = parameters.deployment.chains.Ethereum;
  if (!ethereum)
    throw new Error(
      `deployment "${parameters.deployment.name}" has no Ethereum leg`
    );
  const destinationChainId =
    parameters.registry.chainIds[parameters.destinationChain];
  const expectedPeerManager = chainLegIdentity(
    parameters.deployment,
    parameters.destinationChain
  ).manager;

  await checkEthereumChainId(signer, parameters.registry.network);
  await checkTokenMatchesRegistry(
    signer,
    ethereum.manager,
    ethereum.token,
    ethereum.decimals
  );
  await checkManagerPeerIsRegistryManager(
    signer,
    ethereum.manager,
    destinationChainId,
    expectedPeerManager
  );
  const deliveryPriceWei = await quoteDeliveryPriceWei(
    signer,
    ethereum.manager,
    destinationChainId
  );

  const sender = await signer.getAddress();
  const allowanceResult = await signer.call({
    to: ethereum.token,
    data: tokenInterface.encodeFunctionData("allowance", [
      sender,
      ethereum.manager,
    ]),
    value: 0n,
  });
  const [allowance] = tokenInterface.decodeFunctionResult(
    "allowance",
    allowanceResult
  );
  const approveRequest: EthereumTransactionRequest | undefined =
    BigInt(allowance) < parameters.rawAmount
      ? {
          to: ethereum.token,
          data: tokenInterface.encodeFunctionData("approve", [
            ethereum.manager,
            parameters.rawAmount,
          ]),
          value: 0n,
        }
      : undefined;
  const transferRequest: EthereumTransactionRequest = {
    to: ethereum.manager,
    data: managerInterface.encodeFunctionData("transfer", [
      parameters.rawAmount,
      destinationChainId,
      `0x${parameters.recipient}`,
    ]),
    value: deliveryPriceWei,
  };

  if (options.dryRun) {
    if (approveRequest) {
      await simulate(signer, approveRequest, "approve");
      console.log(
        "  [dry-run] transfer: not simulated, it needs the approve on chain first"
      );
    } else {
      await simulate(signer, transferRequest, "transfer");
    }
    return undefined;
  }

  if (approveRequest)
    await broadcastConfirmedOrThrow(signer, approveRequest, "approve");
  const receipt = await broadcastConfirmedOrThrow(
    signer,
    transferRequest,
    "transfer"
  );
  return {
    txHash: receipt.hash,
    sequence: coreSequenceFromReceipt(receipt, ethereum.transceiver),
  };
}

async function callManagerViewAtBlock(
  signer: EthereumSigner,
  manager: EvmAddress,
  functionName: string,
  functionArguments: readonly unknown[],
  blockNumber: bigint
): Promise<EthereumCallResult> {
  return signer.callAtBlock(
    {
      to: manager,
      data: inboundManagerInterface.encodeFunctionData(
        functionName,
        functionArguments
      ),
      value: 0n,
    },
    blockNumber
  );
}

async function readManagerViewAtBlock(
  signer: EthereumSigner,
  manager: EvmAddress,
  functionName: string,
  functionArguments: readonly unknown[],
  blockNumber: bigint
) {
  const result = await callManagerViewAtBlock(
    signer,
    manager,
    functionName,
    functionArguments,
    blockNumber
  );
  if (result.kind === "reverted")
    throw new Error(
      `NttManager ${manager} ${functionName} reverted (${result.revertData})`
    );
  return inboundManagerInterface.decodeFunctionResult(
    functionName,
    result.returnData
  );
}

/** All reads at one block. */
export async function readEvmInboundViews(
  signer: EthereumSigner,
  manager: EvmAddress,
  digest: ManagerMessageDigestHex32,
  blockNumber: bigint
): Promise<EvmInboundViews> {
  const digestArgument = `0x${digest}`;
  const [approved] = await readManagerViewAtBlock(
    signer,
    manager,
    "isMessageApproved",
    [digestArgument],
    blockNumber
  );
  const [executed] = await readManagerViewAtBlock(
    signer,
    manager,
    "isMessageExecuted",
    [digestArgument],
    blockNumber
  );
  const queueResult = await callManagerViewAtBlock(
    signer,
    manager,
    "getInboundQueuedTransfer",
    [digestArgument],
    blockNumber
  );
  let queue: EvmInboundQueue;
  if (queueResult.kind === "reverted") {
    if (queueResult.revertData.toLowerCase() !== NOT_IMPLEMENTED_REVERT_DATA)
      throw new Error(
        `NttManager ${manager} getInboundQueuedTransfer reverted (${queueResult.revertData})`
      );
    queue = { kind: "NoQueue" };
  } else {
    const [queuedTransfer] = inboundManagerInterface.decodeFunctionResult(
      "getInboundQueuedTransfer",
      queueResult.returnData
    );
    const txTimestampSeconds = BigInt(queuedTransfer.txTimestamp);
    if (txTimestampSeconds === 0n) {
      queue = { kind: "Empty" };
    } else {
      const [rateLimitDurationSeconds] = await readManagerViewAtBlock(
        signer,
        manager,
        "rateLimitDuration",
        [],
        blockNumber
      );
      queue = {
        kind: "Queued",
        txTimestampSeconds,
        rateLimitDurationSeconds: BigInt(rateLimitDurationSeconds),
      };
    }
  }
  return { approved: Boolean(approved), executed: Boolean(executed), queue };
}

async function readEvmInboundTransferStateAtBlock(
  signer: EthereumSigner,
  manager: EvmAddress,
  digest: ManagerMessageDigestHex32,
  blockTag: bigint | "latest"
): Promise<InboundTransferState> {
  const block = await signer.readBlock(blockTag);
  if (blockTag !== "latest" && block.number !== blockTag)
    throw new Error(
      `block read for ${blockTag} returned block ${block.number}`
    );
  return classifyEvmInboundViews(
    await readEvmInboundViews(signer, manager, digest, block.number),
    block.timestampSeconds
  );
}

/** State at the receipt block, checked against the receipt logs of the manager. */
async function readEvmInboundTransferStateAfterReceipt(
  signer: EthereumSigner,
  manager: EvmAddress,
  digest: ManagerMessageDigestHex32,
  receipt: EthereumReceiptSummary | undefined,
  options: { requireRedeemedLog: boolean }
): Promise<InboundTransferState> {
  if (receipt === undefined)
    return readEvmInboundTransferStateAtBlock(
      signer,
      manager,
      digest,
      "latest"
    );
  const state = await readEvmInboundTransferStateAtBlock(
    signer,
    manager,
    digest,
    receipt.blockNumber
  );
  checkEvmReceiptLogsAgreeWithState(
    receipt.logs,
    manager,
    digest,
    state,
    options
  );
  return state;
}

export interface EvmInboundParameters {
  network: NetworkName;
  manager: EvmAddress;
  transceiver: EvmAddress;
  vaaBytes: Uint8Array;
  managerMessageDigest: ManagerMessageDigestHex32;
}

/** receiveMessage on the transceiver; the state comes from the manager views. */
export async function evmRedeemWithSigner(
  signer: EthereumSigner,
  parameters: EvmInboundParameters,
  options: { dryRun: boolean }
): Promise<InboundFlowResult> {
  await checkEthereumChainId(signer, parameters.network);
  const request: EthereumTransactionRequest = {
    to: parameters.transceiver,
    data: transceiverInterface.encodeFunctionData("receiveMessage", [
      `0x${bytesToHex(parameters.vaaBytes)}`,
    ]),
    value: 0n,
  };
  let receipt: EthereumReceiptSummary | undefined;
  return runInboundRedeem(
    {
      readStateBeforeSubmit: () =>
        readEvmInboundTransferStateAtBlock(
          signer,
          parameters.manager,
          parameters.managerMessageDigest,
          "latest"
        ),
      async submitRedeem(dryRun) {
        if (dryRun) {
          await simulate(signer, request, "receiveMessage");
          return undefined;
        }
        receipt = await broadcastConfirmedOrThrow(
          signer,
          request,
          "receiveMessage"
        );
        return { transactionId: receipt.hash };
      },
      readStateAfterSubmit: () =>
        readEvmInboundTransferStateAfterReceipt(
          signer,
          parameters.manager,
          parameters.managerMessageDigest,
          receipt,
          { requireRedeemedLog: false }
        ),
    },
    options
  );
}

/** completeInboundQueuedTransfer on the manager; the receipt must hold TransferRedeemed. */
export async function evmReleaseWithSigner(
  signer: EthereumSigner,
  parameters: Omit<EvmInboundParameters, "transceiver" | "vaaBytes">,
  options: { dryRun: boolean }
): Promise<InboundFlowResult> {
  await checkEthereumChainId(signer, parameters.network);
  const request: EthereumTransactionRequest = {
    to: parameters.manager,
    data: inboundManagerInterface.encodeFunctionData(
      "completeInboundQueuedTransfer",
      [`0x${parameters.managerMessageDigest}`]
    ),
    value: 0n,
  };
  let receipt: EthereumReceiptSummary | undefined;
  return runInboundRelease(
    {
      readStateBeforeSubmit: () =>
        readEvmInboundTransferStateAtBlock(
          signer,
          parameters.manager,
          parameters.managerMessageDigest,
          "latest"
        ),
      async readManagerIsPaused() {
        const block = await signer.readBlock("latest");
        const [paused] = await readManagerViewAtBlock(
          signer,
          parameters.manager,
          "isPaused",
          [],
          block.number
        );
        return Boolean(paused);
      },
      async submitRelease(dryRun) {
        if (dryRun) {
          await simulate(signer, request, "completeInboundQueuedTransfer");
          return undefined;
        }
        receipt = await broadcastConfirmedOrThrow(
          signer,
          request,
          "completeInboundQueuedTransfer"
        );
        return { transactionId: receipt.hash };
      },
      readStateAfterSubmit: () =>
        readEvmInboundTransferStateAfterReceipt(
          signer,
          parameters.manager,
          parameters.managerMessageDigest,
          receipt,
          { requireRedeemedLog: true }
        ),
    },
    options
  );
}
