// Local journal of Canton sends: one JSON file per command id, written before the submit. A retry reads
// its entry to pin the first submission's input holdings and to start the completions check.
// Do not share the journal directory across process-id namespaces (for example a devcontainer that
// mounts ~/.ntt-cli) or across machines: a live writer there reads as exited (ESRCH). Locks carry a
// namespace marker and are never stolen across markers; temporary files of the other namespace can
// be removed, which fails that writer's create before its submit.
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import {
  INPUT_HOLDINGS_MAX,
  parseCantonContractId,
} from "@wormhole-foundation/sdk-canton";

import {
  parseCantonPartyId,
  parseTransferNonceU32,
  type CantonPartyId,
  type TransferNonceU32,
} from "./types.js";

/**
 * Entries and temporary files kept at most. A full journal removes the oldest committed or rejected
 * entries; with too few of them it refuses a new entry.
 */
export const CANTON_SEND_JOURNAL_ENTRIES_MAX = 1024;
const JOURNAL_ENTRY_MAX_BYTES = 16_384;
const JOURNAL_ENTRY_VERSION = 1;
const SEND_COMMAND_ID_PATTERN = /^ntt-private-send-[0-9a-f]{64}$/;
/** Present once the parents of the journal directory are synced */
const PARENT_DIRECTORIES_SYNCED_MARKER = ".parent-directories-synced";
const ENTRY_FILE_PATTERN = /^ntt-private-send-[0-9a-f]{64}\.json$/;
/** "<entry file>.<writer process id>.tmp" */
const TEMPORARY_FILE_PATTERN =
  /^ntt-private-send-[0-9a-f]{64}\.json\.([1-9][0-9]{0,9})\.tmp$/;
/** "<entry file>.lock": "<process id>\n<namespace marker>" of the writer of an outcome */
const LOCK_FILE_PATTERN = /^ntt-private-send-[0-9a-f]{64}\.json\.lock$/;
/** "<lock file>.steal": the directory one stealer holds, with an "owner" file like a lock */
const STEAL_GUARD_PATTERN =
  /^ntt-private-send-[0-9a-f]{64}\.json\.lock\.steal$/;
