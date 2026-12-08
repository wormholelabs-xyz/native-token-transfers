// Ledger rejections that prove an earlier effect: a redeem whose VAA digest is consumed, and a command the
// participant accepted before. The texts are the JSON Ledger API answers of the participant (pinned by
// __tests__/redeemStatus.test.ts and the sandbox integration test).
import { CantonLedgerError } from "@wormhole-foundation/sdk-canton";
import { redeemCommandId } from "./commandIds.js";

/** Rejection bodies are a few kB; a larger one is not one of the matched answers */
const REDEEM_REJECTION_BODY_MAX_CHARS = 65_536;

const REPLAY_ASSERTION_CODE = "DAML_FAILURE";
const REPLAY_ASSERTION_ERROR_ID =
  "UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed";
/** The core's assertion in GuardianGovernanceReplayNode.ConsumeGuardianGovernanceDigest (Wormhole.Core.Replay) */
const REPLAY_ASSERTION_CAUSE =
  "Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed";
/** First line of the exercise trace: the 8-hex-character package id prefix, then the choice */
const REPLAY_ASSERTION_TRACE =
  /^ {4}in choice ([0-9a-f]{8}):Wormhole\.Core\.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract [0-9a-f]+ /;

const DUPLICATE_COMMAND_CODE = "DUPLICATE_COMMAND";
const DUPLICATE_COMMAND_CAUSE = "Command submission already exists.";
/** ChangeId(<userId>,<commandId>,Set(<actAs parties>)); user ids, command ids and party ids hold no comma or parenthesis */
const DUPLICATE_CHANGE_ID = /^ChangeId\(([^,()]+),([^,()]+),Set\(([^()]*)\)\)$/;
/** completion_offset of a DUPLICATE_COMMAND context: a positive absolute offset */
const COMPLETION_OFFSET_PATTERN = /^[1-9][0-9]{0,15}$/;
/** The commandId field of the rejected submission's commands text: "{..., commandId: '<id>', ...}" */
const COMMANDS_COMMAND_ID_FIELD = /(?:\{|, )commandId: '([^']*)'(?=, |\})/g;

function commandIdOfChangeId(changeId: string): string | undefined {
  return DUPLICATE_CHANGE_ID.exec(changeId)?.[2];
}

/** The one commandId field of a commands text; undefined when it has none or more than one */
function commandIdOfCommands(commands: string): string | undefined {
  const fields = [...commands.matchAll(COMMANDS_COMMAND_ID_FIELD)];
  return fields.length === 1 ? fields[0]![1] : undefined;
}

interface LedgerRejectionBody {
  code: string;
  cause: string;
  context: Record<string, unknown>;
}

function parseLedgerRejectionBody(
  rejection: CantonLedgerError
): LedgerRejectionBody | undefined {
  if (rejection.body.length > REDEEM_REJECTION_BODY_MAX_CHARS) return undefined;
  let parsed: unknown;
  try {
    parsed = JSON.parse(rejection.body);
  } catch {
    return undefined;
  }
  if (typeof parsed !== "object" || parsed === null) return undefined;
  const { code, cause, context } = parsed as Record<string, unknown>;
  if (typeof code !== "string" || typeof cause !== "string") return undefined;
  if (typeof context !== "object" || context === null) return undefined;
  if (code !== rejection.code) return undefined;
  return { code, cause, context: context as Record<string, unknown> };
}

function isReplayAssertionOfPinnedCore(
  body: LedgerRejectionBody,
  commandId: string,
  corePackageIds: readonly string[]
): boolean {
  if (body.code !== REPLAY_ASSERTION_CODE) return false;
  if (body.cause !== REPLAY_ASSERTION_CAUSE) return false;
  if (body.context["error_id"] !== REPLAY_ASSERTION_ERROR_ID) return false;
  const trace = body.context["exercise_trace"];
  if (typeof trace !== "string") return false;
  const packagePrefix = REPLAY_ASSERTION_TRACE.exec(trace)?.[1];
  if (packagePrefix === undefined) return false;
  if (!corePackageIds.some((id) => id.startsWith(packagePrefix))) return false;
  const commands = body.context["commands"];
  if (typeof commands !== "string") return false;
  return commandIdOfCommands(commands) === commandId;
}

function isDuplicateOfAcceptedCommand(
  body: LedgerRejectionBody,
  commandId: string
): boolean {
  if (body.code !== DUPLICATE_COMMAND_CODE) return false;
  if (body.cause !== DUPLICATE_COMMAND_CAUSE) return false;
  if (body.context["accepted"] !== "true") return false;
  const changeId = body.context["changeId"];
  if (typeof changeId !== "string") return false;
  return commandIdOfChangeId(changeId) === commandId;
}

/** An earlier submission of the same command that the participant accepted */
export interface AcceptedDuplicateCommand {
  /** Offset of the earlier submission's completion, when the answer names one */
  completionOffset: number | undefined;
}

/**
 * The accepted earlier submission that `rejection`, thrown by a Canton signer for `commandId`, reports:
 * DUPLICATE_COMMAND with accepted "true" and the command id in its changeId. Undefined for any other answer.
 *
 * SECURITY: only a CantonLedgerError counts (the participant's HTTP answer); the match is on the exact code,
 * cause and accepted flag, plus the command id parsed from the changeId.
 */
export function acceptedDuplicateOfCommand(
  rejection: unknown,
  commandId: string
): AcceptedDuplicateCommand | undefined {
  if (!(rejection instanceof CantonLedgerError)) return undefined;
  const body = parseLedgerRejectionBody(rejection);
  if (body === undefined) return undefined;
  if (!isDuplicateOfAcceptedCommand(body, commandId)) return undefined;
  const offsetText = body.context["completion_offset"];
  const completionOffset =
    typeof offsetText === "string" && COMPLETION_OFFSET_PATTERN.test(offsetText)
      ? Number(offsetText)
      : undefined;
  if (completionOffset !== undefined && !Number.isSafeInteger(completionOffset))
    return { completionOffset: undefined };
  return { completionOffset };
}

/**
 * True when `rejection`, thrown by a Canton signer for the redeem of `digest`, is the participant's answer that
 * the digest is consumed: the core replay assertion in GuardianGovernanceReplayNode.ConsumeGuardianGovernanceDigest
 * of a pinned core package, or a
 * duplicate of an accepted command with the digest's redeem command id. Release and Mint consume the digest in
 * the delivering transaction, so either answer means the transfer completed.
 *
 * SECURITY: only a CantonLedgerError counts (the participant's HTTP answer); the match is on exact codes and
 * causes plus the command id parsed from its field.
 */
export function redeemRejectionProvesDigestConsumed(
  rejection: unknown,
  digest: string,
  corePackageIds: readonly string[]
): boolean {
  if (!(rejection instanceof CantonLedgerError)) return false;
  if (corePackageIds.length === 0)
    throw new Error(
      "redeemRejectionProvesDigestConsumed needs a core package id"
    );
  const commandId = redeemCommandId(digest);
  const body = parseLedgerRejectionBody(rejection);
  if (body === undefined) return false;
  return (
    isReplayAssertionOfPinnedCore(body, commandId, corePackageIds) ||
    isDuplicateOfAcceptedCommand(body, commandId)
  );
}
