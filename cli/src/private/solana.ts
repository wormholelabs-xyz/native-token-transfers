// SolanaNtt adapter. SolanaNtt yields @solana/web3.js transactions, so this module keeps web3.js;
// address parsing uses parseSolanaAddressBytes32.
import {
  Connection,
  Keypair,
  PublicKey,
  SYSVAR_CLOCK_PUBKEY,
  Transaction,
  VersionedTransaction,
  type Signer,
} from "@solana/web3.js";
import * as splToken from "@solana/spl-token";
import * as fs from "node:fs";

import {
  deserialize,
  encoding,
  toUniversal,
  type Chain,
  type Network,
} from "@wormhole-foundation/sdk";
import { register as registerNttPayloads } from "@wormhole-foundation/sdk-definitions-ntt";
import {
  SolanaAddress,
  isVersionedTransaction,
} from "@wormhole-foundation/sdk-solana";
import { NTT, SolanaNtt } from "@wormhole-foundation/sdk-solana-ntt";

import {
  hex32ToBytes,
  hex32FromBytes,
  type Hex32,
  type RawAmount,
} from "./types.js";
import {
  sdkChainForRegistryChain,
  type ChainName,
  type Deployment,
  type PrivateRegistry,
  type SolanaChainConfig,
} from "./config.js";
import { chainLegIdentity } from "./transfer-route.js";
import {
  classifySolanaInboxReleaseStatus,
  parseSolanaInboxReleaseStatus,
  readSolanaClockUnixTimestampSeconds,
  runInboundRedeem,
  runInboundRelease,
  type InboundFlowResult,
  type InboundTransferState,
} from "./inbound-transfer.js";
import {
  buildSolanaStatusRpc,
  checkSolanaPeerIsRegistryManager,
  parseSolanaKeypairFileText,
  checkRegistryDecimalsMatchChain,
  checkSolanaKeyFileMode,
  highestObservedSlotOfSolanaOutcomeError,
  runSolanaRedeemSteps,
  sendSignedSolanaTransaction,
} from "./solana-pure.js";
import {
  checkSolanaSendRecipientIsWalletAuthority,
  type SolanaRecipientAddressReader,
} from "./solana-recipient.js";
import type { ResolvedRecipient } from "./recipient.js";

registerNttPayloads();

const DEFAULT_SOLANA_RPC_BY_NETWORK = {
  Mainnet: "https://rpc.labsapis.com/mainnet/solana",
  Testnet: "https://rpc.labsapis.com/testnet/solana",
} as const;
const RPC_PROXY_ORIGIN = "https://portalbridge.com";
const SOLANA_RPC_TIMEOUT_MS = 15_000;
const SEQUENCE_LOG_PREFIX = "Program log: Sequence: ";
const SOLANA_KEYPAIR_FILE_BYTES_MAX = 4096;
const FINALIZED_WAIT_MAX_POLLS = 30;
const FINALIZED_WAIT_POLL_INTERVAL_MS = 1_000;
// A later transaction in the same generator reads the account that these create.
const DESCRIPTIONS_THAT_NEED_FINALITY = new Set([
  "Core.VerifySignature",
  "Core.PostVAA",
  "Redeem.CreateATA",
]);

function buildSolanaConnection(registry: PrivateRegistry): Connection {
  return new Connection(
    process.env.SOL_RPC ?? DEFAULT_SOLANA_RPC_BY_NETWORK[registry.network],
    {
      commitment: "confirmed",
      httpHeaders: { Origin: RPC_PROXY_ORIGIN },
      fetchMiddleware: (info, init, fetchWithInit) =>
        fetchWithInit(info, {
          ...init,
          signal: AbortSignal.timeout(SOLANA_RPC_TIMEOUT_MS),
        }),
    }
  );
}

function loadSolanaKeypair(): Keypair {
  const payerPath = process.env.SOLANA_PAYER_PATH;
  if (payerPath) {
    const fileDescriptor = fs.openSync(payerPath, "r");
    try {
      const fileStats = fs.fstatSync(fileDescriptor);
      checkSolanaKeyFileMode(fileStats.mode);
      if (fileStats.size > SOLANA_KEYPAIR_FILE_BYTES_MAX) {
        throw new Error(
          `SOLANA_PAYER_PATH is larger than ${SOLANA_KEYPAIR_FILE_BYTES_MAX} bytes`
        );
      }
      return Keypair.fromSecretKey(
        parseSolanaKeypairFileText(fs.readFileSync(fileDescriptor, "utf8"))
      );
    } finally {
      fs.closeSync(fileDescriptor);
    }
  }
  const secretKeyBase58 = process.env.SOLANA_PRIVATE_KEY;
  if (!secretKeyBase58)
    throw new Error("SOLANA_PRIVATE_KEY or SOLANA_PAYER_PATH env var not set");
  return Keypair.fromSecretKey(encoding.b58.decode(secretKeyBase58));
}

