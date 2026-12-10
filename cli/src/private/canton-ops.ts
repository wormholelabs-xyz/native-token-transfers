// Canton send and redeem through the Canton NTT SDK (@wormhole-foundation/sdk-canton-ntt): the
// registry's Canton leg becomes the SDK config; the SDK reads the flow, runs the anchor checks
// against the registry values, and builds the one command; a local-party signer submits it.
import type { Network } from "@wormhole-foundation/sdk-base";
import { encoding } from "@wormhole-foundation/sdk-base";
import {
  UniversalAddress,
  deserialize,
  serialize,
} from "@wormhole-foundation/sdk-definitions";
import type { Contracts } from "@wormhole-foundation/sdk-definitions";
import type { Ntt } from "@wormhole-foundation/sdk-definitions-ntt";
import {
  CantonAddress,
  CantonLedgerError,
  CantonLocalSigner,
  CantonSubmitResultUnknownError,
  CantonTokenProviderError,
  CantonUnsignedTransaction,
} from "@wormhole-foundation/sdk-canton";
import type {
  CantonLedgerClient,
  FetchFunction,
  JsTransaction,
} from "@wormhole-foundation/sdk-canton";
import {
  CantonNtt,
  acceptedDuplicateOfCommand,
  register as registerCantonNtt,
  transferCommandId,
} from "@wormhole-foundation/sdk-canton-ntt";
import type {
  CantonNttContracts,
  NttFlowSource,
} from "@wormhole-foundation/sdk-canton-ntt";

import {
  sdkChainForRegistryChain,
  type CantonChainConfig,
  type ChainName,
  type Deployment,
  type PrivateRegistry,
} from "./config.js";
import {
  hex32ToBytes,
  parseCantonContractId,
  type CantonContractId,
  type CantonPartyId,
  type Hex32,
  type RawAmount,
  type TransferNonceU32,
} from "./types.js";
import type { ParsedTransferVaa } from "./vaa.js";
import {
  newSendAttemptId,
  parseCantonSendCommandId,
  type CantonSendCommandId,
  type CantonSendJournal,
  type CantonSendJournalEntry,
} from "./canton-send-journal.js";

// The NTT payload layouts (VAA decoding) and the Ntt protocol on Canton.
registerCantonNtt();

/** The ledger, the acting party and the flow source of one Canton send or redeem */
export interface CantonClients {
  /** JSON Ledger API client of the user's participant */
  ledger: CantonLedgerClient;
  /** The party the command acts as: the sender, or the redeem executor */
  partyId: CantonPartyId;
  /** Where flows come from; default: the flow service at the registry's disclosureServiceUrl */
  flowSource?: NttFlowSource;
  /** fetch for the default flow source (tests) */
  fetch?: FetchFunction;
  /** Wait before a rebuild after a stale contract reads the flow again; default: the SDK's (5.5 s) */
  rebuildDelayMs?: number;
  /** User id on each submission, for a ledger whose token is not a user token (tests, sandboxes) */
  userId?: string;
}

function cantonLeg(deployment: Deployment): CantonChainConfig {
  const canton = deployment.chains.Canton;
  if (!canton)
    throw new Error(`deployment "${deployment.name}" has no Canton leg`);
  return canton;
}

/**
 * The SDK config of a registry's Canton leg: manager -> ntt.manager, emitter ->
 * ntt.transceiver.wormhole, instrument -> ntt.token "<admin>/<id>", decimals -> ntt.tokenDecimals,
 * guardianGovernance -> coreBridge, and reserveCustodian, mode, the vetted package ids and the
 * disclosure service URL -> ntt.canton. The SDK pins each of them in its anchor checks.
 */
export function cantonNttContracts(
  registry: PrivateRegistry,
  deployment: Deployment
): Contracts & { ntt: CantonNttContracts } {
  const canton = cantonLeg(deployment);
  return {
    coreBridge: canton.guardianGovernance,
    ntt: {
      manager: canton.manager,
      token: `${canton.instrument.admin}/${canton.instrument.id}`,
      tokenDecimals: canton.decimals,
      transceiver: { wormhole: canton.emitter },
      canton: {
        reserveCustodian: canton.reserveCustodian,
        flowServiceUrl: registry.canton.disclosureServiceUrl.href,
        nttPackageIds: { current: canton.vettedPackageIds.ntt },
        corePackageIds: { current: canton.vettedPackageIds.core },
        mode: canton.mode,
      },
    },
  };
}

