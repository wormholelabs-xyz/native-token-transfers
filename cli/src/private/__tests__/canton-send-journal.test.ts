// The local journal of Canton sends: strict parsing, one entry per command id, bounded size.
import { afterEach, describe, expect, test } from "bun:test";
import {
  chmodSync,
  closeSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import * as path from "node:path";

import {
  CantonSendJournal,
  entryLockFileText,
  ownProcessNamespaceMarkerIsComplete,
  processNamespaceMarkerOf,
  type CantonSendJournalTestHooks,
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

const FIRST_ATTEMPT_ID = "00000000-0000-4000-8000-000000000001";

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
    outcome: { kind: "pending", attemptId: FIRST_ATTEMPT_ID },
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
      "a committed outcome without an update id",
      { outcome: { kind: "committed", updateId: "" } },
      /committed update id/,
    ],
    [
      "a rejected outcome without a ledger error code",
      { outcome: { kind: "rejected", ledgerErrorCode: "x y" } },
      /ledger error code/,
    ],
    ["an unknown outcome", { outcome: { kind: "lost" } }, /outcome/],
    [
      "a pending outcome without an attempt id",
      { outcome: { kind: "pending" } },
      /pending has fields kind/,
    ],
    [
      "a pending outcome with an attempt id that is not a UUID",
      { outcome: { kind: "pending", attemptId: "1" } },
      /attempt id/,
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
      outcome: { kind: "committed", updateId: "update-1" },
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

  test("full: a definitely rejected entry is terminal and makes room", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    journal.createEntry(entryOf(2));
    journal.recordRejected(commandIdOf(2), FIRST_ATTEMPT_ID, "DAML_FAILURE");
    expect(journal.readEntry(commandIdOf(2))!.outcome).toEqual({
      kind: "rejected",
      ledgerErrorCode: "DAML_FAILURE",
    });
    journal.createEntry(entryOf(3));
    expect(journal.readEntry(commandIdOf(2))).toBeUndefined();
    expect(journal.readEntry(commandIdOf(1))).toBeDefined();
  });

  test("a retry of a rejected entry makes it pending again; a committed entry stays committed", () => {
    const journal = journalOf();
    journal.createEntry(entryOf(1));
    journal.recordRejected(commandIdOf(1), FIRST_ATTEMPT_ID, "DAML_FAILURE");
    const retryAttemptId = journal.recordPending(entryOf(1));
    expect(retryAttemptId).not.toBe(FIRST_ATTEMPT_ID);
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: retryAttemptId,
    });
    journal.recordCommitted(commandIdOf(1), "update-1");
    expect(() => journal.recordPending(entryOf(1))).toThrow(
      /committed in update update-1/
    );
    expect(() =>
      journal.recordRejected(commandIdOf(1), retryAttemptId, "X")
    ).toThrow(/committed in update update-1/);
  });

  test("full of pending entries: a new entry is refused, nothing is removed, the message names the oldest pending entry", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    journal.createEntry(entryOf(2));
    const error = (() => {
      try {
        journal.createEntry(entryOf(3));
      } catch (err) {
        return err as Error;
      }
      throw new Error("createEntry did not refuse");
    })();
    expect(error.message).toContain("2 pending entries");
    expect(error.message).toContain(
      "Committed and rejected entries are removed automatically"
    );
    expect(error.message).toContain(
      "Remove a pending entry only after the ledger shows a completion of its command id"
    );
    expect(error.message).toContain(
      `oldest pending entry: ${journal.entryPath(commandIdOf(1))}`
    );
    expect(readdirSync(journal.directory).sort()).toEqual(
      [
        ".parent-directories-synced",
        ...[commandIdOf(1), commandIdOf(2)].map((id) => `${id}.json`),
      ].sort()
    );
  });
});

