// Ledger rejections of a redeem command that prove its VAA digest consumed. The texts are the JSON Ledger API
// answers of the participant (pinned by __tests__/redeemStatus.test.ts and the sandbox integration test).
import { CantonLedgerError } from "@wormhole-foundation/sdk-canton";
import { redeemCommandId } from "./commandIds.js";

/** Rejection bodies are a few kB; a larger one is not one of the matched answers */
const REDEEM_REJECTION_BODY_MAX_CHARS = 65_536;

const REPLAY_ASSERTION_CODE = "DAML_FAILURE";
const REPLAY_ASSERTION_ERROR_ID =
  "UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed";
/** The core's assertion in ReplayNode.ConsumeDigest (Wormhole.Core.Replay) */
const REPLAY_ASSERTION_CAUSE =
  "Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed";
/** First line of the exercise trace: the 8-hex-character package id prefix, then the choice */
const REPLAY_ASSERTION_TRACE =
  /^ {4}in choice ([0-9a-f]{8}):Wormhole\.Core\.Replay:ReplayNode:ConsumeDigest on contract [0-9a-f]+ /;

const DUPLICATE_COMMAND_CODE = "DUPLICATE_COMMAND";
const DUPLICATE_COMMAND_CAUSE = "Command submission already exists.";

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
  return (
    typeof commands === "string" &&
    commands.includes(`commandId: '${commandId}'`)
  );
}

function isDuplicateOfAcceptedCommand(
  body: LedgerRejectionBody,
  commandId: string
): boolean {
  if (body.code !== DUPLICATE_COMMAND_CODE) return false;
  if (body.cause !== DUPLICATE_COMMAND_CAUSE) return false;
  if (body.context["accepted"] !== "true") return false;
  const changeId = body.context["changeId"];
  return typeof changeId === "string" && changeId.includes(`,${commandId},`);
}

/**
 * True when `rejection`, thrown by a Canton signer for the redeem of `digest`, is the participant's answer that
 * the digest is consumed: the core replay assertion in ReplayNode.ConsumeDigest of a pinned core package, or a
 * duplicate of an accepted command with the digest's redeem command id. Release and Mint consume the digest in
 * the delivering transaction, so either answer means the transfer completed.
 *
 * SECURITY: only a CantonLedgerError counts (the participant's HTTP answer); the match is on exact codes and
 * causes plus the command id, never on a substring of free text.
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