/** The SDK's Ntt client of a deployment's Canton leg */
export function cantonNttFor(
  registry: PrivateRegistry,
  deployment: Deployment,
  clients: CantonClients
): CantonNtt<Network, "Canton"> {
  return CantonNtt.withOptions<Network, "Canton">(
    registry.network,
    "Canton",
    clients.ledger,
    cantonNttContracts(registry, deployment),
    {
      ...(clients.flowSource ? { flowSource: clients.flowSource } : {}),
      ...(clients.fetch ? { fetch: clients.fetch } : {}),
      ...(clients.rebuildDelayMs !== undefined
        ? { rebuildDelayMs: clients.rebuildDelayMs }
        : {}),
    }
  );
}

async function onlyTransaction(
  generator: AsyncGenerator<CantonUnsignedTransaction<Network, "Canton">>
): Promise<CantonUnsignedTransaction<Network, "Canton">> {
  const transactions: CantonUnsignedTransaction<Network, "Canton">[] = [];
  for await (const transaction of generator) transactions.push(transaction);
  if (transactions.length !== 1)
    throw new Error(
      `expected one Canton transaction, the SDK built ${transactions.length}`
    );
  return transactions[0]!;
}

/** The transaction with a rebuild that says so */
function announcingRebuilds(
  transaction: CantonUnsignedTransaction<Network, "Canton">
): CantonUnsignedTransaction<Network, "Canton"> {
  const { rebuild } = transaction;
  if (!rebuild) return transaction;
  let attemptNumber = 1;
  return new CantonUnsignedTransaction(
    transaction.transaction,
    transaction.network,
    transaction.chain,
    transaction.description,
    transaction.parallelizable,
    async () => {
      attemptNumber++;
      console.log(
        `  a disclosed contract changed; new flow, attempt ${attemptNumber}`
      );
      return rebuild();
    }
  );
}

function dryRunLine(
  transaction: CantonUnsignedTransaction<Network, "Canton">
): string {
  return `  [dry-run] would submit command ${transaction.transaction.commandId} with ${transaction.transaction.disclosedContracts.length} disclosed contracts`;
}

/**
 * Submits one transaction as the clients' party; returns the update id and the transaction.
 * onLedgerClientFailure receives each error of the ledger client's submit call, before the signer
 * wraps it.
 */
async function submit(
  clients: CantonClients,
  transaction: CantonUnsignedTransaction<Network, "Canton">,
  onLedgerClientFailure: (err: unknown) => void = () => {}
): Promise<{ updateId: string; committed: JsTransaction | undefined }> {
  let committed: JsTransaction | undefined;
  const observedLedger: CantonLedgerClient = Object.create(clients.ledger);
  observedLedger.submitAndWaitForTransaction = async (...submitArguments) => {
    try {
      return await clients.ledger.submitAndWaitForTransaction(
        ...submitArguments
      );
    } catch (err) {
      onLedgerClientFailure(err);
      throw err;
    }
  };
  const signer = new CantonLocalSigner(
    "Canton",
    observedLedger,
    clients.partyId,
    {
      ...(clients.userId !== undefined ? { userId: clients.userId } : {}),
      // The rebuild of an NTT transaction waits itself, past the flow service cache
      // (CantonNttOptions.rebuildDelayMs); the signer adds no wait of its own.
      rebuildDelayMs: 0,
      onTransaction: (tx) => {
        committed = tx;
      },
    }
  );
  const [updateId] = await signer.signAndSend([
    announcingRebuilds(transaction),
  ]);
  return { updateId: updateId!, committed };
}

/**
 * Ledger error codes that refuse this submission for good: interpretation, authorization and
 * request validation failures, and contracts that are archived or locked. Any other code, such as
 * SUBMISSION_ALREADY_IN_FLIGHT, DUPLICATE_COMMAND or a code added later, leaves the result unknown.
 */
const DEFINITE_REFUSAL_LEDGER_CODES: ReadonlySet<string> = new Set([
  "DAML_FAILURE",
  "DAML_AUTHORIZATION_ERROR",
  "CONTRACT_NOT_FOUND",
  "LOCAL_VERDICT_INACTIVE_CONTRACTS",
  "LOCAL_VERDICT_LOCKED_CONTRACTS",
  "INVALID_ARGUMENT",
  "INVALID_FIELD",
  "MISSING_FIELD",
  "PERMISSION_DENIED",
]);

