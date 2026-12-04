// State of an inbound NTT transfer on its destination chain, and the redeem and release flows over
// injected chain steps. The inbound rate limit can queue a transfer whose redeem confirms.
import { AbiCoder, id } from "ethers";

import type { ChainName } from "./config.js";
import {
  parseManagerMessageDigestHex32,
  type EvmAddress,
  type ManagerMessageDigestHex32,
} from "./types.js";

/** How a permissionless call pays a releasable transfer. */
export type InboundReleaseAction =
  /** Solana release_inbound, EVM completeInboundQueuedTransfer. */
  | { kind: "ReleaseQueuedTransfer"; releaseTimestampSeconds: bigint }
  /** EVM executeMsg: approved after the threshold fell below the attestation count. */
  | { kind: "ExecuteApprovedMessage" };

export type InboundTransferState =
  | { kind: "NotReceived" }
  | { kind: "NotApproved" }
  | { kind: "QueuedUntil"; releaseTimestampSeconds: bigint }
  | { kind: "ReleasableNow"; releaseAction: InboundReleaseAction }
  | { kind: "Released" };

/** A redeem has no effect from this state on; release or wait. */
export function isInboundTransferPastRedeem(
  state: InboundTransferState
): boolean {
  return (
    state.kind === "QueuedUntil" ||
    state.kind === "ReleasableNow" ||
    state.kind === "Released"
  );
}

function formatUnixSeconds(timestampSeconds: bigint): string {
  return `${new Date(Number(timestampSeconds) * 1000).toISOString()} (unix ${timestampSeconds})`;
}

export function describeInboundTransferState(
  state: InboundTransferState
): string {
  switch (state.kind) {
    case "NotReceived":
      return "not received: the manager has no record of this transfer";
    case "NotApproved":
      return "not approved: the attestations are below the threshold";
    case "QueuedUntil":
      return `queued by the inbound rate limit until ${formatUnixSeconds(state.releaseTimestampSeconds)}`;
    case "ReleasableNow":
      return state.releaseAction.kind === "ReleaseQueuedTransfer"
        ? `queued by the inbound rate limit; releasable since ${formatUnixSeconds(state.releaseAction.releaseTimestampSeconds)}`
        : "approved, not executed; releasable now through executeMsg";
    case "Released":
      return "released: the recipient has the tokens";
  }
}

// Solana: InboxItem.release_status (queue/inbox.rs).

export type SolanaInboxReleaseStatus =
  | { kind: "NotApproved" }
  | { kind: "ReleaseAfter"; releaseTimestampSeconds: bigint }
  | { kind: "Released" };

/** Anchor decode of ReleaseStatus: exactly one variant key. */
export interface DecodedSolanaReleaseStatus {
  notApproved?: unknown;
  releaseAfter?: { 0?: { toString(): string } };
  released?: unknown;
}

const SIGNED_INTEGER_PATTERN = /^-?[0-9]+$/;

export function parseSolanaInboxReleaseStatus(
  decoded: DecodedSolanaReleaseStatus
): SolanaInboxReleaseStatus {
  const variantNames = Object.keys(decoded);
  if (variantNames.length !== 1)
    throw new Error(
      `inbox item release status has ${variantNames.length} variants; expected exactly 1`
    );
  const [variantName] = variantNames;
  if (variantName === "notApproved") return { kind: "NotApproved" };
  if (variantName === "released") return { kind: "Released" };
  if (variantName !== "releaseAfter")
    throw new Error(`unknown inbox item release status "${variantName}"`);
  const timestampText = decoded.releaseAfter?.[0]?.toString();
  if (timestampText === undefined)
    throw new Error("inbox item release status ReleaseAfter has no timestamp");
  if (!SIGNED_INTEGER_PATTERN.test(timestampText))
    throw new Error(
      `inbox item release status ReleaseAfter timestamp "${timestampText}" is not an integer`
    );
  return {
    kind: "ReleaseAfter",
    releaseTimestampSeconds: BigInt(timestampText),
  };
}