export function deriveSolanaAddress(): string {
  return loadSolanaKeypair().publicKey.toBase58();
}

function solanaLeg(deployment: Deployment): SolanaChainConfig {
  const solana = deployment.chains.Solana;
  if (!solana)
    throw new Error(`deployment "${deployment.name}" has no Solana leg`);
  return solana;
}

function buildSolanaNtt(
  registry: PrivateRegistry,
  connection: Connection,
  solana: SolanaChainConfig
) {
  return new SolanaNtt(
    registry.network as Network,
    "Solana",
    connection,
    {
      coreBridge: solana.coreBridge,
      ntt: {
        manager: solana.manager,
        token: solana.mint,
        transceiver: { wormhole: solana.transceiver },
      },
    },
    solana.idlVersion
  );
}

async function waitFinalized(
  connection: Connection,
  signature: string
): Promise<void> {
  for (
    let pollNumber = 1;
    pollNumber <= FINALIZED_WAIT_MAX_POLLS;
    pollNumber++
  ) {
    try {
      const status = await connection.getSignatureStatus(signature, {
        searchTransactionHistory: true,
      });
      if (status.value?.confirmationStatus === "finalized") return;
    } catch {
      // A read error continues the bounded poll.
    }
    await new Promise((resolve) =>
      setTimeout(resolve, FINALIZED_WAIT_POLL_INTERVAL_MS)
    );
  }
  throw new Error(
    `${signature} did not reach finalized in ${FINALIZED_WAIT_MAX_POLLS} polls; posted VAA and redeem are idempotent, a re-run is safe`
  );
}

interface SolanaConfirmedTransaction {
  signature: string;
  slot: number;
}

async function driveTransaction(
  connection: Connection,
  payer: Keypair,
  unsigned: {
    transaction: { transaction: any; signers?: Signer[] };
    description: string;
  },
  dryRun: boolean
): Promise<SolanaConfirmedTransaction | undefined> {
  const { transaction, signers } = unsigned.transaction;
  const { blockhash, lastValidBlockHeight } =
    await connection.getLatestBlockhash();
  if (isVersionedTransaction(transaction)) {
    transaction.message.recentBlockhash = blockhash;
    transaction.sign([payer, ...(signers ?? [])]);
    if (dryRun) {
      const simulation = await connection.simulateTransaction(transaction);
      console.log(
        `  [dry-run] ${unsigned.description}: ${simulation.value.err ? `ERROR ${JSON.stringify(simulation.value.err)}` : "ok"}`
      );
      return undefined;
    }
    const signature = encoding.b58.encode(transaction.signatures[0]);
    console.log(`  ${unsigned.description}: tx ${signature}`);
    const { slot } = await sendSignedSolanaTransaction(
      buildSolanaStatusRpc(connection),
      signature,
      lastValidBlockHeight,
      () => connection.sendRawTransaction(transaction.serialize())
    );
    return { signature, slot };
  } else {
    transaction.recentBlockhash = blockhash;
    transaction.lastValidBlockHeight = lastValidBlockHeight;
    transaction.feePayer = transaction.feePayer ?? payer.publicKey;
    if (dryRun) {
      const simulation = await connection.simulateTransaction(
        new VersionedTransaction(transaction.compileMessage()),
        {
          sigVerify: false,
        }
      );
      console.log(
        `  [dry-run] ${unsigned.description}: ${simulation.value.err ? `ERROR ${JSON.stringify(simulation.value.err)}` : "ok"}`
      );
      return undefined;
    }
    transaction.partialSign(payer, ...(signers ?? []));
    if (!transaction.signature)
      throw new Error("signed transaction has no signature");
    const signature = encoding.b58.encode(transaction.signature);
    console.log(`  ${unsigned.description}: tx ${signature}`);
    const { slot } = await sendSignedSolanaTransaction(
      buildSolanaStatusRpc(connection),
      signature,
      lastValidBlockHeight,
      () => connection.sendRawTransaction(transaction.serialize())
    );
    return { signature, slot };
  }
}

async function driveGenerator(
  connection: Connection,
  payer: Keypair,
  generator: AsyncGenerator<any>,
  dryRun: boolean
) {
  let lastConfirmed: SolanaConfirmedTransaction | undefined;
  for await (const unsigned of generator) {
    const confirmed = await driveTransaction(
      connection,
      payer,
      unsigned,
      dryRun
    );
    if (confirmed && DESCRIPTIONS_THAT_NEED_FINALITY.has(unsigned.description))
      await waitFinalized(connection, confirmed.signature);
    lastConfirmed = confirmed ?? lastConfirmed;
  }
  return lastConfirmed;
}