/**
 * True when the participant answered a submission with a definite refusal: a 4xx status other
 * than 408 and 429 with a code in DEFINITE_REFUSAL_LEDGER_CODES. Every other failed answer leaves
 * the result unknown: a 5xx or 408 can come from the participant or a proxy while the command
 * still commits, a 429 is a refusal to answer, and a body with no error code is not the
 * participant's verdict.
 */
export function isDefiniteLedgerRejection(err: unknown): boolean {
  return (
    err instanceof CantonLedgerError &&
    err.status >= 400 &&
    err.status <= 499 &&
    err.status !== 408 &&
    err.status !== 429 &&
    err.code !== undefined &&
    DEFINITE_REFUSAL_LEDGER_CODES.has(err.code)
  );
}

/** What a failed submission of a send command says about the command */
export type CantonSubmitFailure =
  | { kind: "not-sent" }
  | { kind: "accepted-earlier"; completionOffset: number | undefined }
  | { kind: "rejected" }
  | { kind: "result-unknown" };

export function classifyCantonSubmitFailure(
  err: unknown,
  commandId: string
): CantonSubmitFailure {
  // The token provider failed before the request was sent.
  if (err instanceof CantonTokenProviderError) return { kind: "not-sent" };
  const acceptedDuplicate = acceptedDuplicateOfCommand(err, commandId);
  if (acceptedDuplicate !== undefined)
    return {
      kind: "accepted-earlier",
      completionOffset: acceptedDuplicate.completionOffset,
    };
  if (isDefiniteLedgerRejection(err)) return { kind: "rejected" };
  return { kind: "result-unknown" };
}

/** Completions read per request; below the participant's http-list-max-elements-limit (default 200) */
const COMPLETIONS_PAGE_LIMIT = 100;
const COMPLETIONS_PAGES_MAX = 50;
/** A page ends after this much time without a new completion: the stream reached the ledger end */
const COMPLETIONS_IDLE_TIMEOUT_MS = 1_000;
const COMPLETION_STATUS_OK = 0;

/** A search of a command's completions after an offset */
export interface CommandCompletionQuery {
  userId: string;
  partyId: CantonPartyId;
  commandId: string;
  beginExclusive: number;
}

export type CommandCompletionSearchResult =
  | { kind: "committed"; updateId: string; offset: number }
  | { kind: "not-committed"; failedCompletions: number; searchedTo: number };

interface CompletionOfCommand {
  commandId: string;
  userId: string;
  actAs: readonly string[];
  statusCode: number;
  updateId: string | undefined;
  offset: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseOffset(value: unknown, what: string): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1)
    throw new Error(
      `${what} ${JSON.stringify(value)} is not a positive offset`
    );
  return value;
}

/** One element of a completions response: a completion, an offset checkpoint, or empty */
function parseCompletionElement(
  element: unknown
):
  | { kind: "completion"; completion: CompletionOfCommand }
  | { kind: "checkpoint"; offset: number }
  | { kind: "empty" } {
  const response = isRecord(element)
    ? element["completionResponse"]
    : undefined;
  if (!isRecord(response))
    throw new Error("a completions element has no completionResponse");
  const variants = Object.keys(response);
  if (variants.length !== 1)
    throw new Error(
      `a completionResponse has ${variants.length} variants, expected 1`
    );
  const variant = response[variants[0]!];
  const value = isRecord(variant) ? variant["value"] : undefined;
  switch (variants[0]) {
    case "Empty":
      return { kind: "empty" };
    case "OffsetCheckpoint":
      if (!isRecord(value)) throw new Error("an OffsetCheckpoint has no value");
      return {
        kind: "checkpoint",
        offset: parseOffset(value["offset"], "checkpoint offset"),
      };
    case "Completion": {
      if (!isRecord(value)) throw new Error("a Completion has no value");
      const { commandId, userId, actAs, status, updateId } = value;
      if (typeof commandId !== "string")
        throw new Error("a Completion has no commandId");
      if (typeof userId !== "string")
        throw new Error("a Completion has no userId");
      if (
        !Array.isArray(actAs) ||
        !actAs.every((party) => typeof party === "string")
      )
        throw new Error("a Completion has no actAs parties");
      if (!isRecord(status) || !Number.isInteger(status["code"]))
        throw new Error(`the Completion of ${commandId} has no status code`);
      if (updateId !== undefined && typeof updateId !== "string")
        throw new Error(
          `the Completion of ${commandId} has an invalid updateId`
        );
      return {
        kind: "completion",
        completion: {
          commandId,
          userId,
          actAs,
          statusCode: status["code"] as number,
          updateId: updateId === "" ? undefined : updateId,
          offset: parseOffset(value["offset"], "completion offset"),
        },
      };
    }
    default:
      throw new Error(`unknown completionResponse variant ${variants[0]}`);
  }
}

