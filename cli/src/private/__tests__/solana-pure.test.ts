import { describe, expect, test } from "bun:test";

import {
  SolanaConfirmationUnknownError,
  SolanaTransactionExpiredError,
  SolanaTransactionFailedError,
  buildSolanaStatusRpc,
  highestObservedSlotOfSolanaOutcomeError,
  checkSolanaKeyFileMode,
  checkSolanaPeerIsRegistryManager,
  checkRegistryDecimalsMatchChain,
  sendSignedSolanaTransaction,
  parseSolanaKeypairFileText,
  runSolanaRedeemSteps,
  waitForSolanaConfirmation,
  type SolanaFinalizedPosition,
  type SolanaSignatureStatusRead,
  type SolanaStatusConnection,
  type SolanaStatusRpc,
} from "../solana-pure.js";
import { parseHex32 } from "../types.js";

describe("parseSolanaKeypairFileText", () => {
  const validKeypairText = JSON.stringify(
    Array.from({ length: 64 }, (_unused, index) => index)
  );

  test("accepts 64 byte values", () => {
    expect(parseSolanaKeypairFileText(validKeypairText).length).toBe(64);
  });

  test.each([
    ["bad JSON", "{secret-material"],
    ["63 values", JSON.stringify(Array(63).fill(1))],
    ["65 values", JSON.stringify(Array(65).fill(1))],
    ["value 256", JSON.stringify([...Array(63).fill(1), 256])],
    ["value -1", JSON.stringify([...Array(63).fill(1), -1])],
    ["an object", JSON.stringify({ secretKey: [] })],
  ])("rejects %s without echoing the file content", (_caseName, fileText) => {
    let message = "";
    try {
      parseSolanaKeypairFileText(fileText);
    } catch (err) {
      message = (err as Error).message;
    }
    expect(message).toMatch(/SOLANA_PAYER_PATH/);
    expect(message).not.toContain("secret-material");
  });
});

const FINALIZED_SLOT = 500;
const CURRENT_CONTEXT_SLOT = 600;
const STALE_CONTEXT_SLOT = 400;
const TRANSACTION_SLOT = 550;

type ScriptedStatusRead =
  | "absent"
  | "absentFromStaleNode"
  | "throw"
  | { commitment: "processed" | "confirmed" | "finalized"; failed: boolean };

const processedFailed = { commitment: "processed", failed: true } as const;
const processedSucceeded = { commitment: "processed", failed: false } as const;
const confirmedFailed = { commitment: "confirmed", failed: true } as const;
const confirmedSucceeded = { commitment: "confirmed", failed: false } as const;
const finalizedFailed = { commitment: "finalized", failed: true } as const;
const finalizedSucceeded = { commitment: "finalized", failed: false } as const;

/** Each list is read in call order; the last entry repeats. */
function fakeStatusRpc(script: {
  statuses: readonly ScriptedStatusRead[];
  finalizedBlockHeights: readonly (number | "throw")[];
}) {
  let statusReadCount = 0;
  let finalizedReadCount = 0;
  function nextStatusRead(): SolanaSignatureStatusRead {
    const scripted =
      script.statuses[Math.min(statusReadCount, script.statuses.length - 1)];
    statusReadCount++;
    if (scripted === "throw") throw new Error("status read failed");
    if (scripted === "absent")
      return { contextSlot: CURRENT_CONTEXT_SLOT, status: undefined };
    if (scripted === "absentFromStaleNode")
      return { contextSlot: STALE_CONTEXT_SLOT, status: undefined };
    return {
      contextSlot: CURRENT_CONTEXT_SLOT,
      status: { ...scripted, slot: TRANSACTION_SLOT },
    };
  }
  function nextFinalizedPosition(): SolanaFinalizedPosition {
    const blockHeight =
      script.finalizedBlockHeights[
        Math.min(finalizedReadCount, script.finalizedBlockHeights.length - 1)
      ];
    finalizedReadCount++;
    if (blockHeight === "throw") throw new Error("height read failed");
    return { blockHeight, slot: FINALIZED_SLOT };
  }
  const rpc: SolanaStatusRpc = {
    readSignatureStatus: async () => nextStatusRead(),
    readFinalizedPosition: async () => nextFinalizedPosition(),
  };
  return { rpc, statusReadCount: () => statusReadCount };
}