async function checkPeer(
  ntt: SolanaNtt<Network, "Solana">,
  registry: PrivateRegistry,
  deployment: Deployment,
  peerChain: ChainName
) {
  const peer = await ntt.getPeer(
    sdkChainForRegistryChain(registry.network, peerChain)
  );
  if (!peer) throw new Error(`Solana NttManager has no peer for ${peerChain}`);
  const observedPeer = hex32FromBytes(peer.address.address.toUint8Array());
  checkSolanaPeerIsRegistryManager(
    observedPeer,
    chainLegIdentity(deployment, peerChain).manager,
    peerChain
  );
}

function buildSolanaRecipientAddressReader(
  connection: Connection
): SolanaRecipientAddressReader {
  return {
    async readRecipientAddressState(recipient) {
      const recipientAddress = new PublicKey(hex32ToBytes(recipient));
      const account = await connection.getAccountInfo(
        recipientAddress,
        "confirmed"
      );
      return {
        account: account
          ? {
              ownerProgram: hex32FromBytes(account.owner.toBytes()),
              executable: account.executable,
              accountData: account.data,
            }
          : undefined,
        addressIsOnCurve: PublicKey.isOnCurve(recipientAddress.toBytes()),
      };
    },
  };
}

/** Prints the notice for a program-owned recipient account. */
export async function checkSolanaSendRecipientIsWalletAuthorityOnChain(
  registry: PrivateRegistry,
  deployment: Deployment,
  resolved: ResolvedRecipient
): Promise<void> {
  const check = await checkSolanaSendRecipientIsWalletAuthority(
    resolved,
    solanaLeg(deployment),
    buildSolanaRecipientAddressReader(buildSolanaConnection(registry))
  );
  if (check.kind === "WalletAuthority" && check.notice)
    console.log(`  NOTICE: ${check.notice}`);
}

export async function solanaSend(
  parameters: {
    registry: PrivateRegistry;
    deployment: Deployment;
    destinationChain: ChainName;
    rawAmount: RawAmount;
    recipient: Hex32;
  },
  options: { dryRun: boolean }
): Promise<{ signature: string; sequence?: string } | undefined> {
  const solana = solanaLeg(parameters.deployment);
  const connection = buildSolanaConnection(parameters.registry);
  const payer = loadSolanaKeypair();
  const ntt = buildSolanaNtt(parameters.registry, connection, solana);
  await checkPeer(
    ntt,
    parameters.registry,
    parameters.deployment,
    parameters.destinationChain
  );
  const nttConfig = await ntt.getConfig();
  if (!nttConfig.mint.equals(new PublicKey(solana.mint))) {
    throw new Error(
      `Solana NttManager mint is ${nttConfig.mint.toBase58()}; the registry mint is ${solana.mint}`
    );
  }
  const mintInfo = await splToken.getMint(
    connection,
    nttConfig.mint,
    "confirmed",
    nttConfig.tokenProgram
  );
  checkRegistryDecimalsMatchChain(
    mintInfo.decimals,
    solana.decimals,
    `Solana mint ${solana.mint}`
  );

  const destinationSdkChain = sdkChainForRegistryChain(
    parameters.registry.network,
    parameters.destinationChain
  );
  const destination = {
    chain: destinationSdkChain,
    address: toUniversal(
      destinationSdkChain,
      hex32ToBytes(parameters.recipient)
    ),
  };
  const generator = ntt.transfer(
    new SolanaAddress(payer.publicKey),
    parameters.rawAmount,
    destination,
    {
      queue: false,
      automatic: false,
    }
  );
  const lastConfirmed = await driveGenerator(
    connection,
    payer,
    generator,
    options.dryRun
  );
  if (options.dryRun || !lastConfirmed) return undefined;
  const lastSignature = lastConfirmed.signature;
  let sequenceLine: string | undefined;
  try {
    const transaction = await connection.getTransaction(lastSignature, {
      commitment: "confirmed",
      maxSupportedTransactionVersion: 0,
    });
    sequenceLine = transaction?.meta?.logMessages?.find((line) =>
      line.startsWith(SEQUENCE_LOG_PREFIX)
    );
  } catch (err) {
    console.log(
      `  ${lastSignature} confirmed; the sequence read failed (${(err as Error).message})`
    );
  }
  return {
    signature: lastSignature,
    sequence: sequenceLine?.slice(SEQUENCE_LOG_PREFIX.length),
  };
}