/** release_inbound releases when release_timestamp <= Clock.unix_timestamp (inbox.rs try_release). */
export function classifySolanaInboxReleaseStatus(
  releaseStatus: SolanaInboxReleaseStatus | undefined,
  clusterUnixTimestampSeconds: bigint
): InboundTransferState {
  if (releaseStatus === undefined) return { kind: "NotReceived" };
  if (releaseStatus.kind === "NotApproved") return { kind: "NotApproved" };
  if (releaseStatus.kind === "Released") return { kind: "Released" };
  const { releaseTimestampSeconds } = releaseStatus;
  return releaseTimestampSeconds > clusterUnixTimestampSeconds
    ? { kind: "QueuedUntil", releaseTimestampSeconds }
    : {
        kind: "ReleasableNow",
        releaseAction: {
          kind: "ReleaseQueuedTransfer",
          releaseTimestampSeconds,
        },
      };
}

// Clock sysvar: slot u64, epoch_start_timestamp i64, epoch u64, leader_schedule_epoch u64, unix_timestamp i64.
const SOLANA_CLOCK_SYSVAR_BYTES = 40;
const SOLANA_CLOCK_UNIX_TIMESTAMP_OFFSET = 32;

export function readSolanaClockUnixTimestampSeconds(
  clockData: Uint8Array
): bigint {
  if (clockData.length !== SOLANA_CLOCK_SYSVAR_BYTES)
    throw new Error(
      `Clock sysvar has ${clockData.length} bytes; expected exactly ${SOLANA_CLOCK_SYSVAR_BYTES} bytes`
    );
  const unixTimestampSeconds = new DataView(
    clockData.buffer,
    clockData.byteOffset,
    clockData.byteLength
  ).getBigInt64(SOLANA_CLOCK_UNIX_TIMESTAMP_OFFSET, true);
  if (unixTimestampSeconds < 0n)
    throw new Error(
      `Clock sysvar unix_timestamp ${unixTimestampSeconds} is negative`
    );
  return unixTimestampSeconds;
}

// EVM: ManagerBase isMessageApproved / isMessageExecuted, RateLimiter inbound queue.

export type EvmInboundQueue =
  /** NttManagerNoRateLimiting: the queue views revert with NotImplemented. */
  | { kind: "NoQueue" }
  | { kind: "Empty" }
  | {
      kind: "Queued";
      txTimestampSeconds: bigint;
      rateLimitDurationSeconds: bigint;
    };

export interface EvmInboundViews {
  /** messageAttestations: transceivers that attested, at any threshold. */
  attestationCount: number;
  approved: boolean;
  executed: boolean;
  queue: EvmInboundQueue;
}

/**
 * isMessageExecuted is true for a queued transfer too (ManagerBase._replayProtect runs before the
 * rate limit). completeInboundQueuedTransfer releases when block.timestamp - txTimestamp >= duration.
 * attestationReceived executes on approval, so approved and not executed means the threshold fell
 * after the attestations; executeMsg executes it.
 */
export function classifyEvmInboundViews(
  views: EvmInboundViews,
  blockTimestampSeconds: bigint
): InboundTransferState {
  if (!views.executed) {
    if (views.queue.kind === "Queued")
      throw new Error(
        "the manager queue holds this transfer, but the message is not executed"
      );
    if (views.approved)
      return {
        kind: "ReleasableNow",
        releaseAction: { kind: "ExecuteApprovedMessage" },
      };
    return views.attestationCount > 0
      ? { kind: "NotApproved" }
      : { kind: "NotReceived" };
  }
  if (views.queue.kind !== "Queued") return { kind: "Released" };
  if (views.queue.rateLimitDurationSeconds <= 0n)
    throw new Error(
      "the manager queue holds this transfer, but its rate limit duration is 0"
    );
  const releaseTimestampSeconds =
    views.queue.txTimestampSeconds + views.queue.rateLimitDurationSeconds;
  return blockTimestampSeconds >= releaseTimestampSeconds
    ? {
        kind: "ReleasableNow",
        releaseAction: {
          kind: "ReleaseQueuedTransfer",
          releaseTimestampSeconds,
        },
      }
    : { kind: "QueuedUntil", releaseTimestampSeconds };
}