const noSleep = async () => {};
const LAST_VALID_BLOCK_HEIGHT = 200;
const BELOW_LIMIT = 100;
const PAST_LIMIT = 201;

async function pollOutcome(
  rpc: SolanaStatusRpc,
  signature: string,
  wallClockCapMs = 10_000
): Promise<{ outcome: "confirmed" } | { outcome: "error"; error: Error }> {
  try {
    await waitForSolanaConfirmation(rpc, signature, LAST_VALID_BLOCK_HEIGHT, {
      pollIntervalMs: 1,
      wallClockCapMs,
      sleep: noSleep,
    });
    return { outcome: "confirmed" };
  } catch (err) {
    return { outcome: "error", error: err as Error };
  }
}

type ExpectedPollOutcome =
  | "confirmed"
  | "failedOnChain"
  | "unknown"
  | "expired";

function expectPollOutcome(
  result: Awaited<ReturnType<typeof pollOutcome>>,
  expected: ExpectedPollOutcome,
  signature: string
) {
  if (expected === "confirmed") {
    expect(result.outcome).toBe("confirmed");
    return;
  }
  expect(result.outcome).toBe("error");
  if (result.outcome !== "error") return;
  const { error } = result;
  if (expected === "failedOnChain") {
    expect(error).not.toBeInstanceOf(SolanaConfirmationUnknownError);
    expect(error).not.toBeInstanceOf(SolanaTransactionExpiredError);
    expect(error.message).toBe(`${signature} failed on chain`);
  }
  if (expected === "unknown") {
    expect(error).toBeInstanceOf(SolanaConfirmationUnknownError);
    expect(error).not.toBeInstanceOf(SolanaTransactionExpiredError);
    expect(error.message).not.toContain("safe to retry");
    expect(error.message).toContain("do not re-run");
    expect(error.message).toContain(signature);
  }
  if (expected === "expired") {
    expect(error).toBeInstanceOf(SolanaTransactionExpiredError);
    expect(error.message).toContain("safe to retry");
  }
}

describe("waitForSolanaConfirmation: a failure is final only at finalized", () => {
  test.each([
    [
      "processed failed, then confirmed succeeded: confirmed",
      [processedFailed, confirmedSucceeded],
      "confirmed",
    ],
    [
      "confirmed failed, then finalized succeeded: confirmed",
      [confirmedFailed, finalizedSucceeded],
      "confirmed",
    ],
    ["confirmed failed in every poll: unknown", [confirmedFailed], "unknown"],
    [
      "processed failed in every poll (a null commitment reads as processed): unknown",
      [processedFailed],
      "unknown",
    ],
    ["finalized failed: failed on chain", [finalizedFailed], "failedOnChain"],
    [
      "confirmed failed, then finalized failed: failed on chain",
      [confirmedFailed, finalizedFailed],
      "failedOnChain",
    ],
    ["confirmed succeeded: confirmed", [confirmedSucceeded], "confirmed"],
    ["finalized succeeded: confirmed", [finalizedSucceeded], "confirmed"],
    [
      "absent, then confirmed succeeded: confirmed",
      ["absent", confirmedSucceeded],
      "confirmed",
    ],
    [
      "processed succeeded in every poll: unknown",
      [processedSucceeded],
      "unknown",
    ],
  ] as const)("%s", async (_caseName, statuses, expected) => {
    const { rpc } = fakeStatusRpc({
      statuses,
      finalizedBlockHeights: [BELOW_LIMIT],
    });
    expectPollOutcome(await pollOutcome(rpc, "sig", 20), expected, "sig");
  });

  test.each([
    [confirmedFailed, "failed at confirmed, not finalized"],
    [processedFailed, "failed at processed, not finalized"],
    [processedSucceeded, "succeeded at processed, not finalized"],
  ] as const)(
    "unknown at the cap names the last status %o and the manual check",
    async (status, expectedStatusText) => {
      const { rpc } = fakeStatusRpc({
        statuses: [status],
        finalizedBlockHeights: [BELOW_LIMIT],
      });
      const result = await pollOutcome(rpc, "sig-cap", 20);
      expectPollOutcome(result, "unknown", "sig-cap");
      if (result.outcome !== "error") return;
      expect(result.error.message).toContain(expectedStatusText);
      expect(result.error.message).toContain("solana confirm -v sig-cap");
    }
  );
});

