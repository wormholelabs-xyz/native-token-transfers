// The local journal of Canton sends: strict parsing, one entry per command id, bounded size.
import { afterEach, describe, expect, test } from "bun:test";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import * as path from "node:path";

import {
  CantonSendJournal,
  defaultCantonSendJournalDirectory,
  parseCantonSendCommandId,
  parseCantonSendJournalEntry,
  type CantonSendJournalEntry,
} from "../canton-send-journal.js";
import { parseCantonPartyId, parseTransferNonceU32 } from "../types.js";

const PARTY = parseCantonPartyId(`alice::1220${"85".repeat(32)}`);
const HOLDING_CID = `00${"ab".repeat(33)}`;

function commandIdOf(index: number) {
  return parseCantonSendCommandId(
    `ntt-private-send-${index.toString(16).padStart(64, "0")}`
  );
}

function entryOf(
  index: number,
  edit: Partial<CantonSendJournalEntry> = {}
): CantonSendJournalEntry {
  return {
    version: 1,
    commandId: commandIdOf(index),
    transferNonce: parseTransferNonceU32(index),
    userId: "ntt-cli-user",
    partyId: PARTY,
    participantUrl: "https://participant.example.test/",
    inputHoldingCids: [HOLDING_CID],
    ledgerEndBeforeSubmit: 100,
    createdAt: new Date(Date.UTC(2026, 11, 8, 0, 0, index)).toISOString(),
    committedUpdateId: null,
    ...edit,
  };
}

const directories: string[] = [];
function journalOf(entriesMax?: number) {
  const directory = mkdtempSync(path.join(tmpdir(), "canton-send-journal-"));
  directories.push(directory);
  return new CantonSendJournal(directory, entriesMax);
}
afterEach(() => {
  for (const directory of directories.splice(0))
    rmSync(directory, { recursive: true, force: true });
});

describe("parseCantonSendJournalEntry", () => {
  test("a valid entry round-trips", () => {
    const entry = entryOf(1);
    expect(
      parseCantonSendJournalEntry(JSON.parse(JSON.stringify(entry)))
    ).toEqual(entry);
  });

  test.each([
    ["version 2", { version: 2 }, /version must be 1/],
    [
      "a redeem command id",
      { commandId: `ntt-private-redeem-${"00".repeat(32)}` },
      /not a Canton send command id/,
    ],
    ["a nonce above u32", { transferNonce: 4294967296 }, /transfer nonce/],
    ["an empty user id", { userId: "" }, /user id/],
    ["a user id with a comma", { userId: "a,b" }, /user id/],
    ["a party id without a namespace", { partyId: "alice" }, /party/i],
    [
      "a participant URL that is not https or http",
      { participantUrl: "ftp://x/" },
      /participant URL/,
    ],
    [
      "no input holding",
      { inputHoldingCids: [] },
      /1 to 16 input holdings, got 0/,
    ],
    [
      "17 input holdings",
      { inputHoldingCids: Array(17).fill(HOLDING_CID) },
      /1 to 16 input holdings, got 17/,
    ],
    [
      "an invalid holding contract id",
      { inputHoldingCids: ["zz"] },
      /contract id/,
    ],
    ["a negative ledger end", { ledgerEndBeforeSubmit: -1 }, /ledger end/],
    ["a fractional ledger end", { ledgerEndBeforeSubmit: 1.5 }, /ledger end/],
    ["a createdAt that is not ISO", { createdAt: "yesterday" }, /createdAt/],
    [
      "an empty committed update id",
      { committedUpdateId: "" },
      /committed update id/,
    ],
    ["an unknown field", { extra: true }, /unknown field extra/],
  ] as const)("refuses %s", (_caseName, edit, expected) => {
    const json = { ...JSON.parse(JSON.stringify(entryOf(1))), ...edit };
    expect(() => parseCantonSendJournalEntry(json)).toThrow(expected);
  });
});

describe("CantonSendJournal", () => {
  test("the default directory is under the CLI's ~/.ntt-cli", () => {
    expect(defaultCantonSendJournalDirectory("/home/user")).toBe(
      "/home/user/.ntt-cli/canton-send-journal"
    );
  });

  test("create, read, record committed", () => {
    const journal = journalOf();
    const entry = entryOf(1);
    expect(journal.readEntry(entry.commandId)).toBeUndefined();
    expect(journal.createEntry(entry)).toBe(journal.entryPath(entry.commandId));
    expect(journal.readEntry(entry.commandId)).toEqual(entry);
    journal.recordCommitted(entry.commandId, "update-1");
    expect(journal.readEntry(entry.commandId)).toEqual({
      ...entry,
      committedUpdateId: "update-1",
    });
  });

  test("an existing entry is never replaced", () => {
    const journal = journalOf();
    journal.createEntry(entryOf(1));
    expect(() =>
      journal.createEntry(entryOf(1, { ledgerEndBeforeSubmit: 5 }))
    ).toThrow(/already has a journal entry/);
    expect(journal.readEntry(commandIdOf(1))!.ledgerEndBeforeSubmit).toBe(100);
  });

  test("an entry file above the size bound is refused", () => {
    const journal = journalOf();
    journal.createEntry(entryOf(1));
    writeFileSync(journal.entryPath(commandIdOf(1)), " ".repeat(16_385));
    expect(() => journal.readEntry(commandIdOf(1))).toThrow(
      /larger than 16384 bytes/
    );
  });

  test("an entry file of another command id is refused", () => {
    const journal = journalOf();
    journal.createEntry(entryOf(1));
    writeFileSync(
      journal.entryPath(commandIdOf(2)),
      JSON.stringify(entryOf(1))
    );
    expect(() => journal.readEntry(commandIdOf(2))).toThrow(
      /holds command ntt-private-send-0+1/
    );
  });

  test("full: the oldest committed entries make room", () => {
    const journal = journalOf(3);
    journal.createEntry(entryOf(1));
    journal.createEntry(entryOf(2));
    journal.createEntry(entryOf(3));
    journal.recordCommitted(commandIdOf(3), "update-3");
    journal.recordCommitted(commandIdOf(2), "update-2");
    journal.createEntry(entryOf(4));
    expect(journal.readEntry(commandIdOf(2))).toBeUndefined();
    expect(journal.readEntry(commandIdOf(3))).toBeDefined();
    expect(journal.readEntry(commandIdOf(1))).toBeDefined();
    expect(journal.readEntry(commandIdOf(4))).toBeDefined();
  });

  test("full of uncommitted entries: a new entry is refused, nothing is removed", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    journal.createEntry(entryOf(2));
    expect(() => journal.createEntry(entryOf(3))).toThrow(
      /2 uncommitted entries/
    );
    expect(readdirSync(journal.directory).sort()).toEqual(
      [commandIdOf(1), commandIdOf(2)].map((id) => `${id}.json`).sort()
    );
  });
});