const INBOUND_TRANSFER_QUEUED_TOPIC = id("InboundTransferQueued(bytes32)");
const TRANSFER_REDEEMED_TOPIC = id("TransferRedeemed(bytes32)");
const MESSAGE_ALREADY_EXECUTED_TOPIC = id(
  "MessageAlreadyExecuted(bytes32,bytes32)"
);
const BYTES32_ABI_DATA_HEX_LENGTH = 2 + 64;

export interface EvmLogSummary {
  address: string;
  topics: readonly string[];
  data: string;
}

/**
 * Second check of the view state. Only manager logs count. InboundTransferQueued(bytes32 digest)
 * has the digest in data (IRateLimiterEvents.sol); TransferRedeemed(bytes32 indexed digest) has it
 * in topics[1] (INttManager.sol). MessageAlreadyExecuted(bytes32 indexed sourceNttManager,
 * bytes32 indexed msgHash) has it in topics[2] (IManagerBase.sol): an executeMsg that lost a race
 * confirms with it, and the views give the state.
 */
export function checkEvmReceiptLogsAgreeWithState(
  logs: readonly EvmLogSummary[],
  manager: EvmAddress,
  digest: ManagerMessageDigestHex32,
  state: InboundTransferState,
  options: { requireRedeemedLogForReleasedState: boolean }
): void {
  let queuedLogFound = false;
  let redeemedLogFound = false;
  let alreadyExecutedLogFound = false;
  for (const log of logs) {
    if (log.address.toLowerCase() !== manager.toLowerCase()) continue;
    const topic = log.topics[0]?.toLowerCase();
    if (topic === INBOUND_TRANSFER_QUEUED_TOPIC) {
      if (log.data.length !== BYTES32_ABI_DATA_HEX_LENGTH)
        throw new Error(
          `InboundTransferQueued log data has ${log.data.length} characters; expected exactly ${BYTES32_ABI_DATA_HEX_LENGTH}`
        );
      const [logDigest] = AbiCoder.defaultAbiCoder().decode(
        ["bytes32"],
        log.data
      );
      checkLogDigest("InboundTransferQueued", String(logDigest), digest);
      queuedLogFound = true;
    }
    if (topic === TRANSFER_REDEEMED_TOPIC) {
      const logDigest = log.topics[1];
      if (logDigest === undefined)
        throw new Error("TransferRedeemed log has no digest topic");
      checkLogDigest("TransferRedeemed", logDigest, digest);
      redeemedLogFound = true;
    }
    if (topic === MESSAGE_ALREADY_EXECUTED_TOPIC) {
      const logDigest = log.topics[2];
      if (logDigest === undefined)
        throw new Error("MessageAlreadyExecuted log has no digest topic");
      checkLogDigest("MessageAlreadyExecuted", logDigest, digest);
      alreadyExecutedLogFound = true;
    }
  }
  if (alreadyExecutedLogFound && (queuedLogFound || redeemedLogFound))
    throw new Error(
      "the receipt has MessageAlreadyExecuted and an execution log for this digest"
    );
  if (queuedLogFound && redeemedLogFound)
    throw new Error(
      "the receipt has both InboundTransferQueued and TransferRedeemed for this digest"
    );
  if (
    options.requireRedeemedLogForReleasedState &&
    state.kind === "Released" &&
    !redeemedLogFound &&
    !alreadyExecutedLogFound
  )
    throw new Error(
      `the receipt has no TransferRedeemed log from manager ${manager} for digest 0x${digest}`
    );
  if (
    queuedLogFound &&
    state.kind !== "QueuedUntil" &&
    state.kind !== "ReleasableNow"
  )
    throw new Error(
      `the logs and the views disagree: InboundTransferQueued, but the views say ${describeInboundTransferState(state)}`
    );
  if (redeemedLogFound && state.kind !== "Released")
    throw new Error(
      `the logs and the views disagree: TransferRedeemed, but the views say ${describeInboundTransferState(state)}`
    );
}