describe("waitForSolanaConfirmation: expired needs two absent polls in a row past the limit", () => {
  test.each([
    [
      "absent in two polls past the limit: expired after 2 status reads",
      { statuses: ["absent"], finalizedBlockHeights: [PAST_LIMIT] },
      10_000,
      "expired",
      2,
    ],
    [
      "absent, status read error, absent, then confirmed: the error resets the count",
      {
        statuses: ["absent", "throw", "absent", confirmedSucceeded],
        finalizedBlockHeights: [PAST_LIMIT],
      },
      10_000,
      "confirmed",
      4,
    ],
    [
      "absent, height read error, absent, then confirmed: the error resets the count",
      {
        statuses: ["absent", "absent", "absent", confirmedSucceeded],
        finalizedBlockHeights: [PAST_LIMIT, "throw", PAST_LIMIT],
      },
      10_000,
      "confirmed",
      4,
    ],
    [
      "absent, status read error, absent, absent: expired after 4 status reads",
      {
        statuses: ["absent", "throw", "absent", "absent"],
        finalizedBlockHeights: [PAST_LIMIT],
      },
      10_000,
      "expired",
      4,
    ],
    [
      "absent below the limit, then absent past the limit once, then confirmed: confirmed",
      {
        statuses: ["absent", "absent", confirmedSucceeded],
        finalizedBlockHeights: [BELOW_LIMIT, PAST_LIMIT],
      },
      10_000,
      "confirmed",
      3,
    ],
    [
      "absent below the limit, then absent in two polls past the limit: expired",
      {
        statuses: ["absent"],
        finalizedBlockHeights: [BELOW_LIMIT, PAST_LIMIT],
      },
      10_000,
      "expired",
      3,
    ],
    [
      "absent past the limit, processed, absent, then confirmed: a present status resets the count",
      {
        statuses: ["absent", processedSucceeded, "absent", confirmedSucceeded],
        finalizedBlockHeights: [PAST_LIMIT],
      },
      10_000,
      "confirmed",
      4,
    ],
    [
      "absent from a node behind the finalized slot in every poll: unknown",
      {
        statuses: ["absentFromStaleNode"],
        finalizedBlockHeights: [PAST_LIMIT],
      },
      20,
      "unknown",
      undefined,
    ],
    [
      "absent, absent from a node behind the finalized slot, absent, then confirmed: confirmed",
      {
        statuses: [
          "absent",
          "absentFromStaleNode",
          "absent",
          confirmedSucceeded,
        ],
        finalizedBlockHeights: [PAST_LIMIT],
      },
      10_000,
      "confirmed",
      4,
    ],
    [
      "cap reached after one absent poll past the limit: unknown",
      { statuses: ["absent"], finalizedBlockHeights: [PAST_LIMIT] },
      0,
      "unknown",
      1,
    ],
    [
      "observed at processed, then absent past the limit: unknown, never expired",
      {
        statuses: [processedSucceeded, "absent"],
        finalizedBlockHeights: [PAST_LIMIT],
      },
      10_000,
      "unknown",
      undefined,
    ],
    [
      "observed failed at processed, then absent past the limit: unknown, never expired",
      {
        statuses: [processedFailed, "absent"],
        finalizedBlockHeights: [PAST_LIMIT],
      },
      10_000,
      "unknown",
      undefined,
    ],
  ] as const)(
    "%s",
    async (
      _caseName,
      script,
      wallClockCapMs,
      expected,
      expectedStatusReadCount
    ) => {
      const { rpc, statusReadCount } = fakeStatusRpc(script);
      expectPollOutcome(
        await pollOutcome(rpc, "sig-absent", wallClockCapMs),
        expected,
        "sig-absent"
      );
      if (expectedStatusReadCount !== undefined)
        expect(statusReadCount()).toBe(expectedStatusReadCount);
    }
  );
});