const STEAL_GUARD_OWNER_FILE = "owner";
const LOCK_TEXT_PATTERN = /^([1-9][0-9]{0,9})\n([\x21-\x7e]{1,512})$/;
const LOCK_TEXT_MAX_BYTES = 1024;
const ENTRY_LOCK_ATTEMPTS_MAX = 20;
const ENTRY_LOCK_WAIT_MS = 25;
const LEDGER_ERROR_CODE_PATTERN = /^[A-Z][A-Z0-9_]{0,127}$/;
const ATTEMPT_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** Ledger API UserIdString: at most 128 characters; no comma or parenthesis (a changeId separates on them) */
const USER_ID_PATTERN = /^[a-zA-Z0-9@^$.!`\-#+'~_|:]{1,128}$/;
const UPDATE_ID_PATTERN = /^[a-zA-Z0-9:._\-#/ ]{1,255}$/;
const ENTRY_FIELDS = [
  "version",
  "commandId",
  "transferNonce",
  "userId",
  "partyId",
  "participantUrl",
  "inputHoldingCids",
  "ledgerEndBeforeSubmit",
  "createdAt",
  "outcome",
] as const;

declare const cantonSendCommandIdBrand: unique symbol;
/** "ntt-private-send-" and 64 lowercase hex characters (transferCommandId) */
export type CantonSendCommandId = string & {
  readonly [cantonSendCommandIdBrand]: true;
};

export function parseCantonSendCommandId(text: string): CantonSendCommandId {
  if (!SEND_COMMAND_ID_PATTERN.test(text))
    throw new Error(`"${text.slice(0, 80)}" is not a Canton send command id`);
  return text as CantonSendCommandId;
}

export interface CantonSendJournalEntry {
  version: 1;
  commandId: CantonSendCommandId;
  transferNonce: TransferNonceU32;
  /** Ledger API user id of the submission; the participant deduplicates per user, command id and actAs */
  userId: string;
  partyId: CantonPartyId;
  /** JSON Ledger API base URL of the participant that received the submission */
  participantUrl: string;
  inputHoldingCids: readonly string[];
  /** Participant ledger end read before the submit; completions of the command are after it */
  ledgerEndBeforeSubmit: number;
  createdAt: string;
  outcome: CantonSendOutcome;
}

/**
 * pending: a submission can still commit; attemptId names the run that submits it. committed: the
 * ledger committed the command. rejected: the participant definitely refused the only submission;
 * the command never committed.
 */
export type CantonSendOutcome =
  | { kind: "pending"; attemptId: string }
  | { kind: "committed"; updateId: string }
  | { kind: "rejected"; ledgerErrorCode: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseUserId(value: unknown): string {
  if (typeof value !== "string" || !USER_ID_PATTERN.test(value))
    throw new Error(
      `journal entry user id ${JSON.stringify(value)} is invalid`
    );
  return value;
}

function parseParticipantUrl(value: unknown): string {
  if (typeof value !== "string")
    throw new Error("journal entry participant URL is not a string");
  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:")
    throw new Error(
      `journal entry participant URL ${value} is not https: or http:`
    );
  if (url.href !== value)
    throw new Error(`journal entry participant URL ${value} is not normalized`);
  return value;
}

function parseInputHoldingCids(value: unknown): readonly string[] {
  if (!Array.isArray(value))
    throw new Error("journal entry input holdings are not a list");
  if (value.length < 1 || value.length > INPUT_HOLDINGS_MAX)
    throw new Error(
      `journal entry must hold 1 to ${INPUT_HOLDINGS_MAX} input holdings, got ${value.length}`
    );
  return value.map((holdingCid) => parseCantonContractId(String(holdingCid)));
}

function parseLedgerEnd(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0)
    throw new Error(
      `journal entry ledger end ${JSON.stringify(value)} is not a non-negative integer`
    );
  return value;
}

function parseCreatedAt(value: unknown): string {
  if (
    typeof value !== "string" ||
    Number.isNaN(Date.parse(value)) ||
    new Date(value).toISOString() !== value
  )
    throw new Error(
      `journal entry createdAt ${JSON.stringify(value)} is not an ISO time`
    );
  return value;
}

function parseOutcome(value: unknown): CantonSendOutcome {
  if (!isRecord(value))
    throw new Error("journal entry outcome is not an object");
  const fields = Object.keys(value).sort().join(",");
  switch (value["kind"]) {
    case "pending": {
      const attemptId = value["attemptId"];
      if (fields !== "attemptId,kind")
        throw new Error(`journal entry outcome pending has fields ${fields}`);
      if (typeof attemptId !== "string" || !ATTEMPT_ID_PATTERN.test(attemptId))
        throw new Error(
          `journal entry attempt id ${JSON.stringify(attemptId)} is not a UUID`
        );
      return { kind: "pending", attemptId };
    }
    case "committed": {
      const updateId = value["updateId"];
      if (fields !== "kind,updateId")
        throw new Error(`journal entry outcome committed has fields ${fields}`);
      if (typeof updateId !== "string" || !UPDATE_ID_PATTERN.test(updateId))
        throw new Error(
          `journal entry committed update id ${JSON.stringify(updateId)} is invalid`
        );
      return { kind: "committed", updateId };
    }
    case "rejected": {
      const ledgerErrorCode = value["ledgerErrorCode"];
      if (fields !== "kind,ledgerErrorCode")
        throw new Error(`journal entry outcome rejected has fields ${fields}`);
      if (
        typeof ledgerErrorCode !== "string" ||
        !LEDGER_ERROR_CODE_PATTERN.test(ledgerErrorCode)
      )
        throw new Error(
          `journal entry ledger error code ${JSON.stringify(ledgerErrorCode)} is invalid`
        );
      return { kind: "rejected", ledgerErrorCode };
    }
    default:
      throw new Error(
        `journal entry outcome ${JSON.stringify(value["kind"])} is not pending, committed or rejected`
      );
  }
}

export function parseCantonSendJournalEntry(
  json: unknown
): CantonSendJournalEntry {
  if (!isRecord(json)) throw new Error("journal entry is not an object");
  for (const field of Object.keys(json))
    if (!(ENTRY_FIELDS as readonly string[]).includes(field))
      throw new Error(`journal entry has an unknown field ${field}`);
  if (json["version"] !== JOURNAL_ENTRY_VERSION)
    throw new Error(`journal entry version must be ${JOURNAL_ENTRY_VERSION}`);
  return {
    version: JOURNAL_ENTRY_VERSION,
    commandId: parseCantonSendCommandId(String(json["commandId"])),
    transferNonce: parseTransferNonceU32(json["transferNonce"]),
    userId: parseUserId(json["userId"]),
    partyId: parseCantonPartyId(String(json["partyId"])),
    participantUrl: parseParticipantUrl(json["participantUrl"]),
    inputHoldingCids: parseInputHoldingCids(json["inputHoldingCids"]),
    ledgerEndBeforeSubmit: parseLedgerEnd(json["ledgerEndBeforeSubmit"]),
    createdAt: parseCreatedAt(json["createdAt"]),
    outcome: parseOutcome(json["outcome"]),
  };
}

export function defaultCantonSendJournalDirectory(
  homeDirectory: string
): string {
  return path.join(homeDirectory, ".ntt-cli", "canton-send-journal");
}

function isMissingFileError(err: unknown): boolean {
  return (err as NodeJS.ErrnoException).code === "ENOENT";
}

/** A new id of one run's submission, for a pending outcome */
export function newSendAttemptId(): string {
  return randomUUID();
}

function pauseMs(durationMs: number): void {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, durationMs);
}

/**
 * True unless the process is known to have exited. A process id that the system reused counts as a
 * running writer, so its file is kept: conservative.
 */
function isProcessRunning(processId: number): boolean {
  try {
    process.kill(processId, 0);
    return true;
  } catch (err) {
    return (err as NodeJS.ErrnoException).code !== "ESRCH";
  }
}

const PID_NAMESPACE_LINK_PATTERN = /^pid:\[[0-9]{1,20}\]$/;
const BOOT_ID_PATTERN =
  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
const SYSCTL_TIMEOUT_MS = 2_000;
const INCOMPLETE_MARKER_PART = "|incomplete|";

/**
 * The namespace in which a process id can be checked. Linux: the pid namespace link and the boot
 * id. macOS: the boot session id. No hostname: it can change with the network. When a part is
 * unreadable the marker is unique to the process (processUniqueId), so no other process steals its
 * locks; a crashed run's lock then needs manual removal.
 */
export function processNamespaceMarkerOf(sources: {
  platform: NodeJS.Platform;
  pidNamespaceLink?: string;
  bootId?: string;
  bootSessionId?: string;
  processUniqueId: string;
}): string {
  const { platform } = sources;
  if (
    platform === "linux" &&
    sources.pidNamespaceLink !== undefined &&
    PID_NAMESPACE_LINK_PATTERN.test(sources.pidNamespaceLink) &&
    sources.bootId !== undefined &&
    BOOT_ID_PATTERN.test(sources.bootId)
  )
    return `linux|${sources.pidNamespaceLink}|${sources.bootId}`;
  if (
    platform === "darwin" &&
    sources.bootSessionId !== undefined &&
    BOOT_ID_PATTERN.test(sources.bootSessionId)
  )
    return `darwin|${sources.bootSessionId}`;
  return `${platform}${INCOMPLETE_MARKER_PART}${sources.processUniqueId}`;
}

function readOptionalText(read: () => string): string | undefined {
  try {
    return read().trim();
  } catch {
    return undefined;
  }
}

const MACOS_SYSCTL_PATH = "/usr/sbin/sysctl";

function computeOwnProcessNamespaceMarker(): string {
  return processNamespaceMarkerOf({
    platform: process.platform,
    ...(process.platform === "linux"
      ? {
          pidNamespaceLink: readOptionalText(() =>
            fs.readlinkSync("/proc/self/ns/pid")
          ),
          bootId: readOptionalText(() =>
            fs.readFileSync("/proc/sys/kernel/random/boot_id", "utf8")
          ),
        }
      : {}),
    ...(process.platform === "darwin"
      ? {
          bootSessionId: readOptionalText(() =>
            execFileSync(MACOS_SYSCTL_PATH, ["-n", "kern.bootsessionuuid"], {
              encoding: "utf8",
              timeout: SYSCTL_TIMEOUT_MS,
              stdio: ["ignore", "pipe", "ignore"],
            })
          ),
        }
      : {}),
    processUniqueId: randomUUID(),
  });
}

let ownProcessNamespaceMarkerCache: string | undefined;
let ownProcessNamespaceMarkerComputationCount = 0;

/** This process's marker, computed on first use and cached; a command without a lock skips sysctl */
function ownProcessNamespaceMarker(): string {
  if (ownProcessNamespaceMarkerCache === undefined) {
    ownProcessNamespaceMarkerComputationCount++;
    ownProcessNamespaceMarkerCache = computeOwnProcessNamespaceMarker();
  }
  return ownProcessNamespaceMarkerCache;
}

/** False when a part of this process's marker was unreadable: no other process shares it */
export function ownProcessNamespaceMarkerIsComplete(): boolean {
  return !ownProcessNamespaceMarker().includes(INCOMPLETE_MARKER_PART);
}

/** How many times this process computed its marker: 0 before the first lock, then 1 */
export function ownProcessNamespaceMarkerComputations(): number {
  return ownProcessNamespaceMarkerComputationCount;
}

/** The text of a lock or steal guard owner file */
export function entryLockFileText(
  processId: number,
  namespaceMarker: string = ownProcessNamespaceMarker()
): string {
  return `${processId}\n${namespaceMarker}`;
}

interface LockHolder {
  processId: number;
  namespaceMarker: string;
}

/** The holder named by a lock file; undefined when it vanished or is not complete yet */
function readLockHolder(lockPath: string): LockHolder | undefined {
  let text: string;
  try {
    if (fs.statSync(lockPath).size > LOCK_TEXT_MAX_BYTES) return undefined;
    text = fs.readFileSync(lockPath, "utf8");
  } catch (err) {
    if (isMissingFileError(err)) return undefined;
    throw err;
  }
  const match = LOCK_TEXT_PATTERN.exec(text);
  if (match === null) return undefined;
  return { processId: Number(match[1]), namespaceMarker: match[2]! };
}

function isOwnNamespace(holder: LockHolder): boolean {
  return holder.namespaceMarker === ownProcessNamespaceMarker();
}

/** Test seams of the entry lock, the eviction and the directory sync */
export interface CantonSendJournalTestHooks {
  /** Runs after a stealer read an exited holder, before it takes the steal guard */
  afterExitedHolderObserved?: () => void;
  /** Runs while the stealer holds the steal guard, before it reads the lock again */
  insideStealGuard?: () => void;
  /** Runs while this process holds the entry lock, before the outcome write */
  insideEntryLock?: () => void;
  /** Replaces the process liveness check (default: signal 0) */
  processIsRunning?: (processId: number) => boolean;
  /** Runs after the eviction read the committed and rejected entries, before it locks each */
  afterTerminalEntriesListed?: () => void;
  /** Runs after the capacity scan listed the entry file names, before it reads each */
  afterEntryNamesListed?: () => void;
  /** Runs after the capacity scan found a listed entry missing */
  afterVanishedEntryObserved?: (commandId: CantonSendCommandId) => void;
  /** Runs after each directory fsync */
  afterDirectorySynced?: (directory: string) => void;
  /** Replaces the stop check of the parent directory walk (default: owned, parent writable) */
  couldThisUserHaveCreatedDirectory?: (directory: string) => boolean;
}

const RETRY_BOUND_ENTRY_FIELDS = [
  "version",
  "commandId",
  "transferNonce",
  "userId",
  "partyId",
  "participantUrl",
  "inputHoldingCids",
  "ledgerEndBeforeSubmit",
  "createdAt",
] as const satisfies readonly Exclude<
  keyof CantonSendJournalEntry,
  "outcome"
>[];
type CantonSendJournalEntryFieldNotRetryBound = Exclude<
  keyof CantonSendJournalEntry,
  "outcome" | (typeof RETRY_BOUND_ENTRY_FIELDS)[number]
>;
const RETRY_BOUND_ENTRY_FIELDS_COVER_THE_ENTRY: [
  CantonSendJournalEntryFieldNotRetryBound,
] extends [never]
  ? true
  : never = true;

/** The current entry is the one a retry read: every field but the outcome is equal */
function checkEntryIsTheRetriedEntry(
  currentEntry: CantonSendJournalEntry,
  retriedEntry: CantonSendJournalEntry,
  entryPath: string
): void {
  for (const fieldName of RETRY_BOUND_ENTRY_FIELDS) {
    if (
      JSON.stringify(currentEntry[fieldName]) !==
      JSON.stringify(retriedEntry[fieldName])
    )
      throw new Error(
        `journal entry ${entryPath} is not the entry the retry read: its ${fieldName} differs. Another send replaced it; nothing has been submitted`
      );
  }
}

export class CantonSendJournal {
  constructor(
    readonly directory: string,
    readonly entriesMax: number = CANTON_SEND_JOURNAL_ENTRIES_MAX,
    private readonly testHooks: CantonSendJournalTestHooks = {}
  ) {
    if (!Number.isSafeInteger(entriesMax) || entriesMax < 1)
      throw new Error(`journal entriesMax must be positive, got ${entriesMax}`);
  }

  entryPath(commandId: CantonSendCommandId): string {
    return path.join(
      this.directory,
      `${parseCantonSendCommandId(commandId)}.json`
    );
  }

  /** The entry of the command id; undefined when there is none */
  readEntry(
    commandId: CantonSendCommandId
  ): CantonSendJournalEntry | undefined {
    const entryPath = this.entryPath(commandId);
    let text: string;
    try {
      const size = fs.statSync(entryPath).size;
      if (size > JOURNAL_ENTRY_MAX_BYTES)
        throw new Error(
          `journal entry ${entryPath} is larger than ${JOURNAL_ENTRY_MAX_BYTES} bytes`
        );
      text = fs.readFileSync(entryPath, "utf8");
    } catch (err) {
      if (isMissingFileError(err)) return undefined;
      throw err;
    }
    if (Buffer.byteLength(text) > JOURNAL_ENTRY_MAX_BYTES)
      throw new Error(
        `journal entry ${entryPath} is larger than ${JOURNAL_ENTRY_MAX_BYTES} bytes`
      );
    const entry = parseCantonSendJournalEntry(JSON.parse(text));
    if (entry.commandId !== commandId)
      throw new Error(
        `journal entry ${entryPath} holds command ${entry.commandId}`
      );
    return entry;
  }

  /**
   * Writes a new entry and returns its path. The entry file appears by a hard link of a complete
   * temporary file, so of concurrent creates of one command id exactly one succeeds.
   */
  createEntry(entry: CantonSendJournalEntry): string {
    const checked = parseCantonSendJournalEntry(entry);
    const entryPath = this.entryPath(checked.commandId);
    fs.mkdirSync(this.directory, { recursive: true, mode: 0o700 });
    if (!fs.existsSync(this.parentDirectoriesSyncedMarkerPath()))
      this.syncParentDirectoriesAndWriteMarker();
    if (this.readEntry(checked.commandId) !== undefined)
      throw this.existingEntryError(checked.commandId);
    this.makeRoomForOneEntry();
    const temporaryPath = this.writeTemporaryFile(entryPath, checked);
    try {
      fs.linkSync(temporaryPath, entryPath);
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "EEXIST")
        throw this.existingEntryError(checked.commandId);
      throw err;
    } finally {
      fs.rmSync(temporaryPath, { force: true });
    }
    this.syncDirectory();
    this.checkEntryReadsBack(checked);
    return entryPath;
  }

  /** A commit is a ledger fact: it replaces a pending or rejected outcome of any attempt */
  recordCommitted(commandId: CantonSendCommandId, updateId: string): void {
    this.runUnderEntryLock(commandId, () => {
      const entry = this.requireEntry(commandId);
      if (entry.outcome.kind === "committed") {
        if (entry.outcome.updateId === updateId) return;
        throw new Error(
          `journal entry of command ${commandId} records update ${entry.outcome.updateId}, not ${updateId}`
        );
      }
      this.replaceEntry({ ...entry, outcome: { kind: "committed", updateId } });
    });
  }

  /**
   * For the sole submission of an entry, which makes it evictable. Writes only while the entry is
   * still pending with `attemptId`: a newer retry's pending outcome stays.
   */
  recordRejected(
    commandId: CantonSendCommandId,
    attemptId: string,
    ledgerErrorCode: string
  ): void {
    this.runUnderEntryLock(commandId, () => {
      const entry = this.requireEntryNotCommitted(commandId);
      if (
        entry.outcome.kind !== "pending" ||
        entry.outcome.attemptId !== attemptId
      )
        throw new Error(
          `journal entry of command ${commandId} is no longer attempt ${attemptId}; the rejection is not recorded`
        );
      this.replaceEntry({
        ...entry,
        outcome: { kind: "rejected", ledgerErrorCode },
      });
    });
  }

  /**
   * Before a retry submits: a new pending attempt; returns its id. Refuses when the entry is no
   * longer `retriedEntry`, the entry whose holdings the retry built its transaction from.
   */
  recordPending(retriedEntry: CantonSendJournalEntry): string {
    const attemptId = newSendAttemptId();
    this.runUnderEntryLock(retriedEntry.commandId, () => {
      const entry = this.requireEntryNotCommitted(retriedEntry.commandId);
      checkEntryIsTheRetriedEntry(
        entry,
        retriedEntry,
        this.entryPath(entry.commandId)
      );
      this.replaceEntry({ ...entry, outcome: { kind: "pending", attemptId } });
    });
    return attemptId;
  }

  private isProcessRunning(processId: number): boolean {
    return (this.testHooks.processIsRunning ?? isProcessRunning)(processId);
  }

  /** True for a holder of this namespace whose process exited */
  private isExitedHolder(holder: LockHolder): boolean {
    return isOwnNamespace(holder) && !this.isProcessRunning(holder.processId);
  }

  /**
   * Runs `criticalSection` while this process holds "<entry file>.lock" (created exclusively, holding
   * the process id and namespace marker). Waits at most ENTRY_LOCK_ATTEMPTS_MAX x ENTRY_LOCK_WAIT_MS
   * for a running holder. The lock of an exited holder of this namespace is removed under the steal
   * guard; a lock of another namespace is never removed.
   */
  private runUnderEntryLock(
    commandId: CantonSendCommandId,
    criticalSection: () => void
  ): void {
    const entryPath = this.entryPath(commandId);
    const lockPath = `${entryPath}.lock`;
    let lastWaitReason = `${lockPath} holds no process id. Remove it when no ntt send runs`;
    for (let attempt = 1; attempt <= ENTRY_LOCK_ATTEMPTS_MAX; attempt++) {
      let descriptor: number;
      try {
        descriptor = fs.openSync(lockPath, "wx", 0o600);
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
        const holder = readLockHolder(lockPath);
        if (holder === undefined) {
          lastWaitReason = `${lockPath} holds no process id. Remove it when no ntt send runs`;
          pauseMs(ENTRY_LOCK_WAIT_MS);
        } else if (!isOwnNamespace(holder)) {
          lastWaitReason = `process ${holder.processId} of another process namespace (${holder.namespaceMarker}) holds ${lockPath}. Remove it when no ntt send runs there`;
          pauseMs(ENTRY_LOCK_WAIT_MS);
        } else if (this.isProcessRunning(holder.processId)) {
          lastWaitReason = `locked by running process ${holder.processId}`;
          pauseMs(ENTRY_LOCK_WAIT_MS);
        } else {
          const guardWaitReason = this.removeExitedHolderLock(lockPath, holder);
          if (guardWaitReason !== undefined) {
            lastWaitReason = guardWaitReason;
            pauseMs(ENTRY_LOCK_WAIT_MS);
          }
        }
        continue;
      }
      try {
        fs.writeSync(descriptor, entryLockFileText(process.pid));
      } finally {
        fs.closeSync(descriptor);
      }
      try {
        this.testHooks.insideEntryLock?.();
        criticalSection();
      } finally {
        this.releaseOwnLock(lockPath);
      }
      return;
    }
    throw new Error(`journal entry ${entryPath} is locked: ${lastWaitReason}`);
  }

  /** Removes the lock only while it holds this process's own id and namespace */
  private releaseOwnLock(lockPath: string): void {
    const holder = readLockHolder(lockPath);
    if (
      holder !== undefined &&
      holder.processId === process.pid &&
      isOwnNamespace(holder)
    )
      fs.rmSync(lockPath, { force: true });
  }

  /**
   * Under "<lock>.steal" (an exclusive mkdir): reads the lock again and removes it only while it
   * still names `exitedHolder` and that process is still not running. Returns why it waits when
   * another stealer holds the guard. Throws for a guard left by an exited stealer: it needs manual
   * removal.
   */
  private removeExitedHolderLock(
    lockPath: string,
    exitedHolder: LockHolder
  ): string | undefined {
    this.testHooks.afterExitedHolderObserved?.();
    const guardPath = `${lockPath}.steal`;
    const guardOwnerPath = path.join(guardPath, STEAL_GUARD_OWNER_FILE);
    try {
      fs.mkdirSync(guardPath, { mode: 0o700 });
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
      const guardOwner = readLockHolder(guardOwnerPath);
      if (guardOwner !== undefined && this.isExitedHolder(guardOwner))
        throw new Error(
          `the steal guard ${guardPath} of exited process ${guardOwner.processId} is left over; remove it when no ntt send runs`
        );
      return `another process steals ${lockPath} under ${guardPath}; if none runs, remove the guard`;
    }
    try {
      fs.writeFileSync(guardOwnerPath, entryLockFileText(process.pid), {
        mode: 0o600,
      });
      this.testHooks.insideStealGuard?.();
      const currentHolder = readLockHolder(lockPath);
      // The pid is checked again: a new send can reuse it with the same marker.
      if (
        currentHolder !== undefined &&
        currentHolder.processId === exitedHolder.processId &&
        currentHolder.namespaceMarker === exitedHolder.namespaceMarker &&
        !this.isProcessRunning(currentHolder.processId)
      )
        fs.rmSync(lockPath, { force: true });
    } finally {
      fs.rmSync(guardOwnerPath, { force: true });
      fs.rmdirSync(guardPath);
    }
    return undefined;
  }

  private existingEntryError(commandId: CantonSendCommandId): Error {
    return new Error(
      `command ${commandId} already has a journal entry (${this.entryPath(commandId)}); nothing has been submitted`
    );
  }

  private requireEntry(commandId: CantonSendCommandId): CantonSendJournalEntry {
    const entry = this.readEntry(commandId);
    if (entry === undefined)
      throw new Error(`command ${commandId} has no journal entry`);
    return entry;
  }

  private requireEntryNotCommitted(
    commandId: CantonSendCommandId
  ): CantonSendJournalEntry {
    const entry = this.requireEntry(commandId);
    if (entry.outcome.kind === "committed")
      throw new Error(
        `journal entry of command ${commandId} is committed in update ${entry.outcome.updateId}`
      );
    return entry;
  }

  /** Renames a complete temporary file over the entry: a reader sees the old or the new entry whole */
  private replaceEntry(entry: CantonSendJournalEntry): void {
    const checked = parseCantonSendJournalEntry(entry);
    const entryPath = this.entryPath(checked.commandId);
    const temporaryPath = this.writeTemporaryFile(entryPath, checked);
    try {
      fs.renameSync(temporaryPath, entryPath);
    } catch (err) {
      fs.rmSync(temporaryPath, { force: true });
      throw err;
    }
    this.syncDirectory();
    this.checkEntryReadsBack(checked);
  }

  private writeTemporaryFile(
    entryPath: string,
    entry: CantonSendJournalEntry
  ): string {
    const text = `${JSON.stringify(entry, null, 2)}\n`;
    if (Buffer.byteLength(text) > JOURNAL_ENTRY_MAX_BYTES)
      throw new Error(
        `journal entry of ${entry.commandId} is larger than ${JOURNAL_ENTRY_MAX_BYTES} bytes`
      );
    const temporaryPath = `${entryPath}.${process.pid}.tmp`;
    const descriptor = fs.openSync(temporaryPath, "wx", 0o600);
    try {
      fs.writeSync(descriptor, text);
      fs.fsyncSync(descriptor);
    } catch (err) {
      fs.closeSync(descriptor);
      fs.rmSync(temporaryPath, { force: true });
      throw err;
    }
    fs.closeSync(descriptor);
    return temporaryPath;
  }

  /** fsync of the directory makes a link, rename or removal durable */
  private syncDirectory(directory: string = this.directory): void {
    const descriptor = fs.openSync(directory, "r");
    try {
      fs.fsyncSync(descriptor);
    } finally {
      fs.closeSync(descriptor);
    }
    this.testHooks.afterDirectorySynced?.(directory);
  }

  private parentDirectoriesSyncedMarkerPath(): string {
    return path.join(this.directory, PARENT_DIRECTORIES_SYNCED_MARKER);
  }

  /** Owned by this user, in a parent this user can write */
  private couldThisUserHaveCreatedDirectory(directory: string): boolean {
    if (this.testHooks.couldThisUserHaveCreatedDirectory !== undefined)
      return this.testHooks.couldThisUserHaveCreatedDirectory(directory);
    const userId = process.getuid?.();
    if (userId === undefined)
      throw new Error(
        "the Canton send journal needs a POSIX user id; nothing has been submitted"
      );
    if (fs.statSync(directory).uid !== userId) return false;
    try {
      fs.accessSync(path.dirname(directory), fs.constants.W_OK);
    } catch {
      return false;
    }
    return true;
  }

  /** Until the marker exists: syncs the parent of each directory this user could have created, then writes the marker */
  private syncParentDirectoriesAndWriteMarker(): void {
    let directory = path.resolve(this.directory);
    const pathDepth = directory.split(path.sep).length;
    for (let step = 0; step < pathDepth; step++) {
      const parentDirectory = path.dirname(directory);
      const parentIsFileSystemRoot =
        path.dirname(parentDirectory) === parentDirectory;
      if (parentIsFileSystemRoot) break;
      if (!this.couldThisUserHaveCreatedDirectory(directory)) break;
      this.syncDirectory(parentDirectory);
      directory = parentDirectory;
    }
    const descriptor = fs.openSync(
      this.parentDirectoriesSyncedMarkerPath(),
      "w",
      0o600
    );
    try {
      fs.fsyncSync(descriptor);
    } finally {
      fs.closeSync(descriptor);
    }
    this.syncDirectory();
  }

  private checkEntryReadsBack(entry: CantonSendJournalEntry): void {
    const readBack = this.readEntry(entry.commandId);
    if (JSON.stringify(readBack) !== JSON.stringify(entry))
      throw new Error(
        `journal entry ${this.entryPath(entry.commandId)} did not read back as written`
      );
  }

  /**
   * Below entriesMax files: removes temporary files of exited writers, then the oldest committed or
   * rejected entries; an entry that vanished during the scan does not count. Refuses when only pending entries and the
   * temporary files of running writers remain.
   */
  private makeRoomForOneEntry(): void {
    const names = fs.readdirSync(this.directory);
    let liveTemporaryFiles = 0;
    for (const name of names) {
      const filePath = path.join(this.directory, name);
      if (STEAL_GUARD_PATTERN.test(name)) {
        liveTemporaryFiles++;
        continue;
      }
      if (LOCK_FILE_PATTERN.test(name)) {
        const holder = readLockHolder(filePath);
        if (holder !== undefined && this.isExitedHolder(holder))
          this.removeExitedHolderLockIfFree(filePath, holder);
        if (fs.existsSync(filePath)) liveTemporaryFiles++;
        continue;
      }
      const writerProcessId = TEMPORARY_FILE_PATTERN.exec(name)?.[1];
      if (writerProcessId === undefined) continue;
      if (this.isProcessRunning(Number(writerProcessId))) liveTemporaryFiles++;
      else fs.rmSync(filePath, { force: true });
    }
    const commandIds = names
      .filter((name) => ENTRY_FILE_PATTERN.test(name))
      .map((name) => parseCantonSendCommandId(name.slice(0, -".json".length)));
    let fileCount = commandIds.length + liveTemporaryFiles;
    if (fileCount < this.entriesMax) return;
    this.testHooks.afterEntryNamesListed?.();
    const pending: CantonSendJournalEntry[] = [];
    const terminal: CantonSendJournalEntry[] = [];
    for (const commandId of commandIds) {
      const entry = this.readEntry(commandId);
      // Do not remove the path: another send can create a new entry there after this read.
      if (entry === undefined) {
        this.testHooks.afterVanishedEntryObserved?.(commandId);
        fileCount--;
      } else if (entry.outcome.kind === "pending") pending.push(entry);
      else terminal.push(entry);
    }
    const byCreation = (
      left: CantonSendJournalEntry,
      right: CantonSendJournalEntry
    ) => left.createdAt.localeCompare(right.createdAt);
    terminal.sort(byCreation);
    pending.sort(byCreation);
    const removeCount = Math.max(0, fileCount - this.entriesMax + 1);
    this.testHooks.afterTerminalEntriesListed?.();
    let removed = 0;
    for (const candidate of terminal) {
      if (removed === removeCount) break;
      if (this.removeEntryIfTerminal(candidate.commandId)) removed++;
    }
    if (removed < removeCount)
      throw new Error(
        `the Canton send journal ${this.directory} is full: ${pending.length} pending entries and ${liveTemporaryFiles} temporary files of running sends. Committed and rejected entries are removed automatically. Remove a pending entry only after the ledger shows a completion of its command id; until then its command can still commit. The oldest pending entry: ${pending.length > 0 ? this.entryPath(pending[0]!.commandId) : "none"}. Nothing has been submitted`
      );
    this.syncDirectory();
  }

  /** Cleanup of a lock left by an exited holder; a held steal guard leaves it in place */
  private removeExitedHolderLockIfFree(
    lockPath: string,
    exitedHolder: LockHolder
  ): void {
    try {
      this.removeExitedHolderLock(lockPath, exitedHolder);
    } catch (err) {
      console.log(`  ${(err as Error).message}`);
    }
  }

  /** Under the entry lock: removes the entry when it is still committed or rejected */
  private removeEntryIfTerminal(commandId: CantonSendCommandId): boolean {
    let removed = false;
    try {
      this.runUnderEntryLock(commandId, () => {
        const entry = this.readEntry(commandId);
        if (entry === undefined || entry.outcome.kind === "pending") return;
        fs.rmSync(this.entryPath(commandId), { force: true });
        removed = true;
      });
    } catch (err) {
      console.log(
        `  journal entry ${this.entryPath(commandId)} was not removed (${(err as Error).message})`
      );
    }
    return removed;
  }
}