/** GET /v2/state/latest-pruned-offsets: the participant's pruning offset, 0 when nothing is pruned */
async function readParticipantPrunedOffset(
  ledger: CantonLedgerClient
): Promise<number> {
  const response = await ledger.request(
    "GET",
    "/v2/state/latest-pruned-offsets"
  );
  if (!isRecord(response))
    throw new Error("the latest-pruned-offsets answer is not an object");
  const pruned = response["participantPrunedUpToInclusive"] ?? 0;
  if (typeof pruned !== "number" || !Number.isSafeInteger(pruned) || pruned < 0)
    throw new Error(
      `participantPrunedUpToInclusive ${JSON.stringify(pruned)} is not an offset`
    );
  return pruned;
}

/**
 * Searches the completions of the user and party after query.beginExclusive, up to a ledger end
 * read at the start, in at most COMPLETIONS_PAGES_MAX pages. Every page is read, so a failed
 * completion before a successful one of the same command id still finds the success.
 *
 * SECURITY: refuses, rather than answers "not committed", when the participant pruned past the
 * start, when its ledger end is before the start, or when the pages run out before the ledger end.
 */
export async function searchCommandCompletions(
  ledger: CantonLedgerClient,
  query: CommandCompletionQuery
): Promise<CommandCompletionSearchResult> {
  // The completions API requires beginExclusive above the pruning offset.
  const prunedOffset = await readParticipantPrunedOffset(ledger);
  if (prunedOffset > 0 && prunedOffset >= query.beginExclusive)
    throw new Error(
      `the participant pruned up to offset ${prunedOffset}, at or after the search start ${query.beginExclusive}; the completions of command ${query.commandId} are not readable`
    );
  const searchEnd = await ledger.ledgerEnd();
  if (searchEnd < query.beginExclusive)
    throw new Error(
      `the participant's ledger end ${searchEnd} is before the journal's ${query.beginExclusive}: another participant, or a reset ledger`
    );
  let pageStart = query.beginExclusive;
  let failedCompletions = 0;
  for (let page = 0; page < COMPLETIONS_PAGES_MAX; page++) {
    if (pageStart >= searchEnd)
      return {
        kind: "not-committed",
        failedCompletions,
        searchedTo: pageStart,
      };
    // Deprecated since Canton 3.5, served by 3.7.3. Its successor /v2/commands/command-completions
    // has no user id in the request, but its completions carry userId, so a client-side filter
    // would serve too. This endpoint filters by user id on the participant: fewer pages to the
    // ledger end within COMPLETIONS_PAGES_MAX. A page-budget trade-off.
    const response = await ledger.request(
      "POST",
      `/v2/commands/completions?limit=${COMPLETIONS_PAGE_LIMIT}&stream_idle_timeout_ms=${COMPLETIONS_IDLE_TIMEOUT_MS}`,
      {
        userId: query.userId,
        parties: [query.partyId],
        beginExclusive: pageStart,
      }
    );
    if (!Array.isArray(response))
      throw new Error("the completions answer is not a list");
    if (response.length > COMPLETIONS_PAGE_LIMIT)
      throw new Error(
        `the completions answer has ${response.length} elements, above the limit ${COMPLETIONS_PAGE_LIMIT}`
      );
    // An empty page ended on the idle timeout, which can fire while the participant still reads
    // forward from an old offset: it proves nothing about the offsets after pageStart.
    if (response.length === 0)
      throw new Error(
        `completions of command ${query.commandId} read to offset ${pageStart} of ledger end ${searchEnd}: not proven. The participant answered an empty page before its ledger end; try again later`
      );
    let pageEnd = pageStart;
    for (const element of response) {
      const parsed = parseCompletionElement(element);
      if (parsed.kind === "empty") continue;
      const offset =
        parsed.kind === "checkpoint" ? parsed.offset : parsed.completion.offset;
      if (offset <= pageStart)
        throw new Error(
          `completion offset ${offset} is not after ${pageStart}`
        );
      pageEnd = Math.max(pageEnd, offset);
      if (parsed.kind !== "completion") continue;
      const completion = parsed.completion;
      if (
        completion.commandId !== query.commandId ||
        completion.userId !== query.userId ||
        !completion.actAs.includes(query.partyId)
      )
        continue;
      if (completion.statusCode !== COMPLETION_STATUS_OK) {
        failedCompletions++;
        continue;
      }
      if (completion.updateId === undefined)
        throw new Error(
          `the successful completion of command ${query.commandId} at offset ${completion.offset} has no update id`
        );
      return {
        kind: "committed",
        updateId: completion.updateId,
        offset: completion.offset,
      };
    }
    if (pageEnd === pageStart)
      throw new Error(`the completions page after ${pageStart} has no offset`);
    pageStart = pageEnd;
  }
  throw new Error(
    `more than ${COMPLETIONS_PAGES_MAX} pages of completions after offset ${query.beginExclusive} (read to ${pageStart}, ledger end ${searchEnd}); the result of command ${query.commandId} is not known`
  );
}