describe("waitForSolanaConfirmation preconditions", () => {
  test.each([
    [-1, /negative/],
    [1.5, /not an integer/],
    [Number.NaN, /not an integer/],
  ])(
    "lastValidBlockHeight %p is rejected before any read",
    async (height, message) => {
      const { rpc, statusReadCount } = fakeStatusRpc({
        statuses: [confirmedSucceeded],
        finalizedBlockHeights: [BELOW_LIMIT],
      });
      await expect(
        waitForSolanaConfirmation(rpc, "sig", height, {
          pollIntervalMs: 1,
          wallClockCapMs: 10,
          sleep: noSleep,
        })
      ).rejects.toThrow(message);
      expect(statusReadCount()).toBe(0);
    }
  );
});

describe("waitForSolanaConfirmation read errors", () => {
  test.each([
    [
      "status read throws, then confirmed: confirmed",
      {
        statuses: ["throw", confirmedSucceeded],
        finalizedBlockHeights: [BELOW_LIMIT],
      },
      "confirmed",
    ],
    [
      "height read throws, then confirmed: confirmed",
      {
        statuses: ["absent", confirmedSucceeded],
        finalizedBlockHeights: ["throw", BELOW_LIMIT],
      },
      "confirmed",
    ],
    [
      "status read always throws: unknown",
      { statuses: ["throw"], finalizedBlockHeights: [BELOW_LIMIT] },
      "unknown",
    ],
    [
      "height read always throws: unknown",
      { statuses: ["absent"], finalizedBlockHeights: ["throw"] },
      "unknown",
    ],
  ] as const)("%s", async (_caseName, script, expected) => {
    const { rpc } = fakeStatusRpc(script);
    const result = await pollOutcome(rpc, "sig-777", 20);
    expectPollOutcome(result, expected, "sig-777");
    if (result.outcome === "error")
      expect(result.error.message).toContain("last read error");
  });
});

describe("sendSignedSolanaTransaction", () => {
  test("a send error after signing is unknown and names the signature", async () => {
    const { rpc, statusReadCount } = fakeStatusRpc({
      statuses: ["absent"],
      finalizedBlockHeights: [BELOW_LIMIT],
    });
    const sending = sendSignedSolanaTransaction(
      rpc,
      "sig-123",
      LAST_VALID_BLOCK_HEIGHT,
      async () => {
        throw new Error("socket hang up");
      },
      { pollIntervalMs: 1, wallClockCapMs: 10_000, sleep: noSleep }
    );
    await expect(sending).rejects.toBeInstanceOf(
      SolanaConfirmationUnknownError
    );
    await sending.catch((err: Error) =>
      expect(err.message).toContain("sig-123")
    );
    expect(statusReadCount()).toBe(0);
  });
});