function checkLogDigest(
  eventName: string,
  logDigestText: string,
  digest: ManagerMessageDigestHex32
) {
  const logDigest = parseManagerMessageDigestHex32(logDigestText.toLowerCase());
  if (logDigest !== digest)
    throw new Error(
      `${eventName} log digest 0x${logDigest} differs from the VAA manager message digest 0x${digest}`
    );
}

// Redeem and release flows.

export interface InboundSubmission {
  transactionId: string;
}

export type InboundFlowResult =
  | { kind: "nothingSubmitted"; state: InboundTransferState }
  | { kind: "dryRun"; state: InboundTransferState }
  | { kind: "submitted"; transactionId: string; state: InboundTransferState }
  /** The submit failed or its result is unknown, and the state read after it is known. */
  | {
      kind: "submitError";
      submitErrorText: string;
      state: InboundTransferState;
    };

export interface InboundRedeemSteps {
  readStateBeforeSubmit(): Promise<InboundTransferState>;
  /** Resolves undefined in a dry run. Rejects when the outcome is not a confirmed success. */
  submitRedeem(dryRun: boolean): Promise<InboundSubmission | undefined>;
  /** Reads at or after the submitted transaction. */
  readStateAfterSubmit(): Promise<InboundTransferState>;
}

/** Submits only before execution. Every submit outcome reads the state again. */
export async function runInboundRedeem(
  steps: InboundRedeemSteps,
  options: { dryRun: boolean }
): Promise<InboundFlowResult> {
  const stateBefore = await steps.readStateBeforeSubmit();
  if (isInboundTransferPastRedeem(stateBefore))
    return { kind: "nothingSubmitted", state: stateBefore };
  let submission: InboundSubmission | undefined;
  try {
    submission = await steps.submitRedeem(options.dryRun);
  } catch (submitError) {
    const stateAfter = await readStateAfterSubmitError(steps, submitError);
    if (!isInboundTransferPastRedeem(stateAfter)) throw submitError;
    return {
      kind: "submitError",
      submitErrorText: (submitError as Error).message,
      state: stateAfter,
    };
  }
  if (submission === undefined) return { kind: "dryRun", state: stateBefore };
  const stateAfter = await readStateAfterConfirmedSubmit(steps, submission);
  if (stateAfter.kind === "NotReceived")
    throw new Error(
      `redeem ${submission.transactionId} confirmed, but the manager has no record of the transfer after it`
    );
  return {
    kind: "submitted",
    transactionId: submission.transactionId,
    state: stateAfter,
  };
}

export interface InboundReleaseSteps {
  readStateBeforeSubmit(): Promise<InboundTransferState>;
  readManagerIsPaused(): Promise<boolean>;
  /** Resolves undefined in a dry run. Rejects when the outcome is not a confirmed success. */
  submitRelease(
    dryRun: boolean,
    releaseAction: InboundReleaseAction
  ): Promise<InboundSubmission | undefined>;
  /** Reads at or after the submitted transaction. */
  readStateAfterSubmit(): Promise<InboundTransferState>;
}

/**
 * Results that end a release. executeMsg can meet the inbound rate limit, so it also ends on a
 * queued transfer; the next step is a queued-transfer release.
 */
function isAcceptedReleaseResult(
  releaseAction: InboundReleaseAction,
  state: InboundTransferState
): boolean {
  if (state.kind === "Released") return true;
  if (releaseAction.kind !== "ExecuteApprovedMessage") return false;
  if (state.kind === "QueuedUntil") return true;
  return (
    state.kind === "ReleasableNow" &&
    state.releaseAction.kind === "ReleaseQueuedTransfer"
  );
}

