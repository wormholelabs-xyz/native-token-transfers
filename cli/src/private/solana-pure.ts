// Solana key file parse, confirmation wait and checks, over injected RPC interfaces.
import type { Hex32 } from "./types.js";

export const SOLANA_SECRET_KEY_BYTES = 64;
export const SOLANA_CONFIRMATION_POLL_INTERVAL_MS = 2_000;
export const SOLANA_CONFIRMATION_WALL_CLOCK_CAP_MS = 180_000;

/** SOLANA_PAYER_PATH file text -> 64 secret key bytes. The error text holds a fixed message. */
export function parseSolanaKeypairFileText(fileText: string): Uint8Array {
  const formatError = new Error(
    `SOLANA_PAYER_PATH is not a JSON array of ${SOLANA_SECRET_KEY_BYTES} numbers from 0 to 255`
  );
  let keyValues: unknown;
  try {
    keyValues = JSON.parse(fileText);
  } catch {
    throw formatError;
  }
  if (!Array.isArray(keyValues) || keyValues.length !== SOLANA_SECRET_KEY_BYTES)
    throw formatError;
  for (const byteValue of keyValues) {
    if (
      typeof byteValue !== "number" ||
      !Number.isInteger(byteValue) ||
      byteValue < 0 ||
      byteValue > 255
    ) {
      throw formatError;
    }
  }
  return Uint8Array.from(keyValues as number[]);
}

export class SolanaTransactionExpiredError extends Error {
  constructor(
    signature: string,
    lastValidBlockHeight: number,
    readonly highestObservedSlot: number | undefined
  ) {
    super(
      `${signature} expired: the finalized block height passed ${lastValidBlockHeight} before it confirmed; it cannot land, safe to retry`
    );
    this.name = "SolanaTransactionExpiredError";
  }
}

export class SolanaConfirmationUnknownError extends Error {
  constructor(
    signature: string,
    waitedMs: number,
    detailText: string | undefined,
    readonly highestObservedSlot: number | undefined
  ) {
    super(
      `${signature}: result unknown after ${waitedMs} ms${detailText ? ` (${detailText})` : ""}; ` +
        `do not re-run; check the signature on an explorer or with solana confirm -v ${signature}`
    );
    this.name = "SolanaConfirmationUnknownError";
  }
}

export class SolanaTransactionFailedError extends Error {
  constructor(
    signature: string,
    readonly highestObservedSlot: number
  ) {
    super(`${signature} failed on chain`);
    this.name = "SolanaTransactionFailedError";
  }
}

/** The slot to read state at after a wait outcome: at or past every status read of the wait. */
export function highestObservedSlotOfSolanaOutcomeError(
  error: Error
): number | undefined {
  if (
    error instanceof SolanaTransactionExpiredError ||
    error instanceof SolanaConfirmationUnknownError ||
    error instanceof SolanaTransactionFailedError
  )
    return error.highestObservedSlot;
  return undefined;
}

export type SolanaCommitment = "processed" | "confirmed" | "finalized";

export interface SolanaSignatureStatus {
  commitment: SolanaCommitment;
  failed: boolean;
  /** Slot of the block that holds the transaction. */
  slot: number;
}

export interface SolanaSignatureStatusRead {
  /** Slot of the node that answered. */
  contextSlot: number;
  status: SolanaSignatureStatus | undefined;
}

export interface SolanaFinalizedPosition {
  blockHeight: number;
  slot: number;
}

export interface SolanaStatusRpc {
  readSignatureStatus(signature: string): Promise<SolanaSignatureStatusRead>;
  readFinalizedPosition(): Promise<SolanaFinalizedPosition>;
}

/** The web3.js Connection methods that buildSolanaStatusRpc reads. */
export interface SolanaStatusConnection {
  getSignatureStatus(
    signature: string,
    config: { searchTransactionHistory: boolean }
  ): Promise<{
    context: { slot: number };
    value: {
      slot: number;
      confirmationStatus?: string | null;
      err: unknown;
    } | null;
  }>;
  getEpochInfo(
    commitment: "finalized"
  ): Promise<{ absoluteSlot: number; blockHeight?: number }>;
}

/** A missing commitment counts as processed. */
function parseSolanaCommitment(
  commitmentText: string | null | undefined
): SolanaCommitment {
  if (commitmentText === null || commitmentText === undefined)
    return "processed";
  if (
    commitmentText === "processed" ||
    commitmentText === "confirmed" ||
    commitmentText === "finalized"
  )
    return commitmentText;
  throw new Error(`unknown Solana confirmation status "${commitmentText}"`);
}

