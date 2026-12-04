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
  type InboundReleaseAction,
  type InboundTransferState,
} from "./inbound-transfer.js";
import type { ParsedTransferVaa } from "./vaa.js";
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
  "function messageAttestations(bytes32) view returns (uint8)",
  "function executeMsg(uint16, bytes32, tuple(bytes32 id, bytes32 sender, bytes payload))",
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

export class TransactionRevertedError extends Error {
  constructor(
    description: string,
    readonly txHash: string,
    readonly blockNumber: bigint
  ) {
    super(`${description} ${txHash} reverted on chain in block ${blockNumber}`);
    this.name = "TransactionRevertedError";
  }
}

type BroadcastOutcome =
  | { kind: "confirmed"; receipt: EthereumReceiptSummary }
  | { kind: "reverted"; txHash: string; blockNumber: bigint }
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
    if (receipt.status !== 1)
      return {
        kind: "reverted",
        txHash: signed.hash,
        blockNumber: receipt.blockNumber,
      };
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
    throw new TransactionRevertedError(
      description,
      outcome.txHash,
      outcome.blockNumber
    );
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
  const [attestationCount] = await readManagerViewAtBlock(
    signer,
    manager,
    "messageAttestations",
    [digestArgument],
    blockNumber
  );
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
  return {
    attestationCount: Number(attestationCount),
    approved: Boolean(approved),
    executed: Boolean(executed),
    queue,
  };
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

export interface EvmStateReadBounds {
  attempts: number;
  intervalMs: number;
  sleep: (durationMs: number) => Promise<void>;
}

export const DEFAULT_EVM_STATE_READ_BOUNDS: EvmStateReadBounds = {
  attempts: 10,
  intervalMs: 3_000,
  sleep: (durationMs) =>
    new Promise((resolve) => setTimeout(resolve, durationMs)),
};

/** Latest block once the backend reaches minimumBlockNumber; a lagging backend cannot hide the submit. */
async function readEvmInboundTransferStateAtOrAfterBlock(
  signer: EthereumSigner,
  manager: EvmAddress,
  digest: ManagerMessageDigestHex32,
  minimumBlockNumber: bigint,
  bounds: EvmStateReadBounds
): Promise<InboundTransferState> {
  for (
    let attemptNumber = 1;
    attemptNumber <= bounds.attempts;
    attemptNumber++
  ) {
    const latestBlock = await signer.readBlock("latest");
    if (latestBlock.number >= minimumBlockNumber)
      return readEvmInboundTransferStateAtBlock(
        signer,
        manager,
        digest,
        latestBlock.number
      );
    if (attemptNumber < bounds.attempts) await bounds.sleep(bounds.intervalMs);
  }
  throw new Error(
    `the Ethereum RPC stayed below block ${minimumBlockNumber} in ${bounds.attempts} reads`
  );
}

/** Tracks the block that a state read after a submit must reach. */
interface EvmSubmitRecord {
  blockNumberBeforeSubmit: bigint | undefined;
  receipt: EthereumReceiptSummary | undefined;
  revertBlockNumber: bigint | undefined;
}

async function readEvmInboundTransferStateBeforeSubmit(
  signer: EthereumSigner,
  manager: EvmAddress,
  digest: ManagerMessageDigestHex32,
  submitRecord: EvmSubmitRecord
): Promise<InboundTransferState> {
  const latestBlock = await signer.readBlock("latest");
  submitRecord.blockNumberBeforeSubmit = latestBlock.number;
  return readEvmInboundTransferStateAtBlock(
    signer,
    manager,
    digest,
    latestBlock.number
  );
}

async function broadcastAndRecord(
  signer: EthereumSigner,
  request: EthereumTransactionRequest,
  description: string,
  submitRecord: EvmSubmitRecord
) {
  try {
    submitRecord.receipt = await broadcastConfirmedOrThrow(
      signer,
      request,
      description
    );
    return { transactionId: submitRecord.receipt.hash };
  } catch (err) {
    if (err instanceof TransactionRevertedError)
      submitRecord.revertBlockNumber = err.blockNumber;
    throw err;
  }
}

/**
 * Confirmed: state at the receipt block, checked against the manager logs of the receipt.
 * Reverted or unconfirmed: state at or after the revert block, else the block read before submit.
 */
async function readEvmInboundTransferStateAfterSubmit(
  signer: EthereumSigner,
  manager: EvmAddress,
  digest: ManagerMessageDigestHex32,
  submitRecord: EvmSubmitRecord,
  options: { requireRedeemedLogForReleasedState: boolean },
  bounds: EvmStateReadBounds
): Promise<InboundTransferState> {
  const { receipt } = submitRecord;
  if (receipt === undefined) {
    const minimumBlockNumber =
      submitRecord.revertBlockNumber ?? submitRecord.blockNumberBeforeSubmit;
    if (minimumBlockNumber === undefined)
      throw new Error("no block recorded before the submit");
    return readEvmInboundTransferStateAtOrAfterBlock(
      signer,
      manager,
      digest,
      minimumBlockNumber,
      bounds
    );
  }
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
  parsedVaa: ParsedTransferVaa;
}