describe("buildSolanaStatusRpc", () => {
  function fakeStatusConnection(script: {
    signatureStatus: {
      slot?: number;
      confirmationStatus?: string | null;
      err: unknown;
    } | null;
    contextSlot: number;
    epochInfo: { absoluteSlot: number; blockHeight?: number };
  }) {
    const calls: { method: string; argument: unknown }[] = [];
    const connection: SolanaStatusConnection = {
      async getSignatureStatus(signature, config) {
        calls.push({
          method: "getSignatureStatus",
          argument: { signature, config },
        });
        return {
          context: { slot: script.contextSlot },
          value: script.signatureStatus as any,
        };
      },
      async getEpochInfo(commitment) {
        calls.push({ method: "getEpochInfo", argument: commitment });
        return script.epochInfo;
      },
    };
    return { connection, calls };
  }

  test("the finalized position read passes finalized and returns height and slot", async () => {
    const { connection, calls } = fakeStatusConnection({
      signatureStatus: null,
      contextSlot: 1,
      epochInfo: { absoluteSlot: 900, blockHeight: 850 },
    });
    expect(
      await buildSolanaStatusRpc(connection).readFinalizedPosition()
    ).toEqual({
      blockHeight: 850,
      slot: 900,
    });
    expect(calls).toEqual([{ method: "getEpochInfo", argument: "finalized" }]);
  });

  test("a finalized position read without a block height throws", async () => {
    const { connection } = fakeStatusConnection({
      signatureStatus: null,
      contextSlot: 1,
      epochInfo: { absoluteSlot: 900 },
    });
    await expect(
      buildSolanaStatusRpc(connection).readFinalizedPosition()
    ).rejects.toThrow(/block height/);
  });

  test.each([
    ["absent", null, { contextSlot: 77, status: undefined }],
    [
      "null commitment with an error reads as processed and failed",
      {
        slot: 70,
        confirmationStatus: null,
        err: { InstructionError: [0, "Custom"] },
      },
      {
        contextSlot: 77,
        status: { commitment: "processed", failed: true, slot: 70 },
      },
    ],
    [
      "missing commitment reads as processed",
      { slot: 70, err: null },
      {
        contextSlot: 77,
        status: { commitment: "processed", failed: false, slot: 70 },
      },
    ],
    [
      "confirmed with an error",
      {
        slot: 70,
        confirmationStatus: "confirmed",
        err: { InstructionError: [0, "Custom"] },
      },
      {
        contextSlot: 77,
        status: { commitment: "confirmed", failed: true, slot: 70 },
      },
    ],
    [
      "finalized without an error",
      { slot: 70, confirmationStatus: "finalized", err: null },
      {
        contextSlot: 77,
        status: { commitment: "finalized", failed: false, slot: 70 },
      },
    ],
  ] as const)(
    "status read: %s",
    async (_caseName, signatureStatus, expected) => {
      const { connection, calls } = fakeStatusConnection({
        signatureStatus,
        contextSlot: 77,
        epochInfo: { absoluteSlot: 1, blockHeight: 1 },
      });
      expect(
        await buildSolanaStatusRpc(connection).readSignatureStatus("sig")
      ).toEqual(expected);
      expect(calls).toEqual([
        {
          method: "getSignatureStatus",
          argument: {
            signature: "sig",
            config: { searchTransactionHistory: true },
          },
        },
      ]);
    }
  );

  test("an unknown commitment text throws", async () => {
    const { connection } = fakeStatusConnection({
      signatureStatus: { slot: 70, confirmationStatus: "rooted", err: null },
      contextSlot: 77,
      epochInfo: { absoluteSlot: 1, blockHeight: 1 },
    });
    await expect(
      buildSolanaStatusRpc(connection).readSignatureStatus("sig")
    ).rejects.toThrow(/rooted/);
  });
});

describe("checkSolanaKeyFileMode", () => {
  test.each([[0o600], [0o400]])("mode %o accepted", (mode) => {
    expect(() => checkSolanaKeyFileMode(mode)).not.toThrow();
  });
  test.each([[0o644], [0o640], [0o604]])("mode %o rejected", (mode) => {
    expect(() => checkSolanaKeyFileMode(mode)).toThrow(/chmod 600/);
  });
});