/**
 * Parses --custodian-preapproval or --recipient-preapproval. cantonLegApplies is false when the Canton leg is
 * not the one the flag names: the send source for the custodian, the redeem destination for the recipient.
 */
export function parseCantonPreapprovalFlag(
  raw: string | undefined,
  flagName: "--custodian-preapproval" | "--recipient-preapproval",
  cantonLegApplies: boolean
): CantonContractId | undefined {
  if (raw === undefined) return undefined;
  if (!cantonLegApplies)
    throw new Error(
      flagName === "--custodian-preapproval"
        ? `${flagName} applies only to a send from Canton`
        : `${flagName} applies only to a redeem on Canton`
    );
  try {
    return parseCantonContractId(raw);
  } catch (err) {
    throw new Error(`${flagName}: ${(err as Error).message}`);
  }
}

export interface CantonSendInput {
  registry: PrivateRegistry;
  deployment: Deployment;
  destinationChain: ChainName;
  rawAmount: RawAmount;
  /** The decimals rawAmount is in; the SDK refuses the transfer when the NttManager has others */
  tokenDecimals: number;
  recipient: Hex32;
  /** The destination leg's manager in the registry; the Canton peer for destinationChain must equal it */
  destinationManager: Hex32;
  transferNonce: TransferNonceU32;
  /** The reserve custodian's TransferPreapproval (lock/unlock); the flow service then reads no preapproval list */
  custodianPreapprovalContractId?: CantonContractId;
}

/**
 * A first submission takes a random nonce and fresh input holdings. A retry repeats a nonce and pins
 * the input holdings of its journal entry; allowUnjournaledRetry also permits a retry with no entry.
 */
export type CantonSendAttempt =
  | { kind: "first-submission" }
  | { kind: "retry"; allowUnjournaledRetry: boolean };

export interface CantonSendOptions {
  dryRun: boolean;
  attempt: CantonSendAttempt;
  journal: CantonSendJournal;
}

export interface CantonSendResult {
  commandId: string;
  updateId: string;
  sequence?: string;
}

/** The Ledger API user id of the submissions: clients.userId, else the token's user */
async function readSubmittingUserId(clients: CantonClients): Promise<string> {
  if (clients.userId !== undefined) return clients.userId;
  const response = await clients.ledger.request(
    "GET",
    "/v2/authenticated-user"
  );
  const user = isRecord(response) ? response["user"] : undefined;
  const userId = isRecord(user) ? user["id"] : undefined;
  if (typeof userId !== "string" || userId === "")
    throw new Error("the participant did not name the token's user id");
  return userId;
}

/** The command id of a send: transferCommandId over the fields the SDK hashes */
function sendCommandIdOf(
  clients: CantonClients,
  input: CantonSendInput
): CantonSendCommandId {
  return parseCantonSendCommandId(
    transferCommandId({
      user: clients.partyId,
      manager: cantonLeg(input.deployment).manager,
      rawAmount: input.rawAmount,
      recipientChainId: input.registry.chainIds[input.destinationChain],
      recipient: input.recipient,
      nonce: input.transferNonce,
    })
  );
}

function committedEarlierError(
  commandId: string,
  updateId: string,
  journalPath: string
): Error {
  return new Error(
    `Canton command ${commandId} committed earlier (update ${updateId}; journal ${journalPath}). Do not send it again; find its sequence from the update.`
  );
}

/**
 * The journal entry a retry pins its input holdings from, after the entry matches this user, party
 * and participant and the completions after its ledger end show no commit. Undefined for a retry
 * without an entry that allowUnjournaledRetry permits.
 */
