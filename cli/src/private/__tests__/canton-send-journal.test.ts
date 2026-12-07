// The local journal of Canton sends: strict parsing, one entry per command id, bounded size.
import { afterEach, describe, expect, test } from "bun:test";
import {
  existsSync,
  lstatSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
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
    const retryAttemptId = journal.recordPending(commandIdOf(1));
    expect(retryAttemptId).not.toBe(FIRST_ATTEMPT_ID);
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: retryAttemptId,
    });
    journal.recordCommitted(commandIdOf(1), "update-1");
    expect(() => journal.recordPending(commandIdOf(1))).toThrow(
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
      [commandIdOf(1), commandIdOf(2)].map((id) => `${id}.json`).sort()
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

  test("eviction tolerates an entry that vanished (ENOENT) between the listing and the read", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    journal.recordCommitted(commandIdOf(1), "update-1");
    symlinkSync(
      path.join(journal.directory, "missing-target"),
      journal.entryPath(commandIdOf(2))
    );
    journal.createEntry(entryOf(3));
    // The vanished entry gives its place; the committed entry stays.
    expect(() => lstatSync(journal.entryPath(commandIdOf(2)))).toThrow(
      /ENOENT/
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
    const retryAttemptId = journal.recordPending(commandIdOf(1));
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
    journal.recordPending(commandIdOf(1));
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
    writeFileSync(lockPath, String(process.ppid));
    expect(() => journal.recordPending(commandIdOf(1))).toThrow(
      new RegExp(`locked by running process ${process.ppid}`)
    );
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: FIRST_ATTEMPT_ID,
    });
    writeFileSync(lockPath, String(2 ** 22 + 1));
    journal.recordPending(commandIdOf(1));
    expect(existsSync(lockPath)).toBe(false);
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

  test("stealers of an exited writer's lock race each other and fresh locks: one critical section at a time", async () => {
    const journal = journalOf();
    journal.createEntry(entryOf(1));
    const lockPath = `${journal.entryPath(commandIdOf(1))}.lock`;
    const sectionLog = path.join(
      journal.directory,
      "..",
      `${path.basename(journal.directory)}-sections.log`
    );
    directories.push(sectionLog);
    writeFileSync(lockPath, String(2 ** 22 + 1));
    const workers = Array.from({ length: 6 }, () =>
      spawnScript(`import { appendFileSync } from "node:fs";
import { CantonSendJournal, parseCantonSendCommandId } from ${JSON.stringify(modulePath)};
const journal = new CantonSendJournal(${JSON.stringify(journal.directory)});
const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
try {
  journal.runUnderEntryLock(parseCantonSendCommandId(${JSON.stringify(commandIdOf(1))}), () => {
    appendFileSync(${JSON.stringify(sectionLog)}, "enter " + process.pid + "\\n");
    pause(15);
    appendFileSync(${JSON.stringify(sectionLog)}, "leave " + process.pid + "\\n");
  });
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
    expect(
      readdirSync(journal.directory).filter((name) => name.includes(".stale."))
    ).toEqual([]);
  });

  test("an eviction racing recordPending: the entry that became pending under its lock survives", async () => {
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
    const retryAttemptId = "00000000-0000-4000-8000-000000000002";
    const pendingEntry = JSON.stringify({
      ...entryOf(1),
      outcome: { kind: "pending", attemptId: retryAttemptId },
    });
    // The child holds entry 1's lock, signals, waits, then writes the pending outcome a retry writes.
    const retry = spawnScript(`import { writeFileSync } from "node:fs";
import { CantonSendJournal, parseCantonSendCommandId } from ${JSON.stringify(modulePath)};
const journal = new CantonSendJournal(${JSON.stringify(journal.directory)});
const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const commandId = parseCantonSendCommandId(${JSON.stringify(commandIdOf(1))});
journal.runUnderEntryLock(commandId, () => {
  writeFileSync(${JSON.stringify(lockedSignal)}, "locked");
  pause(150);
  writeFileSync(journal.entryPath(commandId), ${JSON.stringify(pendingEntry)});
});
console.log("pending written");`);
    const pause = (ms: number) =>
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
    for (let wait = 0; wait < 200 && !existsSync(lockedSignal); wait++)
      pause(10);
    expect(existsSync(lockedSignal)).toBe(true);
    expect(() => journal.createEntry(entryOf(3))).toThrow(/is full/);
    expect(await outputOf(retry)).toBe("pending written");
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: retryAttemptId,
    });
    expect(journal.readEntry(commandIdOf(3))).toBeUndefined();
  });

  test("a fresh lock taken between the exited holder's observation and the steal is linked back, never entered", () => {
    const setupJournal = journalOf();
    setupJournal.createEntry(entryOf(1));
    const lockPath = `${setupJournal.entryPath(commandIdOf(1))}.lock`;
    writeFileSync(lockPath, String(2 ** 22 + 1));
    let observations = 0;
    const journal = new CantonSendJournal(setupJournal.directory, undefined, {
      afterExitedHolderObserved: () => {
        // Between the read of the exited holder and the rename, a running process takes the lock.
        if (++observations === 1) {
          rmSync(lockPath);
          writeFileSync(lockPath, String(process.ppid));
        }
      },
    });
    let entered = false;
    expect(() =>
      journal.runUnderEntryLock(commandIdOf(1), () => {
        entered = true;
      })
    ).toThrow(new RegExp(`locked by running process ${process.ppid}`));
    expect(entered).toBe(false);
    expect(observations).toBe(1);
    expect(readFileSync(lockPath, "utf8")).toBe(String(process.ppid));
    expect(
      readdirSync(journal.directory).filter((name) => name.includes(".stale."))
    ).toEqual([]);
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
        retryAttemptId = setupJournal.recordPending(commandIdOf(1));
      },
    });
    expect(() => journal.createEntry(entryOf(3))).toThrow(/is full/);
    expect(journal.readEntry(commandIdOf(1))!.outcome).toEqual({
      kind: "pending",
      attemptId: retryAttemptId,
    });
    expect(journal.readEntry(commandIdOf(3))).toBeUndefined();
  });

  test("leftover .stale files of exited stealers are removed; they count toward the bound until then", () => {
    const journal = journalOf(2);
    journal.createEntry(entryOf(1));
    const deadStale = `${journal.entryPath(commandIdOf(9))}.lock.stale.${2 ** 22 + 1}`;
    writeFileSync(deadStale, String(2 ** 22 + 1));
    const liveStale = `${journal.entryPath(commandIdOf(8))}.lock.stale.${process.ppid}`;
    writeFileSync(liveStale, String(2 ** 22 + 1));
    expect(() => journal.createEntry(entryOf(2))).toThrow(/is full/);
    expect(existsSync(deadStale)).toBe(false);
    expect(existsSync(liveStale)).toBe(true);
  });
});
