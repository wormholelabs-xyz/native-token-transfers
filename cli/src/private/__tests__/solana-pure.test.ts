import { describe, expect, test } from "bun:test";

import {
  SolanaConfirmationUnknownError,
  SolanaTransactionExpiredError,
  checkSolanaKeyFileMode,
  checkSolanaPeerIsRegistryManager,
  checkRegistryDecimalsMatchChain,
  sendSignedSolanaTransaction,
  parseSolanaKeypairFileText,
  runSolanaRedeemSteps,
  waitForSolanaConfirmation,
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

function fakeStatusRpc(script: {
  statuses: (string | null | "throw" | "failed")[];
  finalizedBlockHeights: (number | "throw")[];
}): SolanaStatusRpc {
  let statusCallCount = 0;
  let heightCallCount = 0;
  return {
    async getSignatureConfirmationStatus() {
      const status =
        script.statuses[Math.min(statusCallCount, script.statuses.length - 1)];
      statusCallCount++;
      if (status === "throw") throw new Error("status read failed");
      if (status === "failed")
        return { confirmationStatus: "confirmed", failed: true };
      return status === null
        ? undefined
        : { confirmationStatus: status, failed: false };
    },
    async getFinalizedBlockHeight() {
      const height =
        script.finalizedBlockHeights[
          Math.min(heightCallCount, script.finalizedBlockHeights.length - 1)
        ];
      heightCallCount++;
      if (height === "throw") throw new Error("height read failed");
      return height;
    },
  };
}

const noSleep = async () => {};

describe("waitForSolanaConfirmation", () => {
  test("confirms", async () => {
    await expect(
      waitForSolanaConfirmation(
        fakeStatusRpc({
          statuses: [null, "confirmed"],
          finalizedBlockHeights: [100],
        }),
        "sig",
        200,
        {
          pollIntervalMs: 1,
          wallClockCapMs: 10_000,
          sleep: noSleep,
        }
      )
    ).resolves.toBeUndefined();
  });

  test("block height passes the limit: expired, safe to retry", async () => {
    await expect(
      waitForSolanaConfirmation(
        fakeStatusRpc({ statuses: [null], finalizedBlockHeights: [100, 201] }),
        "sig",
        200,
        {
          pollIntervalMs: 1,
          wallClockCapMs: 10_000,
          sleep: noSleep,
        }
      )
    ).rejects.toBeInstanceOf(SolanaTransactionExpiredError);
  });

  test("wall-clock cap first: unknown", async () => {
    await expect(
      waitForSolanaConfirmation(
        fakeStatusRpc({ statuses: [null], finalizedBlockHeights: [100] }),
        "sig",
        200,
        {
          pollIntervalMs: 1,
          wallClockCapMs: 0,
          sleep: noSleep,
        }
      )
    ).rejects.toBeInstanceOf(SolanaConfirmationUnknownError);
  });
});

describe("waitForSolanaConfirmation recheck after the height limit", () => {
  test.each([
    [
      "stale status, recheck finds it confirmed: confirmed",
      [null, "confirmed"],
      "resolves",
    ],
    ["recheck finds it processed: unknown", [null, "processed"], "unknown"],
    ["recheck finds nothing: expired", [null, null], "expired"],
  ] as const)("%s", async (_caseName, statuses, expectedOutcome) => {
    const waiting = waitForSolanaConfirmation(
      fakeStatusRpc({ statuses: [...statuses], finalizedBlockHeights: [201] }),
      "sig",
      200,
      { pollIntervalMs: 1, wallClockCapMs: 10_000, sleep: noSleep }
    );
    if (expectedOutcome === "resolves")
      await expect(waiting).resolves.toBeUndefined();
    if (expectedOutcome === "unknown")
      await expect(waiting).rejects.toBeInstanceOf(
        SolanaConfirmationUnknownError
      );
    if (expectedOutcome === "expired")
      await expect(waiting).rejects.toBeInstanceOf(
        SolanaTransactionExpiredError
      );
  });
});

describe("waitForSolanaConfirmation keeps an earlier observation of the signature", () => {
  // Status reads per poll: one below the limit, two (read and recheck) past it.
  test.each([
    [
      "present, then absent on the recheck past the limit: unknown",
      { statuses: ["processed", null], finalizedBlockHeights: [201] },
      "unknown",
    ],
    [
      "absent in every poll, limit passed in poll 3: expired",
      {
        statuses: [null, null, null, null],
        finalizedBlockHeights: [100, 100, 201],
      },
      "expired",
    ],
    [
      "present in poll 1, absent in poll 3 past the limit: unknown",
      {
        statuses: ["processed", null, null, null],
        finalizedBlockHeights: [100, 100, 201],
      },
      "unknown",
    ],
    [
      "present, height read throws, absent past the limit: unknown",
      {
        statuses: ["processed", null, null],
        finalizedBlockHeights: ["throw", 201],
      },
      "unknown",
    ],
    [
      "failed: failed on chain",
      { statuses: [null, "failed"], finalizedBlockHeights: [201] },
      "failedOnChain",
    ],
    [
      "confirmed on the recheck: confirmed",
      { statuses: ["processed", "confirmed"], finalizedBlockHeights: [201] },
      "resolves",
    ],
  ] as const)("%s", async (_caseName, script, expectedOutcome) => {
    const waiting = waitForSolanaConfirmation(
      fakeStatusRpc({
        statuses: [...script.statuses],
        finalizedBlockHeights: [...script.finalizedBlockHeights],
      }),
      "sig-observed",
      200,
      { pollIntervalMs: 1, wallClockCapMs: 10_000, sleep: noSleep }
    );
    if (expectedOutcome === "resolves") {
      await expect(waiting).resolves.toBeUndefined();
      return;
    }
    const error = await waiting.then(
      () => undefined,
      (err: Error) => err
    );
    expect(error).toBeInstanceOf(Error);
    if (expectedOutcome === "unknown") {
      expect(error).toBeInstanceOf(SolanaConfirmationUnknownError);
      expect(error).not.toBeInstanceOf(SolanaTransactionExpiredError);
      expect(error!.message).not.toContain("safe to retry");
      expect(error!.message).toContain("do not re-run");
    }
    if (expectedOutcome === "expired") {
      expect(error).toBeInstanceOf(SolanaTransactionExpiredError);
      expect(error!.message).toContain("safe to retry");
    }
    if (expectedOutcome === "failedOnChain") {
      expect(error).not.toBeInstanceOf(SolanaConfirmationUnknownError);
      expect(error).not.toBeInstanceOf(SolanaTransactionExpiredError);
      expect(error!.message).toBe("sig-observed failed on chain");
    }
  });
});

describe("waitForSolanaConfirmation read errors", () => {
  test.each([
    [
      "status read throws, then confirmed: confirmed",
      { statuses: ["throw", "confirmed"], finalizedBlockHeights: [100] },
      "resolves",
    ],
    [
      "height read throws, then confirmed: confirmed",
      { statuses: [null, "confirmed"], finalizedBlockHeights: ["throw", 100] },
      "resolves",
    ],
    [
      "status read always throws: unknown",
      { statuses: ["throw"], finalizedBlockHeights: [100] },
      "unknown",
    ],
    [
      "height read always throws: unknown",
      { statuses: [null], finalizedBlockHeights: ["throw"] },
      "unknown",
    ],
    [
      "recheck after the limit throws: unknown",
      { statuses: [null, "throw"], finalizedBlockHeights: [201] },
      "unknown",
    ],
  ] as const)("%s", async (_caseName, script, expectedOutcome) => {
    const waiting = waitForSolanaConfirmation(
      fakeStatusRpc({
        statuses: [...script.statuses],
        finalizedBlockHeights: [...script.finalizedBlockHeights],
      }),
      "sig-777",
      200,
      { pollIntervalMs: 1, wallClockCapMs: 20, sleep: noSleep }
    );
    if (expectedOutcome === "resolves") {
      await expect(waiting).resolves.toBeUndefined();
      return;
    }
    await expect(waiting).rejects.toBeInstanceOf(
      SolanaConfirmationUnknownError
    );
    await waiting.catch((err: Error) => {
      expect(err.message).toContain("sig-777");
      expect(err.message).toContain("do not re-run; check the signature");
    });
  });
});

describe("sendSignedSolanaTransaction", () => {
  test("a send error after signing is unknown and names the signature", async () => {
    const sending = sendSignedSolanaTransaction(
      fakeStatusRpc({ statuses: [null], finalizedBlockHeights: [100] }),
      "sig-123",
      200,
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