describe("CantonSendJournal concurrency and leftovers", () => {
  test("concurrent creates of one command id: exactly one wins, the file is the winner's", async () => {
    const journal = journalOf();
    const modulePath = path.resolve(
      import.meta.dir,
      "../canton-send-journal.ts"
    );
    const writers = Array.from({ length: 8 }, (_, index) => {
      const entry = JSON.stringify({
        ...entryOf(1),
        ledgerEndBeforeSubmit: 1000 + index,
      });
      const script = `import { CantonSendJournal, parseCantonSendJournalEntry } from ${JSON.stringify(modulePath)};
try { new CantonSendJournal(${JSON.stringify(journal.directory)}).createEntry(parseCantonSendJournalEntry(${entry})); console.log("created ${1000 + index}"); }
catch (err) { console.log("refused " + err.message); }`;
      return Bun.spawn([process.execPath, "-e", script], { stdout: "pipe" });
    });
    const outputs = await Promise.all(
      writers.map(async (writer) => {
        await writer.exited;
        return (await new Response(writer.stdout).text()).trim();
      })
    );
    const created = outputs.filter((line) => line.startsWith("created"));
    expect(created).toHaveLength(1);
    expect(
      outputs.filter((line) => /already has a journal entry/.test(line))
    ).toHaveLength(7);
    const winner = Number(created[0]!.split(" ")[1]);
    expect(journal.readEntry(commandIdOf(1))!.ledgerEndBeforeSubmit).toBe(
      winner
    );
    expect(
      readdirSync(journal.directory).filter((name) => name.endsWith(".tmp"))
    ).toEqual([]);
  });

  test("eviction does not count an entry that vanished (ENOENT) between the listing and the read, and leaves its path", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    journal.recordCommitted(commandIdOf(1), "update-1");
    symlinkSync(
      path.join(journal.directory, "missing-target"),
      journal.entryPath(commandIdOf(2))
    );
    journal.createEntry(entryOf(3));
    // The vanished entry gives its place; the committed entry stays.
    expect(lstatSync(journal.entryPath(commandIdOf(2))).isSymbolicLink()).toBe(
      true
    );
    expect(journal.readEntry(commandIdOf(1))).toBeDefined();
    expect(journal.readEntry(commandIdOf(3))).toBeDefined();
  });

  test("leftover temporary files of dead processes are removed", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    const deadProcessId = 2 ** 22 + 1;
    const leftover = `${journal.entryPath(commandIdOf(9))}.${deadProcessId}.tmp`;
    writeFileSync(leftover, "{");
    journal.createEntry(entryOf(2));
    expect(existsSync(leftover)).toBe(false);
    expect(entryFilesOf(journal)).toEqual(
      [commandIdOf(1), commandIdOf(2)].map((id) => `${id}.json`).sort()
    );
  });

  test("a temporary file of a live process counts toward the bound and is kept", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    const live = `${journal.entryPath(commandIdOf(9))}.${process.ppid}.tmp`;
    writeFileSync(live, "{");
    expect(() => journal.createEntry(entryOf(2))).toThrow(/is full/);
    expect(existsSync(live)).toBe(true);
    expect(readFileSync(live, "utf8")).toBe("{");
  });
});

function entryFilesOf(journal: CantonSendJournal): string[] {
  return readdirSync(journal.directory)
    .filter((name) => name.endsWith(".json"))
    .sort();
}