async function journalEntryOfRetry(
  clients: CantonClients,
  input: CantonSendInput,
  commandId: CantonSendCommandId,
  userId: string,
  journal: CantonSendJournal,
  allowUnjournaledRetry: boolean,
  dryRun: boolean
): Promise<CantonSendJournalEntry | undefined> {
  const journalPath = journal.entryPath(commandId);
  const entry = journal.readEntry(commandId);
  if (entry === undefined) {
    if (!allowUnjournaledRetry)
      throw new Error(
        `no journal entry for command ${commandId} (${journalPath}): this CLI did not submit it, so it cannot pin the first submission's input holdings. A retry without them can transfer twice once the participant's deduplication period ends. Check the first submission on the ledger, then pass --force-unjournaled-retry to send anyway. Nothing has been submitted.`
      );
    return undefined;
  }
  if (entry.transferNonce !== input.transferNonce)
    throw new Error(
      `journal entry ${journalPath} has nonce ${entry.transferNonce}, not ${input.transferNonce}`
    );
  if (entry.partyId !== clients.partyId)
    throw new Error(
      `journal entry ${journalPath} is of party ${entry.partyId}, not ${clients.partyId}; nothing has been submitted`
    );
  if (entry.userId !== userId)
    throw new Error(
      `journal entry ${journalPath} is of user id ${entry.userId}, not ${userId}: the participant deduplicates per user id. Retry with the first submission's user; nothing has been submitted`
    );
  const participantUrl = clients.ledger.baseUrl.href;
  if (entry.participantUrl !== participantUrl)
    throw new Error(
      `journal entry ${journalPath} is of participant ${entry.participantUrl}, not ${participantUrl}. Retry on the first submission's participant; nothing has been submitted`
    );
  if (entry.outcome.kind === "committed")
    throw committedEarlierError(commandId, entry.outcome.updateId, journalPath);
  const search = await searchCommandCompletions(clients.ledger, {
    userId,
    partyId: clients.partyId,
    commandId,
    beginExclusive: entry.ledgerEndBeforeSubmit,
  });
  if (search.kind === "committed") {
    if (!dryRun) journal.recordCommitted(commandId, search.updateId);
    throw committedEarlierError(commandId, search.updateId, journalPath);
  }
  console.log(
    `  no successful completion of command ${commandId} from offset ${entry.ledgerEndBeforeSubmit} to ${search.searchedTo} (${search.failedCompletions} failed); retrying with the journal's input holdings`
  );
  return entry;
}

/** The earlier submission's update and sequence, as far as the ledger answers */
async function describeAcceptedEarlier(
  clients: CantonClients,
  ntt: CantonNtt<Network, "Canton">,
  commandId: CantonSendCommandId,
  userId: string,
  journal: CantonSendJournal,
  completionOffset: number | undefined
): Promise<string> {
  if (completionOffset === undefined)
    return "the participant did not name its completion offset";
  let search: CommandCompletionSearchResult;
  try {
    search = await searchCommandCompletions(clients.ledger, {
      userId,
      partyId: clients.partyId,
      commandId,
      beginExclusive: completionOffset - 1,
    });
  } catch (err) {
    return `completion offset ${completionOffset}; its completion is not readable (${(err as Error).message})`;
  }
  if (search.kind !== "committed")
    return `completion offset ${completionOffset}; no successful completion found there`;
  journal.recordCommitted(commandId, search.updateId);
  try {
    const transaction = await clients.ledger.transactionById(search.updateId, [
      clients.partyId,
    ]);
    const sequence = ntt.messageIdFromTransaction(transaction).sequence;
    return `completion offset ${completionOffset}, update ${search.updateId}, sequence ${sequence}`;
  } catch (err) {
    return `completion offset ${completionOffset}, update ${search.updateId}; the sequence is not readable (${(err as Error).message})`;
  }
}

/**
 * The cause of a failed submit as the CLI states it. For a result that stays open (no ledger answer, or
 * an answer that is no verdict, such as HTTP 504), the signer wraps the underlying error in its own advice
 * text (CantonSubmitResultUnknownError); the CLI states the underlying error instead and gives its own advice.
 */