const SOLANA_STATE_READ_ATTEMPTS = 5;
const SOLANA_STATE_READ_RETRY_INTERVAL_MS = 2_000;

type SolanaTransferAttestation = ReturnType<
  typeof deserialize<"Ntt:WormholeTransfer">
>;

/**
 * Inbox item and Clock sysvar in one read, so the release time compares against the cluster time
 * of the same slot. minContextSlot: the read waits until the node is at or past that slot.
 */
async function readSolanaInboundTransferStateOnce(
  connection: Connection,
  ntt: SolanaNtt<Network, "Solana">,
  attestation: SolanaTransferAttestation,
  minContextSlot: number | undefined
): Promise<InboundTransferState> {
  const inboxItemAddress = ntt.pdas.inboxItemAccount(
    attestation.emitterChain,
    attestation.payload.nttManagerPayload
  );
  const response = await connection.getMultipleAccountsInfoAndContext(
    [inboxItemAddress, SYSVAR_CLOCK_PUBKEY],
    { commitment: "confirmed", minContextSlot }
  );
  if (response.value.length !== 2)
    throw new Error(
      `account read returned ${response.value.length} accounts; expected exactly 2`
    );
  if (minContextSlot !== undefined && response.context.slot < minContextSlot)
    throw new Error(
      `account read at slot ${response.context.slot} is below the transaction slot ${minContextSlot}`
    );
  const [inboxItemAccount, clockAccount] = response.value;
  if (!clockAccount) throw new Error("the Clock sysvar read returned nothing");
  const clusterUnixTimestampSeconds = readSolanaClockUnixTimestampSeconds(
    clockAccount.data
  );
  if (!inboxItemAccount)
    return classifySolanaInboxReleaseStatus(
      undefined,
      clusterUnixTimestampSeconds
    );
  // SECURITY: only the manager program can own its inbox item.
  if (!inboxItemAccount.owner.equals(ntt.program.programId))
    throw new Error(
      `inbox item ${inboxItemAddress.toBase58()} is owned by ${inboxItemAccount.owner.toBase58()}, not the manager program ${ntt.program.programId.toBase58()}`
    );
  const inboxItemClient = ntt.program.account.inboxItem;
  const inboxItem = inboxItemClient.coder.accounts.decode(
    inboxItemClient.idlAccount.name,
    inboxItemAccount.data
  );
  if (inboxItem.init !== true)
    throw new Error(
      `inbox item ${inboxItemAddress.toBase58()} is not initialized`
    );
  return classifySolanaInboxReleaseStatus(
    parseSolanaInboxReleaseStatus(inboxItem.releaseStatus),
    clusterUnixTimestampSeconds
  );
}

async function readSolanaInboundTransferState(
  connection: Connection,
  ntt: SolanaNtt<Network, "Solana">,
  attestation: SolanaTransferAttestation,
  minContextSlot: number | undefined
): Promise<InboundTransferState> {
  let lastReadError: Error | undefined;
  for (
    let attemptNumber = 1;
    attemptNumber <= SOLANA_STATE_READ_ATTEMPTS;
    attemptNumber++
  ) {
    try {
      return await readSolanaInboundTransferStateOnce(
        connection,
        ntt,
        attestation,
        minContextSlot
      );
    } catch (err) {
      lastReadError = err as Error;
    }
    if (attemptNumber < SOLANA_STATE_READ_ATTEMPTS)
      await new Promise((resolve) =>
        setTimeout(resolve, SOLANA_STATE_READ_RETRY_INTERVAL_MS)
      );
  }
  throw new Error(
    `inbox item read failed in ${SOLANA_STATE_READ_ATTEMPTS} attempts: ${lastReadError?.message}`
  );
}

async function checkRecipientTokenAccountExists(
  connection: Connection,
  ntt: SolanaNtt<Network, "Solana">,
  attestation: SolanaTransferAttestation
): Promise<void> {
  const nttConfig = await ntt.getConfig();
  const recipient = new PublicKey(
    attestation.payload.nttManagerPayload.payload.recipientAddress.toUint8Array()
  );
  const tokenAccount = splToken.getAssociatedTokenAddressSync(
    nttConfig.mint,
    recipient,
    true,
    nttConfig.tokenProgram
  );
  if (!(await connection.getAccountInfo(tokenAccount))) {
    throw new Error(
      `recipient ${recipient.toBase58()} has no associated token account ${tokenAccount.toBase58()}; create it, then run the command again. The VAA stays redeemable.`
    );
  }
}