describe("CantonSendJournal outcome compare-and-set", () => {
  test("a stale rejection of an earlier attempt does not overwrite a newer retry's pending state", () => {
    const journal = journalOf();
    journal.createEntry(entryOf(1));
    // Run A submitted attempt FIRST_ATTEMPT_ID; run B retries before A's rejection is written.
    const retryAttemptId = journal.recordPending(entryOf(1));
    expect(() =>
      journal.recordRejected(commandIdOf(1), FIRST_ATTEMPT_ID, "DAML_FAILURE")
    ).toThrow(/is no longer attempt 00000000-0000-4000-8000-000000000001/);
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: retryAttemptId,
    });
    journal.recordRejected(commandIdOf(1), retryAttemptId, "DAML_FAILURE");
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "rejected",
      ledgerErrorCode: "DAML_FAILURE",
    });
  });

  test("a commit is a ledger fact: it replaces any pending attempt", () => {
    const journal = journalOf();
    journal.createEntry(entryOf(1));
    journal.recordPending(entryOf(1));
    journal.recordCommitted(commandIdOf(1), "update-1");
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "committed",
      updateId: "update-1",
    });
  });

  test("an outcome write under the lock of a running writer is refused after a bounded wait; the lock of an exited writer is removed", () => {
    const journal = journalOf();
    journal.createEntry(entryOf(1));
    const lockPath = `${journal.entryPath(commandIdOf(1))}.lock`;
    writeFileSync(lockPath, entryLockFileText(process.ppid));
    expect(() => journal.recordPending(entryOf(1))).toThrow(
      new RegExp(`locked by running process ${process.ppid}`)
    );
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: FIRST_ATTEMPT_ID,
    });
    writeFileSync(lockPath, entryLockFileText(EXITED_PROCESS_ID));
    journal.recordPending(entryOf(1));
    expect(existsSync(lockPath)).toBe(false);
    expect(existsSync(`${lockPath}.steal`)).toBe(false);
  });
});

describe("CantonSendJournal retry binds to the entry it read", () => {
  const retriedEntry = entryOf(1);
  test.each<[string, Partial<CantonSendJournalEntry>]>([
    ["createdAt", { createdAt: "2026-12-08T01:00:00.000Z" }],
    ["ledgerEndBeforeSubmit", { ledgerEndBeforeSubmit: 200 }],
    ["inputHoldingCids", { inputHoldingCids: [`00${"cd".repeat(33)}`] }],
    ["transferNonce", { transferNonce: parseTransferNonceU32(77) }],
    ["userId", { userId: "ntt-cli-other-user" }],
    ["partyId", { partyId: parseCantonPartyId(`bob::1220${"86".repeat(32)}`) }],
    ["participantUrl", { participantUrl: "https://other.example.test/" }],
  ])(
    "an entry replaced with another %s is refused before the retry submits",
    (fieldName, replacement) => {
      const journal = journalOf();
      journal.createEntry(retriedEntry);
      journal.recordRejected(commandIdOf(1), FIRST_ATTEMPT_ID, "DAML_FAILURE");
      rmSync(journal.entryPath(commandIdOf(1)));
      journal.createEntry(entryOf(1, replacement));
      expect(() => journal.recordPending(retriedEntry)).toThrow(
        new RegExp(`is not the entry the retry read: its ${fieldName} differs`)
      );
      expect(journal.readEntry(commandIdOf(1))).toEqual(
        entryOf(1, replacement)
      );
    }
  );

  test("an entry that differs only in its outcome is the retried entry", () => {
    const journal = journalOf();
    journal.createEntry(retriedEntry);
    journal.recordRejected(commandIdOf(1), FIRST_ATTEMPT_ID, "DAML_FAILURE");
    const retryAttemptId = journal.recordPending(retriedEntry);
    expect(journal.readEntry(commandIdOf(1))).toEqual({
      ...retriedEntry,
      outcome: { kind: "pending", attemptId: retryAttemptId },
    });
  });
});

describe("CantonSendJournal capacity scan of a vanished entry", () => {
  test("a pending entry created at a vanished entry's path after the scan read it survives", () => {
    const setupJournal = journalOf(2);
    setupJournal.createEntry(entryOf(1));
    setupJournal.createEntry(entryOf(2));
    setupJournal.recordCommitted(commandIdOf(2), "update-2");
    const journal = new CantonSendJournal(setupJournal.directory, 2, {
      afterEntryNamesListed: () =>
        rmSync(setupJournal.entryPath(commandIdOf(2))),
      afterVanishedEntryObserved: (commandId) =>
        setupJournal.createEntry(entryOf(2, { commandId })),
    });
    journal.createEntry(entryOf(3));
    expect(journal.readEntry(commandIdOf(2))).toEqual(entryOf(2));
    expect(journal.readEntry(commandIdOf(3))).toEqual(entryOf(3));
  });
});