/** Submits only for ReleasableNow on an unpaused manager; see isAcceptedReleaseResult. */
export async function runInboundRelease(
  steps: InboundReleaseSteps,
  options: { dryRun: boolean }
): Promise<InboundFlowResult> {
  const stateBefore = await steps.readStateBeforeSubmit();
  if (stateBefore.kind !== "ReleasableNow")
    throw new Error(
      `the transfer is ${describeInboundTransferState(stateBefore)}; nothing submitted`
    );
  // SECURITY: release_inbound and completeInboundQueuedTransfer revert while paused.
  if (await steps.readManagerIsPaused())
    throw new Error("the manager is paused; nothing submitted");
  let submission: InboundSubmission | undefined;
  try {
    submission = await steps.submitRelease(
      options.dryRun,
      stateBefore.releaseAction
    );
  } catch (submitError) {
    const stateAfter = await readStateAfterSubmitError(steps, submitError);
    if (!isAcceptedReleaseResult(stateBefore.releaseAction, stateAfter))
      throw submitError;
    return {
      kind: "submitError",
      submitErrorText: (submitError as Error).message,
      state: stateAfter,
    };
  }
  if (submission === undefined) return { kind: "dryRun", state: stateBefore };
  const stateAfter = await readStateAfterConfirmedSubmit(steps, submission);
  if (!isAcceptedReleaseResult(stateBefore.releaseAction, stateAfter))
    throw new Error(
      `release ${submission.transactionId} confirmed, but the transfer is not released: ${describeInboundTransferState(stateAfter)}`
    );
  return {
    kind: "submitted",
    transactionId: submission.transactionId,
    state: stateAfter,
  };
}

async function readStateAfterSubmitError(
  steps: { readStateAfterSubmit(): Promise<InboundTransferState> },
  submitError: unknown
): Promise<InboundTransferState> {
  try {
    return await steps.readStateAfterSubmit();
  } catch {
    throw submitError;
  }
}

async function readStateAfterConfirmedSubmit(
  steps: { readStateAfterSubmit(): Promise<InboundTransferState> },
  submission: InboundSubmission
): Promise<InboundTransferState> {
  try {
    return await steps.readStateAfterSubmit();
  } catch (err) {
    throw new Error(
      `${submission.transactionId} confirmed; the state read after it failed (${(err as Error).message}). ` +
        `Run the same command again to read the state; it submits nothing once the transfer is executed.`
    );
  }
}

export interface InboundResultContext {
  operation: "redeem" | "release";
  releaseCommandText: string;
  /** EVM: the receipt confirmation depth. */
  releasedQualifierText?: string;
}

export function inboundResultLines(
  result: InboundFlowResult,
  context: InboundResultContext
): string[] {
  const lines: string[] = [];
  if (result.kind === "nothingSubmitted")
    lines.push(`${context.operation}: nothing submitted`);
  if (result.kind === "dryRun")
    lines.push(`${context.operation}: dry run, nothing submitted`);
  if (result.kind === "submitted")
    lines.push(`${context.operation}: tx ${result.transactionId} confirmed`);
  if (result.kind === "submitError")
    lines.push(`${context.operation}: ${result.submitErrorText}`);
  const stateText = describeInboundTransferState(result.state);
  lines.push(
    result.state.kind === "Released" && context.releasedQualifierText
      ? `state: ${stateText} (${context.releasedQualifierText})`
      : `state: ${stateText}`
  );
  if (result.state.kind === "QueuedUntil")
    lines.push(
      `next: after the release time, run: ${context.releaseCommandText}`
    );
  if (result.state.kind === "ReleasableNow")
    lines.push(`next: ${context.releaseCommandText}`);
  return lines;
}

/** Canton Release and Mint pay in the redeem transaction. */
export function checkReleaseChainHasInboundQueue(chain: ChainName): void {
  if (chain === "Canton")
    throw new Error(
      "Canton NTT has no inbound queue; the redeem pays the recipient. Nothing to release."
    );
}
