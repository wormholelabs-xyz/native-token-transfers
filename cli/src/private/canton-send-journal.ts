// Local journal of Canton sends: one JSON file per command id, written before the submit. A retry reads
// its entry to pin the first submission's input holdings and to start the completions check.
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

/** Entries kept at most; a full journal evicts the oldest committed entries, else refuses a new one */
export const CANTON_SEND_JOURNAL_ENTRIES_MAX = 1024;
const JOURNAL_ENTRY_MAX_BYTES = 16_384;
const JOURNAL_ENTRY_VERSION = 1;
const SEND_COMMAND_ID_PATTERN = /^ntt-private-send-[0-9a-f]{64}$/;
const ENTRY_FILE_PATTERN = /^ntt-private-send-[0-9a-f]{64}\.json$/;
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
  "committedUpdateId",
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
  /** Update id of the committed command, once known */
  committedUpdateId: string | null;
}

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

function parseCommittedUpdateId(value: unknown): string | null {
  if (value === null) return null;
  if (typeof value !== "string" || !UPDATE_ID_PATTERN.test(value))
    throw new Error(
      `journal entry committed update id ${JSON.stringify(value)} is invalid`
    );
  return value;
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
    committedUpdateId: parseCommittedUpdateId(json["committedUpdateId"]),
  };
}

export function defaultCantonSendJournalDirectory(
  homeDirectory: string
): string {
  return path.join(homeDirectory, ".ntt-cli", "canton-send-journal");
}

export class CantonSendJournal {
  constructor(
    readonly directory: string,
    readonly entriesMax: number = CANTON_SEND_JOURNAL_ENTRIES_MAX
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
    let size: number;
    try {
      size = fs.statSync(entryPath).size;
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "ENOENT") return undefined;
      throw err;
    }
    if (size > JOURNAL_ENTRY_MAX_BYTES)
      throw new Error(
        `journal entry ${entryPath} is larger than ${JOURNAL_ENTRY_MAX_BYTES} bytes`
      );
    const entry = parseCantonSendJournalEntry(
      JSON.parse(fs.readFileSync(entryPath, "utf8"))
    );
    if (entry.commandId !== commandId)
      throw new Error(
        `journal entry ${entryPath} holds command ${entry.commandId}`
      );
    return entry;
  }

  /** Writes a new entry and returns its path. Refuses a command id that has an entry. */
  createEntry(entry: CantonSendJournalEntry): string {
    const checked = parseCantonSendJournalEntry(entry);
    const entryPath = this.entryPath(checked.commandId);
    fs.mkdirSync(this.directory, { recursive: true, mode: 0o700 });
    if (fs.existsSync(entryPath))
      throw new Error(
        `command ${checked.commandId} already has a journal entry (${entryPath}); nothing has been submitted`
      );
    this.makeRoomForOneEntry();
    this.writeEntry(entryPath, checked, "create");
    return entryPath;
  }

  recordCommitted(commandId: CantonSendCommandId, updateId: string): void {
    const entry = this.readEntry(commandId);
    if (entry === undefined)
      throw new Error(`command ${commandId} has no journal entry`);
    if (entry.committedUpdateId === updateId) return;
    if (entry.committedUpdateId !== null)
      throw new Error(
        `journal entry of command ${commandId} records update ${entry.committedUpdateId}, not ${updateId}`
      );
    this.writeEntry(
      this.entryPath(commandId),
      parseCantonSendJournalEntry({ ...entry, committedUpdateId: updateId }),
      "replace"
    );
  }

  /** Writes a temporary file, then renames it over the entry: a reader sees the old or the new entry whole */
  private writeEntry(
    entryPath: string,
    entry: CantonSendJournalEntry,
    entryWriteMode: "create" | "replace"
  ): void {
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
    } finally {
      fs.closeSync(descriptor);
    }
    if (entryWriteMode === "create" && fs.existsSync(entryPath)) {
      fs.rmSync(temporaryPath);
      throw new Error(`command ${entry.commandId} already has a journal entry`);
    }
    fs.renameSync(temporaryPath, entryPath);
    const readBack = this.readEntry(entry.commandId);
    if (JSON.stringify(readBack) !== JSON.stringify(entry))
      throw new Error(
        `journal entry ${entryPath} did not read back as written`
      );
  }

  /** Below entriesMax entries: removes the oldest committed entries, or refuses when too few are committed */
  private makeRoomForOneEntry(): void {
    const entryFiles = fs
      .readdirSync(this.directory)
      .filter((name) => ENTRY_FILE_PATTERN.test(name));
    if (entryFiles.length < this.entriesMax) return;
    const committed = entryFiles
      .map((name) =>
        this.readEntry(parseCantonSendCommandId(name.slice(0, -".json".length)))
      )
      .filter(
        (entry): entry is CantonSendJournalEntry =>
          entry !== undefined && entry.committedUpdateId !== null
      )
      .sort((left, right) => left.createdAt.localeCompare(right.createdAt));
    const removeCount = entryFiles.length - this.entriesMax + 1;
    if (committed.length < removeCount)
      throw new Error(
        `the Canton send journal ${this.directory} is full: ${entryFiles.length - committed.length} uncommitted entries. Remove the entries of transfers that are complete; nothing has been submitted`
      );
    for (const entry of committed.slice(0, removeCount))
      fs.rmSync(this.entryPath(entry.commandId));
  }
}
