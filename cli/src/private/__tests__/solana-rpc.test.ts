import { afterEach, describe, expect, test } from "bun:test";
import { encoding } from "@wormhole-foundation/sdk-base";

import {
  SolanaTransactionFailedError,
  waitForSolanaConfirmation,
} from "../solana-pure.js";
import {
  SOLANA_RPC_PROXY_ORIGIN,
  buildSolanaRpc,
  buildSolanaStatusRpc,
  safeIntegerOfSolanaRpcInteger,
  stringifySolanaRpcValue,
  type SolanaRpcRateLimitRetryBounds,
} from "../solana-rpc.js";
import {
  startScriptedSolanaRpcServer,
  type ScriptedSolanaRpcReply,
} from "./fixtures/solana-rpc-server.js";

const SIGNATURE = encoding.b58.encode(new Uint8Array(64).fill(7));
const EPOCH_INFO = {
  absoluteSlot: 900,
  blockHeight: 850,
  epoch: 1,
  slotIndex: 0,
  slotsInEpoch: 432000,
  transactionCount: null,
};

const runningServers: { stop: () => void }[] = [];
afterEach(() => {
  for (const server of runningServers.splice(0)) server.stop();
});

function startServer(
  replyToRequest: (method: string, params: unknown[]) => ScriptedSolanaRpcReply
) {
  const server = startScriptedSolanaRpcServer(replyToRequest);
  runningServers.push(server);
  return server;
}

function recordingRetryBounds() {
  const sleptMs: number[] = [];
  const bounds: SolanaRpcRateLimitRetryBounds = {
    attemptsMax: 5,
    firstWaitMs: 500,
    sleep: async (durationMs) => {
      sleptMs.push(durationMs);
    },
  };
  return { bounds, sleptMs };
}

describe("buildSolanaRpc transport", () => {
  test("every request carries the proxy Origin header", async () => {
    const server = startServer(() => ({ result: EPOCH_INFO }));
    await buildSolanaRpc(server.rpcUrl).getEpochInfo().send();
    expect(server.requests.map((request) => request.originHeader)).toEqual([
      SOLANA_RPC_PROXY_ORIGIN,
    ]);
    expect(SOLANA_RPC_PROXY_ORIGIN).toBe("https://portalbridge.com");
  });

  test.each([
    ["429 twice, then a result: 3 attempts", 2, "result", [500, 1000]],
    [
      "429 four times, then a result: 5 attempts",
      4,
      "result",
      [500, 1000, 2000, 4000],
    ],
    [
      "429 in every attempt: fails after 5 attempts",
      99,
      "error",
      [500, 1000, 2000, 4000],
    ],
  ] as const)(
    "%s",
    async (_caseName, rateLimitedReplies, expected, expectedSleeps) => {
      let replyCount = 0;
      const server = startServer(() =>
        replyCount++ < rateLimitedReplies
          ? { httpStatus: 429 }
          : { result: EPOCH_INFO }
      );
      const { bounds, sleptMs } = recordingRetryBounds();
      const reading = buildSolanaRpc(server.rpcUrl, bounds)
        .getEpochInfo()
        .send();
      if (expected === "result")
        expect((await reading).absoluteSlot).toBe(900n);
      else await expect(reading).rejects.toThrow(/429/);
      expect(server.requests.length).toBe(
        Math.min(rateLimitedReplies + 1, bounds.attemptsMax)
      );
      expect(sleptMs).toEqual([...expectedSleeps]);
    }
  );

  test("an HTTP error other than 429 fails without a retry", async () => {
    const server = startServer(() => ({ httpStatus: 500 }));
    const { bounds, sleptMs } = recordingRetryBounds();
    await expect(
      buildSolanaRpc(server.rpcUrl, bounds).getEpochInfo().send()
    ).rejects.toThrow(/500/);
    expect(server.requests.length).toBe(1);
    expect(sleptMs).toEqual([]);
  });

  test.each([[0], [1.5]])("attemptsMax %p is refused", (attemptsMax) => {
    expect(() =>
      buildSolanaRpc("http://127.0.0.1:1", {
        ...recordingRetryBounds().bounds,
        attemptsMax,
      })
    ).toThrow(/attemptsMax/);
  });
});

