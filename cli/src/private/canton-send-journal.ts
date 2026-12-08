// Local journal of Canton sends: one JSON file per command id, written before the submit. A retry reads
// its entry to pin the first submission's input holdings and to start the completions check.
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
const ENTRY_FILE_PATTERN = /^ntt-private-send-[0-9a-f]{64}\.json$/;
/** "<entry file>.<writer process id>.tmp" */
const TEMPORARY_FILE_PATTERN =
  /^ntt-private-send-[0-9a-f]{64}\.json\.([1-9][0-9]{0,9})\.tmp$/;
/** "<entry file>.lock", holding the process id of the writer of an outcome */
const LOCK_FILE_PATTERN = /^ntt-private-send-[0-9a-f]{64}\.json\.lock$/;
/** "<lock file>.stale.<stealer process id>", a lock being stolen */
const STALE_LOCK_FILE_PATTERN =
  /^ntt-private-send-[0-9a-f]{64}\.json\.lock\.stale\.([1-9][0-9]{0,9})$/;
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

/** Stub until the namespace marker lands: the old lock text */
export function entryLockFileText(
  processId: number,
  _namespaceMarker?: string
): string {
  return String(processId);
}

/** Test seams of the entry lock and the eviction */
export interface CantonSendJournalLockHooks {
  /** Runs after a stealer read an exited holder's process id, before it renames the lock */
  afterExitedHolderObserved?: () => void;
  /** Runs after the eviction read the committed and rejected entries, before it locks each */
  afterTerminalEntriesListed?: () => void;
}

export class CantonSendJournal {
  constructor(
    readonly directory: string,
    readonly entriesMax: number = CANTON_SEND_JOURNAL_ENTRIES_MAX,
    private readonly lockHooks: CantonSendJournalLockHooks = {}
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

  /** Before a retry submits: a new pending attempt; returns its id */
  recordPending(commandId: CantonSendCommandId): string {
    const attemptId = newSendAttemptId();
    this.runUnderEntryLock(commandId, () => {
      const entry = this.requireEntryNotCommitted(commandId);
      this.replaceEntry({ ...entry, outcome: { kind: "pending", attemptId } });
    });
    return attemptId;
  }

  /**
   * Runs `criticalSection` while this process holds "<entry file>.lock" (created exclusively, holding
   * the process id). Waits at most ENTRY_LOCK_ATTEMPTS_MAX x ENTRY_LOCK_WAIT_MS for a running
   * holder. The lock of an exited holder is stolen by a rename to "<lock>.stale.<own process id>":
   * of concurrent stealers one rename succeeds. A stealer whose renamed file names another process
   * took a fresh lock and links it back.
   */
  runUnderEntryLock(
    commandId: CantonSendCommandId,
    criticalSection: () => void
  ): void {
    const lockPath = `${this.entryPath(commandId)}.lock`;
    let holderProcessId = 0;
    for (let attempt = 1; attempt <= ENTRY_LOCK_ATTEMPTS_MAX; attempt++) {
      let descriptor: number;
      try {
        descriptor = fs.openSync(lockPath, "wx", 0o600);
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
        holderProcessId = this.lockHolderProcessId(lockPath);
        // 0: the holder has not written its process id yet.
        if (holderProcessId === 0 || isProcessRunning(holderProcessId))
          pauseMs(ENTRY_LOCK_WAIT_MS);
        else this.stealExitedHolderLock(lockPath, holderProcessId);
        continue;
      }
      try {
        fs.writeSync(descriptor, String(process.pid));
      } finally {
        fs.closeSync(descriptor);
      }
      try {
        criticalSection();
      } finally {
        fs.rmSync(lockPath, { force: true });
      }
      return;
    }
    throw new Error(
      holderProcessId > 0
        ? `journal entry ${this.entryPath(commandId)} is locked by running process ${holderProcessId}`
        : `journal entry ${this.entryPath(commandId)} is locked; ${lockPath} holds no process id. Remove it when no ntt send runs`
    );
  }

  /** Removes the lock of `exitedHolderProcessId`; a fresh lock taken in between goes back in place */
  private stealExitedHolderLock(
    lockPath: string,
    exitedHolderProcessId: number
  ): void {
    this.lockHooks.afterExitedHolderObserved?.();
    const stalePath = `${lockPath}.stale.${process.pid}`;
    try {
      fs.renameSync(lockPath, stalePath);
    } catch (err) {
      // Another stealer renamed it first, or the holder released it.
      if (isMissingFileError(err)) return;
      throw err;
    }
    const renamedHolderProcessId = this.lockHolderProcessId(stalePath);
    if (renamedHolderProcessId !== exitedHolderProcessId) {
      try {
        fs.linkSync(stalePath, lockPath);
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code === "EEXIST")
          throw new Error(
            `the lock ${lockPath} of process ${renamedHolderProcessId} was taken while it was out of place (${stalePath}); stop every ntt send, then remove both files`
          );
        throw err;
      }
    }
    fs.rmSync(stalePath, { force: true });
  }

  /** The process id in a lock file; 0 when it vanished or holds no process id */
  private lockHolderProcessId(lockPath: string): number {
    let text: string;
    try {
      text = fs.readFileSync(lockPath, "utf8");
    } catch (err) {
      if (isMissingFileError(err)) return 0;
      throw err;
    }
    return /^[1-9][0-9]{0,9}$/.test(text) ? Number(text) : 0;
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
  private syncDirectory(): void {
    const descriptor = fs.openSync(this.directory, "r");
    try {
      fs.fsyncSync(descriptor);
    } finally {
      fs.closeSync(descriptor);
    }
  }

  private checkEntryReadsBack(entry: CantonSendJournalEntry): void {
    const readBack = this.readEntry(entry.commandId);
    if (JSON.stringify(readBack) !== JSON.stringify(entry))
      throw new Error(
        `journal entry ${this.entryPath(entry.commandId)} did not read back as written`
      );
  }

  /**
   * Below entriesMax files: removes temporary files of exited writers, then entries that vanished,
   * then the oldest committed or rejected entries. Refuses when only pending entries and the
   * temporary files of running writers remain.
   */
  private makeRoomForOneEntry(): void {
    const names = fs.readdirSync(this.directory);
    let liveTemporaryFiles = 0;
    for (const name of names) {
      const filePath = path.join(this.directory, name);
      const writerProcessId = LOCK_FILE_PATTERN.test(name)
        ? this.lockHolderProcessId(filePath)
        : Number(
            TEMPORARY_FILE_PATTERN.exec(name)?.[1] ??
              STALE_LOCK_FILE_PATTERN.exec(name)?.[1] ??
              Number.NaN
          );
      if (Number.isNaN(writerProcessId)) continue;
      if (writerProcessId === 0 || isProcessRunning(writerProcessId))
        liveTemporaryFiles++;
      else fs.rmSync(filePath, { force: true });
    }
    const commandIds = names
      .filter((name) => ENTRY_FILE_PATTERN.test(name))
      .map((name) => parseCantonSendCommandId(name.slice(0, -".json".length)));
    let fileCount = commandIds.length + liveTemporaryFiles;
    if (fileCount < this.entriesMax) return;
    const pending: CantonSendJournalEntry[] = [];
    const terminal: CantonSendJournalEntry[] = [];
    for (const commandId of commandIds) {
      const entry = this.readEntry(commandId);
      if (entry === undefined) {
        fs.rmSync(this.entryPath(commandId), { force: true });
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
    this.lockHooks.afterTerminalEntriesListed?.();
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