function submitFailureCause(
  signerError: unknown,
  lastLedgerClientFailure: unknown
): string {
  if (
    signerError instanceof CantonSubmitResultUnknownError &&
    signerError.cause instanceof Error
  )
    return signerError.cause.message;
  const signerSawNoLedgerAnswer =
    !(signerError instanceof CantonLedgerError) &&
    !(signerError instanceof CantonTokenProviderError) &&
    lastLedgerClientFailure instanceof Error &&
    !(lastLedgerClientFailure instanceof CantonLedgerError) &&
    !(lastLedgerClientFailure instanceof CantonTokenProviderError);
  return signerSawNoLedgerAnswer
    ? (lastLedgerClientFailure as Error).message
    : (signerError as Error).message;
}

function recordRejectedInJournal(
  journal: CantonSendJournal,
  commandId: CantonSendCommandId,
  attemptId: string,
  ledgerErrorCode: string
): void {
  try {
    journal.recordRejected(commandId, attemptId, ledgerErrorCode);
  } catch (err) {
    console.log(
      `  the journal entry ${journal.entryPath(commandId)} did not record the rejection (${(err as Error).message})`
    );
  }
}

/**
 * One NttManager Transfer as the clients' party. The command id derives from the user, manager,
 * amount, destination and nonce. Before the submit the journal records the command id, user,
 * participant, input holdings and ledger end; a retry pins those holdings, so it fails once the
 * first command committed, at any time. On a locking manager that gate relies on the CIP-0056
 * registry archiving the inputs (see checkPinnedInputHoldings). Returns undefined for a dry run
 * (built, not submitted).
 */
export async function cantonSend(
  clients: CantonClients,
  input: CantonSendInput,
  options: CantonSendOptions
): Promise<CantonSendResult | undefined> {
  const { journal, attempt } = options;
  const ntt = cantonNttFor(input.registry, input.deployment, clients);
  const commandId = sendCommandIdOf(clients, input);
  const journalPath = journal.entryPath(commandId);
  const userId = await readSubmittingUserId(clients);
  let retriedEntry: CantonSendJournalEntry | undefined;
  if (attempt.kind === "retry")
    retriedEntry = await journalEntryOfRetry(
      clients,
      input,
      commandId,
      userId,
      journal,
      attempt.allowUnjournaledRetry,
      options.dryRun
    );
  const journaled = retriedEntry !== undefined;
  if (!journaled && journal.readEntry(commandId) !== undefined)
    throw new Error(
      `command ${commandId} already has a journal entry (${journalPath}); nothing has been submitted`
    );
  if (attempt.kind === "retry" && !journaled)
    console.log(
      `  no journal entry for command ${commandId}; --force-unjournaled-retry: fresh input holdings`
    );
  const inputHoldingCids =
    retriedEntry?.inputHoldingCids ??
    (await ntt.selectTransferInputHoldings(
      new CantonAddress(clients.partyId),
      input.rawAmount
    ));
  const transaction = await onlyTransaction(
    ntt.transfer(
      new CantonAddress(clients.partyId),
      input.rawAmount,
      {
        chain: sdkChainForRegistryChain(
          input.registry.network,
          input.destinationChain
        ),
        address: new UniversalAddress(hex32ToBytes(input.recipient)),
      },
      {
        queue: false,
        nonce: input.transferNonce,
        tokenDecimals: input.tokenDecimals,
        recipientManager: new UniversalAddress(
          hex32ToBytes(input.destinationManager)
        ),
        ...(input.custodianPreapprovalContractId !== undefined
          ? {
              custodianPreapprovalContractId:
                input.custodianPreapprovalContractId,
            }
          : {}),
        inputHoldingCids,
      }
    )
  );
  if (transaction.transaction.commandId !== commandId)
    throw new Error(
      `the SDK built command ${transaction.transaction.commandId}, the CLI computed ${commandId}; nothing has been submitted`
    );
  if (options.dryRun) {
    console.log(dryRunLine(transaction));
    return undefined;
  }
  let submissionAttemptId: string;
  if (retriedEntry === undefined) {
    submissionAttemptId = newSendAttemptId();
    const ledgerEndBeforeSubmit = await clients.ledger.ledgerEnd();
    journal.createEntry({
      version: 1,
      commandId,
      transferNonce: input.transferNonce,
      userId,
      partyId: clients.partyId,
      participantUrl: clients.ledger.baseUrl.href,
      inputHoldingCids,
      ledgerEndBeforeSubmit,
      createdAt: new Date().toISOString(),
      outcome: { kind: "pending", attemptId: submissionAttemptId },
    });
    console.log(
      `  journal ${journalPath}, ledger end ${ledgerEndBeforeSubmit}`
    );
  } else submissionAttemptId = journal.recordPending(retriedEntry);
  let submitted: Awaited<ReturnType<typeof submit>>;
  let lastLedgerClientFailure: unknown;
  try {
    submitted = await submit(clients, transaction, (err) => {
      lastLedgerClientFailure = err;
    });
  } catch (err) {
    const retry = `Run the same send with --transfer-nonce ${input.transferNonce}: it reads the journal entry ${journalPath}, checks the completions of the command, and spends the same input holdings, which a committed first submission archived.`;
    const message = submitFailureCause(err, lastLedgerClientFailure);
    const failure = classifyCantonSubmitFailure(err, commandId);
    switch (failure.kind) {
      case "not-sent":
        throw new Error(
          `Canton command ${commandId} was not submitted (${message}). ${retry}`
        );
      case "accepted-earlier": {
        const earlier = await describeAcceptedEarlier(
          clients,
          ntt,
          commandId,
          userId,
          journal,
          failure.completionOffset
        );
        throw new Error(
          `Canton command ${commandId} was already accepted by the participant (${earlier}). Do not send it again.`
        );
      }
      case "rejected":
        // Terminal only for the entry's sole submission: after a retry, an earlier submission can still commit.
        if (!journaled)
          recordRejectedInJournal(
            journal,
            commandId,
            submissionAttemptId,
            (err as CantonLedgerError).code!
          );
        throw new Error(
          `Canton submit of command ${commandId} was rejected (${message}). ${retry}`
        );
      case "result-unknown":
        throw new Error(
          `Canton submit of command ${commandId}: result unknown (${message}). ${retry}`
        );
    }
  }
  const { updateId, committed } = submitted;
  try {
    journal.recordCommitted(commandId, updateId);
  } catch (err) {
    console.log(
      `  command ${commandId} committed (update ${updateId}); the journal entry ${journalPath} did not record it (${(err as Error).message})`
    );
  }
  try {
    if (!committed) throw new Error("the participant returned no transaction");
    const messageId = ntt.messageIdFromTransaction(committed);
    return { commandId, updateId, sequence: messageId.sequence.toString() };
  } catch (err) {
    console.log(
      `  command ${commandId} committed (update ${updateId}); the sequence is not readable (${(err as Error).message})`
    );
    return { commandId, updateId };
  }
}