export function buildSolanaStatusRpc(
  connection: SolanaStatusConnection
): SolanaStatusRpc {
  return {
    async readSignatureStatus(signature) {
      const response = await connection.getSignatureStatus(signature, {
        searchTransactionHistory: true,
      });
      const status = response.value;
      return {
        contextSlot: response.context.slot,
        status: status
          ? {
              commitment: parseSolanaCommitment(status.confirmationStatus),
              failed: status.err !== null && status.err !== undefined,
              slot: status.slot,
            }
          : undefined,
      };
    },
    async readFinalizedPosition() {
      const epochInfo = await connection.getEpochInfo("finalized");
      if (epochInfo.blockHeight === undefined)
        throw new Error("finalized epoch info has no block height");
      return {
        blockHeight: epochInfo.blockHeight,
        slot: epochInfo.absoluteSlot,
      };
    },
  };
}

export interface SolanaConfirmationBounds {
  pollIntervalMs: number;
  wallClockCapMs: number;
  sleep: (durationMs: number) => Promise<void>;
}

export const DEFAULT_SOLANA_CONFIRMATION_BOUNDS: SolanaConfirmationBounds = {
  pollIntervalMs: SOLANA_CONFIRMATION_POLL_INTERVAL_MS,
  wallClockCapMs: SOLANA_CONFIRMATION_WALL_CLOCK_CAP_MS,
  sleep: (durationMs) =>
    new Promise((resolve) => setTimeout(resolve, durationMs)),
};

/** Status reads and finalized position reads can reach different nodes. */
const ABSENT_POLLS_PAST_LIMIT_FOR_EXPIRY = 2;

type SolanaPollOutcome =
  | "confirmed"
  | "failedOnChain"
  | "pending"
  | "absentPastLimit";

/** Updated by every present status read, in any poll. */
interface SolanaSignatureObservation {
  /** An observed signature can still land: never report it as expired. */
  signatureWasObserved: boolean;
  lastObservedStatus: SolanaSignatureStatus | undefined;
  /** Highest context slot or transaction slot of any status read. */
  highestObservedSlot: number | undefined;
}

async function readSignatureStatusAndRecordObservation(
  rpc: SolanaStatusRpc,
  signature: string,
  observation: SolanaSignatureObservation
): Promise<SolanaSignatureStatusRead> {
  const statusRead = await rpc.readSignatureStatus(signature);
  observation.highestObservedSlot = Math.max(
    observation.highestObservedSlot ?? 0,
    statusRead.contextSlot,
    statusRead.status?.slot ?? 0
  );
  if (statusRead.status) {
    observation.signatureWasObserved = true;
    observation.lastObservedStatus = statusRead.status;
  }
  return statusRead;
}

/** A failure below finalized can belong to a dropped fork; the same transaction can still land. */
function classifyPresentSignatureStatus(
  status: SolanaSignatureStatus
): SolanaPollOutcome {
  if (status.commitment === "finalized")
    return status.failed ? "failedOnChain" : "confirmed";
  if (status.commitment === "confirmed" && !status.failed) return "confirmed";
  return "pending";
}

function describeObservedStatus(status: SolanaSignatureStatus): string {
  return `${status.failed ? "failed" : "succeeded"} at ${status.commitment}, not finalized`;
}

async function readSolanaPollOutcome(
  rpc: SolanaStatusRpc,
  signature: string,
  lastValidBlockHeight: number,
  observation: SolanaSignatureObservation
): Promise<SolanaPollOutcome> {
  const statusRead = await readSignatureStatusAndRecordObservation(
    rpc,
    signature,
    observation
  );
  if (statusRead.status)
    return classifyPresentSignatureStatus(statusRead.status);
  const finalizedPosition = await rpc.readFinalizedPosition();
  if (finalizedPosition.blockHeight <= lastValidBlockHeight) return "pending";
  // SECURITY: an absence from a node behind the finalized slot proves nothing.
  if (statusRead.contextSlot < finalizedPosition.slot) return "pending";
  return "absentPastLimit";
}

/**
 * Ends on a confirmed success, on a finalized result, on an absent status in
 * ABSENT_POLLS_PAST_LIMIT_FOR_EXPIRY polls in a row once the finalized block height passes
 * lastValidBlockHeight, or at the wall-clock cap. A read error continues the poll and resets the
 * absence count; a poll that ends without an answer is "unknown".
 */