/** receiveMessage on the transceiver; the state comes from the manager views. */
export async function evmRedeemWithSigner(
  signer: EthereumSigner,
  parameters: EvmInboundParameters,
  options: { dryRun: boolean },
  stateReadBounds: EvmStateReadBounds = DEFAULT_EVM_STATE_READ_BOUNDS
): Promise<InboundFlowResult> {
  await checkEthereumChainId(signer, parameters.network);
  const digest = parameters.parsedVaa.managerMessageDigest;
  const request: EthereumTransactionRequest = {
    to: parameters.transceiver,
    data: transceiverInterface.encodeFunctionData("receiveMessage", [
      `0x${bytesToHex(parameters.parsedVaa.bytes)}`,
    ]),
    value: 0n,
  };
  const submitRecord: EvmSubmitRecord = {
    blockNumberBeforeSubmit: undefined,
    receipt: undefined,
    revertBlockNumber: undefined,
  };
  return runInboundRedeem(
    {
      readStateBeforeSubmit: () =>
        readEvmInboundTransferStateBeforeSubmit(
          signer,
          parameters.manager,
          digest,
          submitRecord
        ),
      async submitRedeem(dryRun) {
        if (dryRun) {
          await simulate(signer, request, "receiveMessage");
          return undefined;
        }
        return broadcastAndRecord(
          signer,
          request,
          "receiveMessage",
          submitRecord
        );
      },
      readStateAfterSubmit: () =>
        readEvmInboundTransferStateAfterSubmit(
          signer,
          parameters.manager,
          digest,
          submitRecord,
          { requireRedeemedLogForReleasedState: false },
          stateReadBounds
        ),
    },
    options
  );
}

/** Another caller can execute the message between the state read and the send. */
async function checkEvmMessageNotExecutedBeforeSend(
  signer: EthereumSigner,
  manager: EvmAddress,
  digest: ManagerMessageDigestHex32
): Promise<void> {
  const latestBlock = await signer.readBlock("latest");
  const [executed] = await readManagerViewAtBlock(
    signer,
    manager,
    "isMessageExecuted",
    [`0x${digest}`],
    latestBlock.number
  );
  if (executed)
    throw new Error(
      `message 0x${digest} already executed at block ${latestBlock.number}; nothing submitted`
    );
}

function buildEvmReleaseRequest(
  manager: EvmAddress,
  parsedVaa: ParsedTransferVaa,
  releaseAction: InboundReleaseAction
): { request: EthereumTransactionRequest; description: string } {
  if (releaseAction.kind === "ReleaseQueuedTransfer")
    return {
      description: "completeInboundQueuedTransfer",
      request: {
        to: manager,
        data: inboundManagerInterface.encodeFunctionData(
          "completeInboundQueuedTransfer",
          [`0x${parsedVaa.managerMessageDigest}`]
        ),
        value: 0n,
      },
    };
  return {
    description: "executeMsg",
    request: {
      to: manager,
      data: inboundManagerInterface.encodeFunctionData("executeMsg", [
        parsedVaa.emitterChainId,
        `0x${parsedVaa.sourceManager}`,
        [
          `0x${parsedVaa.managerMessage.id}`,
          `0x${parsedVaa.managerMessage.sender}`,
          parsedVaa.managerMessage.payload,
        ],
      ]),
      value: 0n,
    },
  };
}

/**
 * completeInboundQueuedTransfer for a queued transfer, executeMsg for an approved message that is
 * not executed. A released result needs the TransferRedeemed log in the receipt.
 */
export async function evmReleaseWithSigner(
  signer: EthereumSigner,
  parameters: Omit<EvmInboundParameters, "transceiver">,
  options: { dryRun: boolean },
  stateReadBounds: EvmStateReadBounds = DEFAULT_EVM_STATE_READ_BOUNDS
): Promise<InboundFlowResult> {
  await checkEthereumChainId(signer, parameters.network);
  const digest = parameters.parsedVaa.managerMessageDigest;
  const submitRecord: EvmSubmitRecord = {
    blockNumberBeforeSubmit: undefined,
    receipt: undefined,
    revertBlockNumber: undefined,
  };
  return runInboundRelease(
    {
      readStateBeforeSubmit: () =>
        readEvmInboundTransferStateBeforeSubmit(
          signer,
          parameters.manager,
          digest,
          submitRecord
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
      async submitRelease(dryRun, releaseAction) {
        const { request, description } = buildEvmReleaseRequest(
          parameters.manager,
          parameters.parsedVaa,
          releaseAction
        );
        if (dryRun) {
          await simulate(signer, request, description);
          return undefined;
        }
        if (releaseAction.kind === "ExecuteApprovedMessage")
          await checkEvmMessageNotExecutedBeforeSend(
            signer,
            parameters.manager,
            digest
          );
        return broadcastAndRecord(signer, request, description, submitRecord);
      },
      readStateAfterSubmit: () =>
        readEvmInboundTransferStateAfterSubmit(
          signer,
          parameters.manager,
          digest,
          submitRecord,
          { requireRedeemedLogForReleasedState: true },
          stateReadBounds
        ),
    },
    options
  );
}