describe("checkRegistryDecimalsMatchChain", () => {
  test("equal passes, different rejects", () => {
    expect(() =>
      checkRegistryDecimalsMatchChain(9, 9, "Solana mint")
    ).not.toThrow();
    expect(() => checkRegistryDecimalsMatchChain(6, 9, "Solana mint")).toThrow(
      /decimals/
    );
  });
});

describe("checkSolanaPeerIsRegistryManager", () => {
  const expected = parseHex32("ab".repeat(32));
  test("equal passes", () => {
    expect(() =>
      checkSolanaPeerIsRegistryManager(expected, expected, "Canton")
    ).not.toThrow();
  });
  test("1 byte different rejects", () => {
    expect(() =>
      checkSolanaPeerIsRegistryManager(
        parseHex32("ac" + "ab".repeat(31)),
        expected,
        "Canton"
      )
    ).toThrow(/peer/);
  });
});

describe("runSolanaRedeemSteps", () => {
  test("dry run with a missing token account throws before any transaction", async () => {
    let driveCount = 0;
    await expect(
      runSolanaRedeemSteps(
        {
          checkRecipientTokenAccount: async () => {
            throw new Error("associated token account does not exist");
          },
          driveRedeem: async () => {
            driveCount++;
            return "sig";
          },
        },
        { dryRun: true }
      )
    ).rejects.toThrow(/token account/);
    expect(driveCount).toBe(0);
  });
});

describe("waitForSolanaConfirmation slots for the state read after the outcome", () => {
  test("confirmed: resolves with the transaction slot", async () => {
    const { rpc } = fakeStatusRpc({
      statuses: [confirmedSucceeded],
      finalizedBlockHeights: [BELOW_LIMIT],
    });
    expect(
      await waitForSolanaConfirmation(rpc, "sig", LAST_VALID_BLOCK_HEIGHT, {
        pollIntervalMs: 1,
        wallClockCapMs: 10_000,
        sleep: noSleep,
      })
    ).toEqual({ slot: TRANSACTION_SLOT });
  });

  test.each([
    [
      "finalized failure: failed error with the transaction slot",
      { statuses: [finalizedFailed], finalizedBlockHeights: [BELOW_LIMIT] },
      10_000,
      SolanaTransactionFailedError,
      CURRENT_CONTEXT_SLOT,
    ],
    [
      "expired: the context slot of the absent reads",
      { statuses: ["absent"], finalizedBlockHeights: [PAST_LIMIT] },
      10_000,
      SolanaTransactionExpiredError,
      CURRENT_CONTEXT_SLOT,
    ],
    [
      "unknown after a processed status",
      { statuses: [processedFailed], finalizedBlockHeights: [BELOW_LIMIT] },
      20,
      SolanaConfirmationUnknownError,
      CURRENT_CONTEXT_SLOT,
    ],
    [
      "unknown with every read failed: no slot",
      { statuses: ["throw"], finalizedBlockHeights: [BELOW_LIMIT] },
      20,
      SolanaConfirmationUnknownError,
      undefined,
    ],
  ] as const)(
    "%s",
    async (_caseName, script, wallClockCapMs, errorClass, expectedSlot) => {
      const { rpc } = fakeStatusRpc(script);
      const result = await pollOutcome(rpc, "sig-slot", wallClockCapMs);
      expect(result.outcome).toBe("error");
      if (result.outcome !== "error") return;
      expect(result.error).toBeInstanceOf(errorClass);
      expect(highestObservedSlotOfSolanaOutcomeError(result.error)).toBe(
        expectedSlot
      );
    }
  );

  test("a plain error has no slot", () => {
    expect(highestObservedSlotOfSolanaOutcomeError(new Error("x"))).toBe(
      undefined
    );
  });
});