/** Slot for the state read after a submit: the transaction slot, else the highest slot the wait saw. */
async function driveAndRecordSlot(
  drive: () => Promise<SolanaConfirmedTransaction | undefined>,
  slotRecord: { minContextSlot: number | undefined }
) {
  try {
    const confirmed = await drive();
    slotRecord.minContextSlot = confirmed?.slot;
    return confirmed && { transactionId: confirmed.signature };
  } catch (err) {
    slotRecord.minContextSlot = highestObservedSlotOfSolanaOutcomeError(
      err as Error
    );
    throw err;
  }
}

interface SolanaInboundParameters {
  registry: PrivateRegistry;
  deployment: Deployment;
  vaaBytes: Uint8Array;
}

function buildSolanaInboundContext(parameters: SolanaInboundParameters) {
  const solana = solanaLeg(parameters.deployment);
  const connection = buildSolanaConnection(parameters.registry);
  const payer = loadSolanaKeypair();
  const ntt = buildSolanaNtt(parameters.registry, connection, solana);
  const attestation = deserialize("Ntt:WormholeTransfer", parameters.vaaBytes);
  return { connection, payer, ntt, attestation };
}

export async function solanaRedeem(
  parameters: SolanaInboundParameters,
  options: { dryRun: boolean }
): Promise<InboundFlowResult> {
  const { connection, payer, ntt, attestation } =
    buildSolanaInboundContext(parameters);
  if (options.dryRun) {
    console.log(
      "  [dry-run] each transaction simulates alone; a step that needs an earlier step shows ERROR"
    );
  }
  const slotRecord = { minContextSlot: undefined as number | undefined };
  return runInboundRedeem(
    {
      readStateBeforeSubmit: () =>
        readSolanaInboundTransferState(connection, ntt, attestation, undefined),
      submitRedeem: (dryRun) =>
        runSolanaRedeemSteps(
          {
            checkRecipientTokenAccount: () =>
              checkRecipientTokenAccountExists(connection, ntt, attestation),
            driveRedeem: () =>
              driveAndRecordSlot(
                () =>
                  driveGenerator(
                    connection,
                    payer,
                    ntt.redeem(
                      [attestation],
                      new SolanaAddress(payer.publicKey)
                    ),
                    dryRun
                  ),
                slotRecord
              ),
          },
          { dryRun }
        ),
      readStateAfterSubmit: () =>
        readSolanaInboundTransferState(
          connection,
          ntt,
          attestation,
          slotRecord.minContextSlot
        ),
    },
    options
  );
}

/** release_inbound with revertWhenNotReady true: a release before the time reverts. */
export async function solanaRelease(
  parameters: SolanaInboundParameters,
  options: { dryRun: boolean }
): Promise<InboundFlowResult> {
  const { connection, payer, ntt, attestation } =
    buildSolanaInboundContext(parameters);
  const slotRecord = { minContextSlot: undefined as number | undefined };
  return runInboundRelease(
    {
      readStateBeforeSubmit: () =>
        readSolanaInboundTransferState(connection, ntt, attestation, undefined),
      readManagerIsPaused: async () => (await ntt.getConfig()).paused,
      async submitRelease(dryRun, releaseAction) {
        if (releaseAction.kind !== "ReleaseQueuedTransfer")
          throw new Error(
            `Solana releases only a queued transfer; got ${releaseAction.kind}`
          );
        await checkRecipientTokenAccountExists(connection, ntt, attestation);
        const config = await ntt.getConfig();
        const nttMessage = attestation.payload.nttManagerPayload;
        const releaseArguments = {
          payer: payer.publicKey,
          chain: attestation.emitterChain,
          nttMessage,
          recipient: new PublicKey(
            nttMessage.payload.recipientAddress.toUint8Array()
          ),
          revertWhenNotReady: true,
        };
        const releaseInstruction =
          config.mode.locking != null
            ? await NTT.createReleaseInboundUnlockInstruction(
                ntt.program,
                config,
                releaseArguments
              )
            : await NTT.createReleaseInboundMintInstruction(
                ntt.program,
                config,
                releaseArguments
              );
        const transaction = new Transaction();
        transaction.feePayer = payer.publicKey;
        transaction.add(releaseInstruction);
        return driveAndRecordSlot(
          () =>
            driveTransaction(
              connection,
              payer,
              {
                transaction: { transaction },
                description: "Ntt.ReleaseInbound",
              },
              dryRun
            ),
          slotRecord
        );
      },
      readStateAfterSubmit: () =>
        readSolanaInboundTransferState(
          connection,
          ntt,
          attestation,
          slotRecord.minContextSlot
        ),
    },
    options
  );
}