describe("CantonSendJournal directory durability", () => {
  const PARENT_DIRECTORIES_SYNCED_MARKER = ".parent-directories-synced";

  function nestedJournalOf(
    hooks: (root: string) => CantonSendJournalTestHooks
  ) {
    const root = mkdtempSync(path.join(tmpdir(), "canton-send-journal-root-"));
    directories.push(root);
    const journalDirectory = path.join(root, "a", "b", "journal");
    const syncedDirectories: string[] = [];
    const rootHooks = hooks(root);
    const journal = new CantonSendJournal(journalDirectory, undefined, {
      ...rootHooks,
      afterDirectorySynced: (directory) => {
        syncedDirectories.push(directory);
        rootHooks.afterDirectorySynced?.(directory);
      },
    });
    const markerPath = path.join(
      journalDirectory,
      PARENT_DIRECTORIES_SYNCED_MARKER
    );
    const parentSyncs = () =>
      syncedDirectories.slice(0, syncedDirectories.indexOf(journalDirectory));
    return {
      root,
      journal,
      journalDirectory,
      syncedDirectories,
      markerPath,
      parentSyncs,
    };
  }

  const createdUnderRoot = (root: string) => ({
    couldThisUserHaveCreatedDirectory: (directory: string) =>
      directory.startsWith(root),
  });

  test.each<[string, boolean]>([
    ["a new journal directory", false],
    ["a journal directory left by a run that stopped before the marker", true],
  ])(
    "%s: the parent of each directory this user could have created is synced, then the marker is written",
    (_caseName, directoryExistsWithoutMarker) => {
      const { root, journal, journalDirectory, markerPath, parentSyncs } =
        nestedJournalOf(createdUnderRoot);
      if (directoryExistsWithoutMarker)
        mkdirSync(journalDirectory, { recursive: true, mode: 0o700 });
      journal.createEntry(entryOf(1));
      expect(parentSyncs()).toEqual([
        path.join(root, "a", "b"),
        path.join(root, "a"),
        root,
        path.dirname(root),
      ]);
      expect(existsSync(markerPath)).toBe(true);
    }
  );

  test("with the marker, only the journal directory is synced", () => {
    const { journal, journalDirectory, syncedDirectories } =
      nestedJournalOf(createdUnderRoot);
    journal.createEntry(entryOf(1));
    syncedDirectories.length = 0;
    journal.createEntry(entryOf(2));
    expect(syncedDirectories).toEqual([journalDirectory]);
  });

  test("every directory creatable (a root user): the walk stops below the file system root", () => {
    const { root, journal, parentSyncs } = nestedJournalOf(() => ({
      couldThisUserHaveCreatedDirectory: () => true,
    }));
    journal.createEntry(entryOf(1));
    const synced = parentSyncs();
    expect(synced[0]).toBe(path.join(root, "a", "b"));
    for (let index = 1; index < synced.length; index++)
      expect(synced[index]).toBe(path.dirname(synced[index - 1]!));
    expect(synced).not.toContain(path.parse(root).root);
    expect(path.dirname(synced.at(-1)!)).toBe(path.parse(root).root);
  });

  test("a journal directory this user could not have created: no parent sync, the marker is written", () => {
    const { journal, parentSyncs, markerPath } = nestedJournalOf(() => ({
      couldThisUserHaveCreatedDirectory: () => false,
    }));
    journal.createEntry(entryOf(1));
    expect(parentSyncs()).toEqual([]);
    expect(existsSync(markerPath)).toBe(true);
  });

  test("a failed parent sync writes no marker and no entry", () => {
    let failingDirectory = "";
    const { root, journal, markerPath } = nestedJournalOf((root) => ({
      ...createdUnderRoot(root),
      afterDirectorySynced: (directory) => {
        if (directory === failingDirectory)
          throw new Error(`fsync ${directory} failed`);
      },
    }));
    failingDirectory = path.join(root, "a");
    expect(() => journal.createEntry(entryOf(1))).toThrow(/fsync .* failed/);
    expect(existsSync(markerPath)).toBe(false);
    expect(journal.readEntry(commandIdOf(1))).toBeUndefined();
  });

  test("an owned home in a parent this user cannot read or write: the walk stops below that parent", () => {
    const root = mkdtempSync(path.join(tmpdir(), "canton-send-journal-root-"));
    directories.push(root);
    const lockedParent = path.join(root, "home-parent");
    const home = path.join(lockedParent, "home");
    mkdirSync(home, { recursive: true });
    chmodSync(lockedParent, 0o111);
    try {
      const journalDirectory = path.join(home, ".ntt-cli", "journal");
      const syncedDirectories: string[] = [];
      new CantonSendJournal(journalDirectory, undefined, {
        afterDirectorySynced: (directory) => syncedDirectories.push(directory),
      }).createEntry(entryOf(1));
      expect(
        syncedDirectories.slice(0, syncedDirectories.indexOf(journalDirectory))
      ).toEqual([path.join(home, ".ntt-cli"), home]);
    } finally {
      chmodSync(lockedParent, 0o700);
    }
  });

  test("the marker does not count toward the entry bound", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    expect(
      existsSync(path.join(journal.directory, PARENT_DIRECTORIES_SYNCED_MARKER))
    ).toBe(true);
    journal.createEntry(entryOf(2));
    expect(() => journal.createEntry(entryOf(3))).toThrow(
      /is full: 2 pending entries and 0 temporary files/
    );
  });
});