export async function waitForSolanaConfirmation(
  rpc: SolanaStatusRpc,
  signature: string,
  lastValidBlockHeight: number,
  bounds: SolanaConfirmationBounds = DEFAULT_SOLANA_CONFIRMATION_BOUNDS
): Promise<{ slot: number }> {
  if (!Number.isSafeInteger(lastValidBlockHeight))
    throw new Error(
      `lastValidBlockHeight ${lastValidBlockHeight} is not an integer`
    );
  if (lastValidBlockHeight < 0)
    throw new Error(`lastValidBlockHeight ${lastValidBlockHeight} is negative`);
  const startedMs = Date.now();
  const maxPolls = Math.max(
    1,
    Math.ceil(bounds.wallClockCapMs / Math.max(1, bounds.pollIntervalMs)) + 1
  );
  let lastReadErrorText: string | undefined;
  let consecutiveAbsentPollsPastLimit = 0;
  const observation: SolanaSignatureObservation = {
    signatureWasObserved: false,
    lastObservedStatus: undefined,
    highestObservedSlot: undefined,
  };
  for (let pollNumber = 1; pollNumber <= maxPolls; pollNumber++) {
    let outcome: SolanaPollOutcome;
    try {
      outcome = await readSolanaPollOutcome(
        rpc,
        signature,
        lastValidBlockHeight,
        observation
      );
    } catch (err) {
      lastReadErrorText = (err as Error).message;
      outcome = "pending";
    }
    if (outcome === "confirmed" || outcome === "failedOnChain") {
      const confirmedStatus = observation.lastObservedStatus;
      if (confirmedStatus === undefined)
        throw new Error(`${signature}: a final outcome without a status read`);
      if (outcome === "confirmed") return { slot: confirmedStatus.slot };
      throw new SolanaTransactionFailedError(
        signature,
        observation.highestObservedSlot ?? confirmedStatus.slot
      );
    }
    consecutiveAbsentPollsPastLimit =
      outcome === "absentPastLimit" ? consecutiveAbsentPollsPastLimit + 1 : 0;
    if (consecutiveAbsentPollsPastLimit >= ABSENT_POLLS_PAST_LIMIT_FOR_EXPIRY) {
      if (observation.signatureWasObserved) break;
      throw new SolanaTransactionExpiredError(
        signature,
        lastValidBlockHeight,
        observation.highestObservedSlot
      );
    }
    if (Date.now() - startedMs >= bounds.wallClockCapMs) break;
    await bounds.sleep(bounds.pollIntervalMs);
  }
  const detailTexts: string[] = [];
  if (observation.lastObservedStatus)
    detailTexts.push(
      `last observed status: ${describeObservedStatus(observation.lastObservedStatus)}`
    );
  if (lastReadErrorText !== undefined)
    detailTexts.push(`last read error: ${lastReadErrorText}`);
  throw new SolanaConfirmationUnknownError(
    signature,
    Date.now() - startedMs,
    detailTexts.length === 0 ? undefined : detailTexts.join("; "),
    observation.highestObservedSlot
  );
}

/** Sends a signed transaction. An error after the signature leaves the result unknown. */
export async function sendSignedSolanaTransaction(
  rpc: SolanaStatusRpc,
  signature: string,
  lastValidBlockHeight: number,
  send: () => Promise<unknown>,
  bounds: SolanaConfirmationBounds = DEFAULT_SOLANA_CONFIRMATION_BOUNDS
): Promise<{ slot: number }> {
  try {
    await send();
  } catch (err) {
    throw new SolanaConfirmationUnknownError(
      signature,
      0,
      `send error: ${(err as Error).message}`,
      undefined
    );
  }
  return waitForSolanaConfirmation(
    rpc,
    signature,
    lastValidBlockHeight,
    bounds
  );
}

const KEY_FILE_GROUP_AND_OTHER_BITS = 0o077;

export function checkSolanaKeyFileMode(fileMode: number): void {
  if ((fileMode & KEY_FILE_GROUP_AND_OTHER_BITS) !== 0) {
    throw new Error(
      `SOLANA_PAYER_PATH has mode ${(fileMode & 0o777).toString(8)}; other users can read it. Run chmod 600 on it.`
    );
  }
}

export function checkRegistryDecimalsMatchChain(
  onChainDecimals: number,
  registryDecimals: number,
  context: string
): void {
  if (onChainDecimals !== registryDecimals) {
    throw new Error(
      `${context} has ${onChainDecimals} decimals; the registry says ${registryDecimals}`
    );
  }
}

export function checkSolanaPeerIsRegistryManager(
  observedPeer: Hex32,
  expectedPeer: Hex32,
  peerChain: string
): void {
  if (observedPeer !== expectedPeer) {
    throw new Error(
      `Solana NttManager peer for ${peerChain} is 0x${observedPeer}; the registry manager is 0x${expectedPeer}`
    );
  }
}

export interface SolanaRedeemSteps<Submission> {
  checkRecipientTokenAccount(): Promise<void>;
  driveRedeem(dryRun: boolean): Promise<Submission | undefined>;
}

/** The recipient token account check is a read, so it runs in a dry run too. */
export async function runSolanaRedeemSteps<Submission>(
  steps: SolanaRedeemSteps<Submission>,
  options: { dryRun: boolean }
): Promise<Submission | undefined> {
  await steps.checkRecipientTokenAccount();
  return steps.driveRedeem(options.dryRun);
}