describe("buildSolanaStatusRpc", () => {
  function statusServer(script: {
    signatureStatus: Record<string, unknown> | null;
    contextSlot: number;
    epochInfo: Record<string, unknown>;
  }) {
    return startServer((method) => {
      if (method === "getSignatureStatuses")
        return {
          result: {
            context: { slot: script.contextSlot },
            value: [script.signatureStatus],
          },
        };
      if (method === "getEpochInfo") return { result: script.epochInfo };
      return { httpStatus: 404 };
    });
  }

  test("the finalized position read passes finalized and returns height and slot", async () => {
    const server = statusServer({
      signatureStatus: null,
      contextSlot: 1,
      epochInfo: EPOCH_INFO,
    });
    expect(
      await buildSolanaStatusRpc(
        buildSolanaRpc(server.rpcUrl)
      ).readFinalizedPosition()
    ).toEqual({ blockHeight: 850, slot: 900 });
    expect(
      server.requests.map(({ method, params }) => ({ method, params }))
    ).toEqual([
      // Kit omits commitment "finalized": the server default.
      { method: "getEpochInfo", params: [] },
    ]);
  });

  test("a finalized position read without a block height throws", async () => {
    const { blockHeight: _blockHeight, ...epochInfoWithoutBlockHeight } =
      EPOCH_INFO;
    const server = statusServer({
      signatureStatus: null,
      contextSlot: 1,
      epochInfo: epochInfoWithoutBlockHeight,
    });
    await expect(
      buildSolanaStatusRpc(
        buildSolanaRpc(server.rpcUrl)
      ).readFinalizedPosition()
    ).rejects.toThrow(/block height/);
  });

  test.each([
    ["absent", null, { contextSlot: 77, status: undefined }],
    [
      "null commitment with an error reads as processed and failed",
      {
        slot: 70,
        confirmations: null,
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
      { slot: 70, confirmations: 1, err: null },
      {
        contextSlot: 77,
        status: { commitment: "processed", failed: false, slot: 70 },
      },
    ],
    [
      "confirmed with an error",
      {
        slot: 70,
        confirmations: 1,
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
      {
        slot: 70,
        confirmations: null,
        confirmationStatus: "finalized",
        err: null,
      },
      {
        contextSlot: 77,
        status: { commitment: "finalized", failed: false, slot: 70 },
      },
    ],
  ] as const)(
    "status read: %s",
    async (_caseName, signatureStatus, expected) => {
      const server = statusServer({
        signatureStatus,
        contextSlot: 77,
        epochInfo: EPOCH_INFO,
      });
      expect(
        await buildSolanaStatusRpc(
          buildSolanaRpc(server.rpcUrl)
        ).readSignatureStatus(SIGNATURE)
      ).toEqual(expected);
      expect(
        server.requests.map(({ method, params }) => ({ method, params }))
      ).toEqual([
        {
          method: "getSignatureStatuses",
          params: [[SIGNATURE], { searchTransactionHistory: true }],
        },
      ]);
    }
  );

  test("an unknown commitment text throws", async () => {
    const server = statusServer({
      signatureStatus: { slot: 70, confirmationStatus: "rooted", err: null },
      contextSlot: 77,
      epochInfo: EPOCH_INFO,
    });
    await expect(
      buildSolanaStatusRpc(buildSolanaRpc(server.rpcUrl)).readSignatureStatus(
        SIGNATURE
      )
    ).rejects.toThrow(/rooted/);
  });

  test("a text that is not a signature throws before a request", async () => {
    const server = statusServer({
      signatureStatus: null,
      contextSlot: 77,
      epochInfo: EPOCH_INFO,
    });
    await expect(
      buildSolanaStatusRpc(buildSolanaRpc(server.rpcUrl)).readSignatureStatus(
        "sig"
      )
    ).rejects.toThrow();
    expect(server.requests).toEqual([]);
  });
});

describe("waitForSolanaConfirmation over the kit RPC: a failure is final only at finalized", () => {
  const CONFIRMED_FAILED = {
    slot: 70,
    confirmations: 1,
    confirmationStatus: "confirmed",
    err: { InstructionError: [0, { Custom: 1 }] },
  };
  const FINALIZED_FAILED = {
    ...CONFIRMED_FAILED,
    confirmations: null,
    confirmationStatus: "finalized",
  };
  const FINALIZED_SUCCEEDED = { ...FINALIZED_FAILED, err: null };

  test.each([
    [
      "confirmed failed, then finalized succeeded",
      [CONFIRMED_FAILED, FINALIZED_SUCCEEDED],
      "confirmed",
    ],
    [
      "confirmed failed, then finalized failed",
      [CONFIRMED_FAILED, FINALIZED_FAILED],
      "failedOnChain",
    ],
  ] as const)("%s: %s", async (_caseName, statuses, expected) => {
    let statusReadCount = 0;
    const server = startServer((method) => {
      if (method === "getSignatureStatuses") {
        const status = statuses[Math.min(statusReadCount, statuses.length - 1)];
        statusReadCount++;
        return { result: { context: { slot: 80 }, value: [status] } };
      }
      return { result: EPOCH_INFO };
    });
    const waiting = waitForSolanaConfirmation(
      buildSolanaStatusRpc(buildSolanaRpc(server.rpcUrl)),
      SIGNATURE,
      1_000,
      { pollIntervalMs: 1, wallClockCapMs: 10_000, sleep: async () => {} }
    );
    if (expected === "confirmed") expect(await waiting).toEqual({ slot: 70 });
    else
      await expect(waiting).rejects.toBeInstanceOf(
        SolanaTransactionFailedError
      );
    expect(statusReadCount).toBe(2);
  });
});

describe("safeIntegerOfSolanaRpcInteger", () => {
  test.each([
    [0n, 0],
    [BigInt(Number.MAX_SAFE_INTEGER), Number.MAX_SAFE_INTEGER],
  ])("%p converts", (rpcInteger, expected) => {
    expect(safeIntegerOfSolanaRpcInteger(rpcInteger, "slot")).toBe(expected);
  });

  test.each([
    [-1n, /negative/],
    [BigInt(Number.MAX_SAFE_INTEGER) + 1n, /safe integer/],
  ])("%p is refused", (rpcInteger, expectedError) => {
    expect(() => safeIntegerOfSolanaRpcInteger(rpcInteger, "slot")).toThrow(
      expectedError
    );
  });
});

describe("stringifySolanaRpcValue", () => {
  test.each([
    [
      { InstructionError: [0n, { Custom: 1n }] },
      '{"InstructionError":[0,{"Custom":1}]}',
    ],
    [
      { InstructionError: [0, "InvalidAccountData"] },
      '{"InstructionError":[0,"InvalidAccountData"]}',
    ],
    [
      { amount: BigInt(Number.MAX_SAFE_INTEGER) + 1n },
      '{"amount":"9007199254740992"}',
    ],
  ])("%p", (rpcValue, expected) => {
    expect(stringifySolanaRpcValue(rpcValue)).toBe(expected);
  });
});