const EXITED_PROCESS_ID = 2 ** 22 + 1;

describe("CantonSendJournal entry lock: steal and release", () => {
  function lockedJournal(hooks: CantonSendJournalTestHooks) {
    const setupJournal = journalOf();
    setupJournal.createEntry(entryOf(1));
    const lockPath = `${setupJournal.entryPath(commandIdOf(1))}.lock`;
    const journal = new CantonSendJournal(
      setupJournal.directory,
      undefined,
      hooks
    );
    return { journal, lockPath };
  }

  test("a live lock that replaced the exited holder's before the steal guard stays in place; a third process cannot take the lock path during the steal", () => {
    let lockPath = "";
    let thirdProcessOpen = "";
    let guardEntries = 0;
    const { journal, lockPath: entryLockPath } = lockedJournal({
      afterExitedHolderObserved: () => {
        // A running process took the lock after the stealer read the exited holder.
        rmSync(lockPath);
        writeFileSync(lockPath, entryLockFileText(process.ppid));
      },
      insideStealGuard: () => {
        guardEntries++;
        try {
          const descriptor = openSync(lockPath, "wx");
          closeSync(descriptor);
          thirdProcessOpen = "opened";
        } catch (err) {
          thirdProcessOpen = (err as NodeJS.ErrnoException).code ?? "";
        }
      },
    });
    lockPath = entryLockPath;
    writeFileSync(lockPath, entryLockFileText(EXITED_PROCESS_ID));
    expect(() => journal.recordPending(entryOf(1))).toThrow(
      new RegExp(`locked by running process ${process.ppid}`)
    );
    expect(guardEntries).toBe(1);
    expect(thirdProcessOpen).toBe("EEXIST");
    expect(readFileSync(lockPath, "utf8")).toBe(
      entryLockFileText(process.ppid)
    );
    expect(existsSync(`${lockPath}.steal`)).toBe(false);
  });

  test("pid reuse: a live lock with the exited holder's pid that appears inside the steal guard is kept", () => {
    let lockPath = "";
    let reusedProcessRunning = false;
    const { journal, lockPath: entryLockPath } = lockedJournal({
      processIsRunning: (processId) =>
        processId === EXITED_PROCESS_ID ? reusedProcessRunning : true,
      insideStealGuard: () => {
        // A new send got the exited holder's pid and took the lock after the observation.
        reusedProcessRunning = true;
        rmSync(lockPath);
        writeFileSync(lockPath, entryLockFileText(EXITED_PROCESS_ID));
      },
    });
    lockPath = entryLockPath;
    writeFileSync(lockPath, entryLockFileText(EXITED_PROCESS_ID));
    expect(() => journal.recordPending(entryOf(1))).toThrow(
      new RegExp(`locked by running process ${EXITED_PROCESS_ID}`)
    );
    expect(readFileSync(lockPath, "utf8")).toBe(
      entryLockFileText(EXITED_PROCESS_ID)
    );
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: FIRST_ATTEMPT_ID,
    });
  });

  test("a holder releases only a lock that still holds its own process id", () => {
    let lockPath = "";
    let critical = 0;
    const { journal, lockPath: entryLockPath } = lockedJournal({
      insideEntryLock: () => {
        critical++;
        // Another process's lock took the lock path while this holder ran.
        rmSync(lockPath);
        writeFileSync(lockPath, entryLockFileText(process.ppid));
      },
    });
    lockPath = entryLockPath;
    journal.recordPending(entryOf(1));
    expect(critical).toBe(1);
    expect(readFileSync(lockPath, "utf8")).toBe(
      entryLockFileText(process.ppid)
    );
  });

  test("a steal guard of an exited stealer refuses with a manual-removal message naming the guard", () => {
    const { journal, lockPath } = lockedJournal({});
    writeFileSync(lockPath, entryLockFileText(EXITED_PROCESS_ID));
    mkdirSync(`${lockPath}.steal`);
    writeFileSync(
      `${lockPath}.steal/owner`,
      entryLockFileText(EXITED_PROCESS_ID)
    );
    let error: Error | undefined;
    try {
      journal.recordPending(entryOf(1));
    } catch (err) {
      error = err as Error;
    }
    expect(error?.message).toContain(`${lockPath}.steal`);
    expect(error?.message).toMatch(/exited process \d+.*remove/);
    expect(readFileSync(lockPath, "utf8")).toBe(
      entryLockFileText(EXITED_PROCESS_ID)
    );
  });

  test("a lock of another process namespace is never stolen", () => {
    const { journal, lockPath } = lockedJournal({});
    const foreignLockText = entryLockFileText(
      EXITED_PROCESS_ID,
      "other-host|pid:[1]|boot"
    );
    writeFileSync(lockPath, foreignLockText);
    expect(() => journal.recordPending(entryOf(1))).toThrow(
      new RegExp(
        `another process namespace.*${lockPath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`
      )
    );
    expect(readFileSync(lockPath, "utf8")).toBe(foreignLockText);
  });

  test("an eviction candidate that a retry made pending after the listing is kept", () => {
    const setupJournal = journalOf(2);
    setupJournal.createEntry(entryOf(1));
    setupJournal.recordRejected(
      commandIdOf(1),
      FIRST_ATTEMPT_ID,
      "DAML_FAILURE"
    );
    setupJournal.createEntry(entryOf(2));
    let retryAttemptId = "";
    const journal = new CantonSendJournal(setupJournal.directory, 2, {
      afterTerminalEntriesListed: () => {
        retryAttemptId = setupJournal.recordPending(entryOf(1));
      },
    });
    expect(() => journal.createEntry(entryOf(3))).toThrow(/is full/);
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: retryAttemptId,
    });
    expect(journal.readEntry(commandIdOf(3))).toBeUndefined();
  });

  test("a steal guard counts toward the bound", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    mkdirSync(`${journal.entryPath(commandIdOf(9))}.lock.steal`);
    expect(() => journal.createEntry(entryOf(2))).toThrow(/is full/);
  });
});