export interface CantonRedeemInput {
  registry: PrivateRegistry;
  deployment: Deployment;
  parsedVaa: ParsedTransferVaa;
  recipient: CantonPartyId;
  /** The recipient's DepositPreapproval (burn/mint) or TransferPreapproval (lock/unlock) */
  recipientPreapprovalContractId?: CantonContractId;
}

export interface CantonRedeemResult {
  commandId: string;
  updateId: string;
  eventCount?: number;
}

/** The SDK attestation of a parsed VAA; its encoding must be the VAA's own bytes */
export function attestationOf(parsedVaa: ParsedTransferVaa): Ntt.Attestation {
  const attestation = deserialize(
    "Ntt:WormholeTransfer",
    parsedVaa.bytes
  ) as Ntt.Attestation;
  if (
    encoding.hex.encode(serialize(attestation)) !==
    encoding.hex.encode(parsedVaa.bytes)
  )
    throw new Error(
      "the VAA does not re-encode to its own bytes; nothing has been submitted"
    );
  return attestation;
}

/**
 * Release (locking) or Mint (burning) as the clients' party, for the recipient party. The command
 * id derives from the VAA digest. After a stale contract the signer rebuilds the command from a
 * new flow under the same command id, three attempts in all. Returns undefined for a dry run.
 */
export async function cantonRedeem(
  clients: CantonClients,
  input: CantonRedeemInput,
  options: { dryRun: boolean }
): Promise<CantonRedeemResult | undefined> {
  const ntt = cantonNttFor(input.registry, input.deployment, clients);
  const transaction = await onlyTransaction(
    ntt.redeem(
      [attestationOf(input.parsedVaa)],
      new CantonAddress(clients.partyId),
      {
        recipient: input.recipient,
        ...(input.recipientPreapprovalContractId !== undefined
          ? {
              recipientPreapprovalContractId:
                input.recipientPreapprovalContractId,
            }
          : {}),
      }
    )
  );
  if (options.dryRun) {
    console.log(dryRunLine(transaction));
    return undefined;
  }
  const { updateId, committed } = await submit(clients, transaction);
  return {
    commandId: transaction.transaction.commandId,
    updateId,
    ...(committed ? { eventCount: committed.events.length } : {}),
  };
}