describe("CantonSendJournal entry lock across processes", () => {
  const modulePath = path.resolve(import.meta.dir, "../canton-send-journal.ts");

  function spawnScript(script: string) {
    return Bun.spawn([process.execPath, "-e", script], {
      stdout: "pipe",
      stderr: "pipe",
    });
  }

  async function outputOf(child: ReturnType<typeof spawnScript>) {
    await child.exited;
    return (await new Response(child.stdout).text()).trim();
  }

  // The children steal the parent's lock, which needs a marker that every process of the boot shares.
  test.skipIf(!ownProcessNamespaceMarkerIsComplete())(
    "stealers of an exited writer's lock race each other and fresh locks: one critical section at a time",
    async () => {
      const journal = journalOf();
      journal.createEntry(entryOf(1));
      const lockPath = `${journal.entryPath(commandIdOf(1))}.lock`;
      const sectionLog = path.join(
        journal.directory,
        "..",
        `${path.basename(journal.directory)}-sections.log`
      );
      directories.push(sectionLog);
      writeFileSync(lockPath, entryLockFileText(EXITED_PROCESS_ID));
      const workers = Array.from({ length: 6 }, () =>
        spawnScript(`import { appendFileSync } from "node:fs";
import { CantonSendJournal, parseCantonSendJournalEntry } from ${JSON.stringify(modulePath)};
const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const journal = new CantonSendJournal(${JSON.stringify(journal.directory)}, undefined, {
  insideEntryLock: () => {
    appendFileSync(${JSON.stringify(sectionLog)}, "enter " + process.pid + "\\n");
    pause(15);
    appendFileSync(${JSON.stringify(sectionLog)}, "leave " + process.pid + "\\n");
  },
});
try {
  journal.recordPending(parseCantonSendJournalEntry(${JSON.stringify(entryOf(1))}));
  console.log("ran");
} catch (err) { console.log("refused " + err.message); }`)
      );
      const outputs = await Promise.all(workers.map(outputOf));
      expect(
        outputs.every((line) => /^ran$|^refused .*is locked/.test(line))
      ).toBe(true);
      const ran = outputs.filter((line) => line === "ran").length;
      expect(ran).toBeGreaterThanOrEqual(1);
      const events = readFileSync(sectionLog, "utf8").trim().split("\n");
      expect(events).toHaveLength(2 * ran);
      for (let index = 0; index < events.length; index += 2) {
        const [enterKind, enterProcess] = events[index]!.split(" ");
        const [leaveKind, leaveProcess] = events[index + 1]!.split(" ");
        expect(enterKind).toBe("enter");
        expect(leaveKind).toBe("leave");
        expect(leaveProcess).toBe(enterProcess);
      }
      expect(existsSync(lockPath)).toBe(false);
      expect(existsSync(`${lockPath}.steal`)).toBe(false);
    }
  );

  test("an eviction racing a retry in another process: the entry that became pending under its lock survives", async () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    journal.recordRejected(commandIdOf(1), FIRST_ATTEMPT_ID, "DAML_FAILURE");
    journal.createEntry(entryOf(2));
    const lockedSignal = path.join(
      journal.directory,
      "..",
      `${path.basename(journal.directory)}-locked`
    );
    directories.push(lockedSignal);
    // The child's retry holds entry 1's lock, signals, waits, then writes its pending outcome.
    const retry = spawnScript(`import { writeFileSync } from "node:fs";
import { CantonSendJournal, parseCantonSendJournalEntry } from ${JSON.stringify(modulePath)};
const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const journal = new CantonSendJournal(${JSON.stringify(journal.directory)}, undefined, {
  insideEntryLock: () => {
    writeFileSync(${JSON.stringify(lockedSignal)}, "locked");
    pause(150);
  },
});
console.log(journal.recordPending(parseCantonSendJournalEntry(${JSON.stringify(entryOf(1))})));`);
    for (let wait = 0; wait < 200 && !existsSync(lockedSignal); wait++)
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10);
    expect(existsSync(lockedSignal)).toBe(true);
    expect(() => journal.createEntry(entryOf(3))).toThrow(/is full/);
    const retryAttemptId = await outputOf(retry);
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: retryAttemptId,
    });
    expect(journal.readEntry(commandIdOf(3))).toBeUndefined();
  });
});

describe("processNamespaceMarkerOf", () => {
  const PID_NAMESPACE = "pid:[4026531836]";
  const BOOT_ID = "0b9e1c2a-1111-4222-8333-944455556666";
  const BOOT_SESSION_ID = "0B7A0C1C-2055-47A5-AA6C-ADF3B92F49D0";
  const FIRST_PROCESS = "11111111-1111-4111-8111-111111111111";
  const SECOND_PROCESS = "22222222-2222-4222-8222-222222222222";

  test.each([
    [
      "Linux with the pid namespace and the boot id",
      {
        platform: "linux" as const,
        pidNamespaceLink: PID_NAMESPACE,
        bootId: BOOT_ID,
      },
      `linux|${PID_NAMESPACE}|${BOOT_ID}`,
    ],
    [
      "macOS with the boot session id",
      { platform: "darwin" as const, bootSessionId: BOOT_SESSION_ID },
      `darwin|${BOOT_SESSION_ID}`,
    ],
  ])(
    "%s: stable for every process of the boot",
    (_caseName, sources, expected) => {
      expect(
        processNamespaceMarkerOf({ ...sources, processUniqueId: FIRST_PROCESS })
      ).toBe(expected);
      expect(
        processNamespaceMarkerOf({
          ...sources,
          processUniqueId: SECOND_PROCESS,
        })
      ).toBe(expected);
    }
  );

  test.each([
    [
      "Linux without the boot id",
      { platform: "linux" as const, pidNamespaceLink: PID_NAMESPACE },
    ],
    [
      "Linux without the pid namespace",
      { platform: "linux" as const, bootId: BOOT_ID },
    ],
    ["Linux with /proc unreadable", { platform: "linux" as const }],
    ["macOS with sysctl failing", { platform: "darwin" as const }],
    ["another platform", { platform: "win32" as const }],
  ])(
    "%s: unique to the process, so no other process matches it",
    (_caseName, sources) => {
      const first = processNamespaceMarkerOf({
        ...sources,
        processUniqueId: FIRST_PROCESS,
      });
      const second = processNamespaceMarkerOf({
        ...sources,
        processUniqueId: SECOND_PROCESS,
      });
      expect(first).toBe(`${sources.platform}|incomplete|${FIRST_PROCESS}`);
      expect(second).not.toBe(first);
    }
  );

  test.skipIf(process.platform !== "darwin")(
    "this process on macOS: the marker is the boot session id from sysctl",
    () => {
      const bootSessionId = execFileSync(
        "sysctl",
        ["-n", "kern.bootsessionuuid"],
        { encoding: "utf8" }
      ).trim();
      expect(entryLockFileText(1).split("\n")[1]).toBe(
        `darwin|${bootSessionId}`
      );
    }
  );
});

describe("own process namespace marker", () => {
  const modulePath = path.resolve(import.meta.dir, "../canton-send-journal.ts");

  test("importing the journal module computes no marker; the first lock text computes it once", async () => {
    const child = Bun.spawn(
      [
        process.execPath,
        "-e",
        `import * as journal from ${JSON.stringify(modulePath)};
const counts = [journal.ownProcessNamespaceMarkerComputations()];
journal.entryLockFileText(1);
journal.entryLockFileText(2);
counts.push(journal.ownProcessNamespaceMarkerComputations());
console.log(counts.join(","));`,
      ],
      { stdout: "pipe", stderr: "pipe" }
    );
    await child.exited;
    expect((await new Response(child.stdout).text()).trim()).toBe("0,1");
  });

  test("ownProcessNamespaceMarkerIsComplete matches the marker of this process", () => {
    const marker = entryLockFileText(1).split("\n")[1]!;
    expect(ownProcessNamespaceMarkerIsComplete()).toBe(
      !marker.includes("|incomplete|")
    );
    if (process.platform === "darwin" || process.platform === "linux")
      expect(ownProcessNamespaceMarkerIsComplete()).toBe(true);
  });
});
