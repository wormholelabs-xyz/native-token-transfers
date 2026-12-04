import { describe, expect, test } from "bun:test";
import { AbiCoder, concat, id, keccak256, toBeHex } from "ethers";

import {
  checkEvmReceiptLogsAgreeWithState,
  checkReleaseChainHasInboundQueue,
  classifyEvmInboundViews,
  classifySolanaInboxReleaseStatus,
  describeInboundTransferState,
  inboundResultLines,
  parseSolanaInboxReleaseStatus,
  readSolanaClockUnixTimestampSeconds,
  runInboundRedeem,
  runInboundRelease,
  type EvmInboundViews,
  type InboundRedeemSteps,
  type InboundReleaseSteps,
  type InboundTransferState,
} from "../inbound-transfer.js";
import { parseEvmAddress, parseManagerMessageDigestHex32 } from "../types.js";
import { parseTransferVaa } from "../vaa.js";
import { CANTON_TRANSFER_VAA, ETH_TRANSFER_VAA } from "./fixtures/vaas.js";

const NOW_SECONDS = 1_800_000_000n;
const RATE_LIMIT_DURATION_SECONDS = 86_400n;

const notReceived: InboundTransferState = { kind: "NotReceived" };
const notApproved: InboundTransferState = { kind: "NotApproved" };
const queuedUntil: InboundTransferState = {
  kind: "QueuedUntil",
  releaseTimestampSeconds: NOW_SECONDS + 60n,
};
const releasableNow: InboundTransferState = {
  kind: "ReleasableNow",
  releaseAction: {
    kind: "ReleaseQueuedTransfer",
    releaseTimestampSeconds: NOW_SECONDS - 60n,
  },
};
const releasableByExecution: InboundTransferState = {
  kind: "ReleasableNow",
  releaseAction: { kind: "ExecuteApprovedMessage" },
};
const released: InboundTransferState = { kind: "Released" };

describe("classifySolanaInboxReleaseStatus", () => {
  test.each([
    ["no inbox item account", undefined, notReceived],
    ["NotApproved", { kind: "NotApproved" }, notApproved],
    [
      "ReleaseAfter in the future",
      { kind: "ReleaseAfter", releaseTimestampSeconds: NOW_SECONDS + 1n },
      { kind: "QueuedUntil", releaseTimestampSeconds: NOW_SECONDS + 1n },
    ],
    [
      "ReleaseAfter equal to the cluster time (release_inbound accepts it)",
      { kind: "ReleaseAfter", releaseTimestampSeconds: NOW_SECONDS },
      {
        kind: "ReleasableNow",
        releaseAction: {
          kind: "ReleaseQueuedTransfer",
          releaseTimestampSeconds: NOW_SECONDS,
        },
      },
    ],
    [
      "ReleaseAfter in the past",
      { kind: "ReleaseAfter", releaseTimestampSeconds: NOW_SECONDS - 1n },
      {
        kind: "ReleasableNow",
        releaseAction: {
          kind: "ReleaseQueuedTransfer",
          releaseTimestampSeconds: NOW_SECONDS - 1n,
        },
      },
    ],
    ["Released", { kind: "Released" }, released],
  ] as const)("%s", (_caseName, releaseStatus, expected) => {
    expect(
      classifySolanaInboxReleaseStatus(releaseStatus, NOW_SECONDS)
    ).toEqual(expected);
  });
});

describe("parseSolanaInboxReleaseStatus", () => {
  test.each([
    ["notApproved", { notApproved: {} }, { kind: "NotApproved" }],
    [
      "releaseAfter",
      { releaseAfter: { 0: { toString: () => "1800000000" } } },
      { kind: "ReleaseAfter", releaseTimestampSeconds: 1_800_000_000n },
    ],
    ["released", { released: {} }, { kind: "Released" }],
  ] as const)("%s", (_caseName, decoded, expected) => {
    expect(parseSolanaInboxReleaseStatus(decoded)).toEqual(expected);
  });

  test.each([
    ["no variant", {}],
    ["two variants", { notApproved: {}, released: {} }],
    ["unknown variant", { cancelled: {} }],
    ["releaseAfter without a timestamp", { releaseAfter: {} }],
    [
      "releaseAfter with a non-integer timestamp",
      { releaseAfter: { 0: { toString: () => "12.5" } } },
    ],
  ])("rejects %s", (_caseName, decoded) => {
    expect(() => parseSolanaInboxReleaseStatus(decoded as never)).toThrow(
      /release status/
    );
  });
});

describe("readSolanaClockUnixTimestampSeconds", () => {
  function clockBytes(unixTimestampSeconds: bigint, length = 40) {
    const bytes = new Uint8Array(length);
    if (length >= 40)
      new DataView(bytes.buffer).setBigInt64(32, unixTimestampSeconds, true);
    return bytes;
  }

  test("reads unix_timestamp at offset 32", () => {
    expect(readSolanaClockUnixTimestampSeconds(clockBytes(NOW_SECONDS))).toBe(
      NOW_SECONDS
    );
  });

  test.each([[39], [41], [0]])("rejects %d bytes", (length) => {
    expect(() =>
      readSolanaClockUnixTimestampSeconds(new Uint8Array(length))
    ).toThrow(/40 bytes/);
  });

  test("rejects a negative timestamp", () => {
    expect(() => readSolanaClockUnixTimestampSeconds(clockBytes(-1n))).toThrow(
      /negative/
    );
  });
});

describe("classifyEvmInboundViews", () => {
  const queuedAt = NOW_SECONDS - RATE_LIMIT_DURATION_SECONDS;
  test.each([
    [
      "no attestation",
      {
        attestationCount: 0,
        approved: false,
        executed: false,
        queue: { kind: "Empty" },
      },
      NOW_SECONDS,
      notReceived,
    ],
    [
      "1 attestation below a threshold of 2",
      {
        attestationCount: 1,
        approved: false,
        executed: false,
        queue: { kind: "Empty" },
      },
      NOW_SECONDS,
      notApproved,
    ],
    [
      "approved, not executed (threshold lowered after the attestations): executeMsg releases it",
      {
        attestationCount: 1,
        approved: true,
        executed: false,
        queue: { kind: "Empty" },
      },
      NOW_SECONDS,
      releasableByExecution,
    ],
    [
      "executed and queued, release time in the future",
      {
        attestationCount: 1,
        approved: true,
        executed: true,
        queue: {
          kind: "Queued",
          txTimestampSeconds: NOW_SECONDS,
          rateLimitDurationSeconds: RATE_LIMIT_DURATION_SECONDS,
        },
      },
      NOW_SECONDS,
      {
        kind: "QueuedUntil",
        releaseTimestampSeconds: NOW_SECONDS + RATE_LIMIT_DURATION_SECONDS,
      },
    ],
    [
      "executed and queued, block time at duration - 1",
      {
        attestationCount: 1,
        approved: true,
        executed: true,
        queue: {
          kind: "Queued",
          txTimestampSeconds: queuedAt,
          rateLimitDurationSeconds: RATE_LIMIT_DURATION_SECONDS,
        },
      },
      NOW_SECONDS - 1n,
      { kind: "QueuedUntil", releaseTimestampSeconds: NOW_SECONDS },
    ],
    [
      "executed and queued, block time at duration",
      {
        attestationCount: 1,
        approved: true,
        executed: true,
        queue: {
          kind: "Queued",
          txTimestampSeconds: queuedAt,
          rateLimitDurationSeconds: RATE_LIMIT_DURATION_SECONDS,
        },
      },
      NOW_SECONDS,
      {
        kind: "ReleasableNow",
        releaseAction: {
          kind: "ReleaseQueuedTransfer",
          releaseTimestampSeconds: NOW_SECONDS,
        },
      },
    ],
    [
      "executed with an empty queue",
      {
        attestationCount: 1,
        approved: true,
        executed: true,
        queue: { kind: "Empty" },
      },
      NOW_SECONDS,
      released,
    ],
    [
      "executed, queue views revert with NotImplemented",
      {
        attestationCount: 1,
        approved: true,
        executed: true,
        queue: { kind: "NoQueue" },
      },
      NOW_SECONDS,
      released,
    ],
    [
      "executed after a threshold rise (not approved now), empty queue",
      {
        attestationCount: 1,
        approved: false,
        executed: true,
        queue: { kind: "Empty" },
      },
      NOW_SECONDS,
      released,
    ],
  ] as const)("%s", (_caseName, views, blockTimestampSeconds, expected) => {
    expect(
      classifyEvmInboundViews(views as EvmInboundViews, blockTimestampSeconds)
    ).toEqual(expected);
  });

  test.each([
    [
      "queued but not executed",
      {
        attestationCount: 1,
        approved: true,
        executed: false,
        queue: {
          kind: "Queued",
          txTimestampSeconds: NOW_SECONDS,
          rateLimitDurationSeconds: RATE_LIMIT_DURATION_SECONDS,
        },
      },
      /not executed/,
    ],
    [
      "queued with a zero rate limit duration",
      {
        attestationCount: 1,
        approved: true,
        executed: true,
        queue: {
          kind: "Queued",
          txTimestampSeconds: NOW_SECONDS,
          rateLimitDurationSeconds: 0n,
        },
      },
      /duration/,
    ],
  ] as const)("rejects %s", (_caseName, views, message) => {
    expect(() =>
      classifyEvmInboundViews(views as EvmInboundViews, NOW_SECONDS)
    ).toThrow(message);
  });
});

describe("checkEvmReceiptLogsAgreeWithState", () => {
  const manager = parseEvmAddress("0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed");
  const otherContract = "0x2222222222222222222222222222222222222222";
  const digest = parseManagerMessageDigestHex32("ab".repeat(32));
  const otherDigest = parseManagerMessageDigestHex32("cd".repeat(32));
  const QUEUED_TOPIC = id("InboundTransferQueued(bytes32)");
  const REDEEMED_TOPIC = id("TransferRedeemed(bytes32)");
  const ALREADY_EXECUTED_TOPIC = id("MessageAlreadyExecuted(bytes32,bytes32)");

  const queuedLog = (address: string, logDigest: string) => ({
    address,
    topics: [QUEUED_TOPIC],
    data: AbiCoder.defaultAbiCoder().encode(["bytes32"], [`0x${logDigest}`]),
  });
  const redeemedLog = (address: string, logDigest: string) => ({
    address,
    topics: [REDEEMED_TOPIC, `0x${logDigest}`],
    data: "0x",
  });
  const alreadyExecutedLog = {
    address: manager,
    topics: [ALREADY_EXECUTED_TOPIC, `0x${"00".repeat(32)}`, `0x${digest}`],
    data: "0x",
  };

  test.each([
    ["queued log, queued state", [queuedLog(manager, digest)], queuedUntil],
    [
      "queued log, releasable state",
      [queuedLog(manager, digest)],
      releasableNow,
    ],
    [
      "queued log with a lowercase manager address",
      [queuedLog(manager.toLowerCase(), digest)],
      queuedUntil,
    ],
    ["redeemed log, released state", [redeemedLog(manager, digest)], released],
    [
      "only MessageAlreadyExecuted: the views decide",
      [alreadyExecutedLog],
      released,
    ],
    ["no logs: the views decide", [], queuedUntil],
    [
      "a queued event from a non-manager address is ignored",
      [queuedLog(otherContract, digest), redeemedLog(manager, digest)],
      released,
    ],
    [
      "a queued event from a non-manager address with another digest is ignored",
      [queuedLog(otherContract, otherDigest)],
      released,
    ],
  ] as const)("accepts: %s", (_caseName, logs, state) => {
    expect(() =>
      checkEvmReceiptLogsAgreeWithState(logs, manager, digest, state, {
        requireRedeemedLogForReleasedState: false,
      })
    ).not.toThrow();
  });

  test.each([
    [
      "queued log digest mismatch",
      [queuedLog(manager, otherDigest)],
      queuedUntil,
      /digest/,
    ],
    [
      "redeemed log digest mismatch",
      [redeemedLog(manager, otherDigest)],
      released,
      /digest/,
    ],
    [
      "queued log, released state",
      [queuedLog(manager, digest)],
      released,
      /disagree/,
    ],
    [
      "redeemed log, queued state",
      [redeemedLog(manager, digest)],
      queuedUntil,
      /disagree/,
    ],
    [
      "queued and redeemed logs in one receipt",
      [queuedLog(manager, digest), redeemedLog(manager, digest)],
      released,
      /both/,
    ],
    [
      "queued log with malformed data",
      [{ address: manager, topics: [QUEUED_TOPIC], data: "0x1234" }],
      queuedUntil,
      /data/,
    ],
  ] as const)("rejects: %s", (_caseName, logs, state, message) => {
    expect(() =>
      checkEvmReceiptLogsAgreeWithState(logs, manager, digest, state, {
        requireRedeemedLogForReleasedState: false,
      })
    ).toThrow(message);
  });

  test("a matching MessageAlreadyExecuted log (lost executeMsg race) stands in for TransferRedeemed", () => {
    expect(() =>
      checkEvmReceiptLogsAgreeWithState(
        [alreadyExecutedLog],
        manager,
        digest,
        released,
        { requireRedeemedLogForReleasedState: true }
      )
    ).not.toThrow();
  });

  test("a MessageAlreadyExecuted log from the manager with another digest throws", () => {
    const otherDigestLog = {
      ...alreadyExecutedLog,
      topics: [
        alreadyExecutedLog.topics[0],
        alreadyExecutedLog.topics[1],
        `0x${otherDigest}`,
      ],
    };
    expect(() =>
      checkEvmReceiptLogsAgreeWithState(
        [otherDigestLog],
        manager,
        digest,
        released,
        { requireRedeemedLogForReleasedState: false }
      )
    ).toThrow(/MessageAlreadyExecuted log digest/);
  });

  test("a release receipt with a released state needs the TransferRedeemed log", () => {
    expect(() =>
      checkEvmReceiptLogsAgreeWithState([], manager, digest, released, {
        requireRedeemedLogForReleasedState: true,
      })
    ).toThrow(/TransferRedeemed/);
    // The release flow reports a state that is not released; the log check accepts it.
    expect(() =>
      checkEvmReceiptLogsAgreeWithState(
        [queuedLog(manager, digest)],
        manager,
        digest,
        queuedUntil,
        { requireRedeemedLogForReleasedState: true }
      )
    ).not.toThrow();
    expect(() =>
      checkEvmReceiptLogsAgreeWithState(
        [redeemedLog(manager, digest)],
        manager,
        digest,
        released,
        { requireRedeemedLogForReleasedState: true }
      )
    ).not.toThrow();
  });
});

describe("parseTransferVaa managerMessageDigest", () => {
  test.each([
    ["Canton transfer", CANTON_TRANSFER_VAA],
    ["Ethereum transfer", ETH_TRANSFER_VAA],
  ])(
    "%s: keccak256(emitter chain u16 || NttManagerMessage)",
    (_caseName, vaaHex) => {
      const parsed = parseTransferVaa(vaaHex);
      // Wormhole body: 51 fixed bytes; then transceiver prefix 4, two managers 64, u16 length.
      const bodyOffset = 6 + parsed.signatures.length * 66;
      const payloadOffset = bodyOffset + 51;
      const lengthOffset = payloadOffset + 4 + 64;
      const managerPayloadLength =
        (parsed.bytes[lengthOffset] << 8) | parsed.bytes[lengthOffset + 1];
      const managerPayload = parsed.bytes.slice(
        lengthOffset + 2,
        lengthOffset + 2 + managerPayloadLength
      );
      const expected = keccak256(
        concat([toBeHex(parsed.emitterChainId, 2), managerPayload])
      ).slice(2);
      expect(parsed.managerMessageDigest as string).toBe(expected);
      expect(parsed.managerMessageDigest as string).not.toBe(
        parsed.digest as string
      );
    }
  );
});

describe("describeInboundTransferState", () => {
  test.each([
    ["not received", notReceived, /not received/],
    ["not approved", notApproved, /not approved/],
    ["queued", queuedUntil, /queued.*until/],
    ["releasable after the rate limit", releasableNow, /releasable since/],
    ["releasable by execution", releasableByExecution, /approved.*releasable/],
    ["released", released, /^released/],
  ] as const)("%s", (_caseName, state, pattern) => {
    const text = describeInboundTransferState(state);
    expect(text).toMatch(pattern);
    expect(text).not.toContain("redeemed");
  });
});

function fakeRedeemSteps(script: {
  stateBefore: InboundTransferState;
  submit: "confirmed" | "throws";
  stateAfter: InboundTransferState | "throws";
}) {
  const record = { submitCount: 0, afterReadCount: 0 };
  const steps: InboundRedeemSteps = {
    readStateBeforeSubmit: async () => script.stateBefore,
    async submitRedeem(dryRun) {
      if (dryRun) return undefined;
      record.submitCount++;
      if (script.submit === "throws")
        throw new Error("sig-redeem failed on chain");
      return { transactionId: "sig-redeem" };
    },
    async readStateAfterSubmit() {
      record.afterReadCount++;
      if (script.stateAfter === "throws") throw new Error("state read failed");
      return script.stateAfter;
    },
  };
  return { steps, record };
}

describe("runInboundRedeem", () => {
  test.each([
    ["queued", queuedUntil],
    ["releasable now", releasableNow],
    ["approved, not executed", releasableByExecution],
    ["released", released],
  ] as const)(
    "a second redeem on a %s item submits nothing",
    async (_caseName, state) => {
      const { steps, record } = fakeRedeemSteps({
        stateBefore: state,
        submit: "confirmed",
        stateAfter: state,
      });
      expect(await runInboundRedeem(steps, { dryRun: false })).toEqual({
        kind: "nothingSubmitted",
        state,
      });
      expect(record.submitCount).toBe(0);
    }
  );

  test.each([
    ["not received", notReceived],
    ["not approved", notApproved],
  ] as const)("a %s item is submitted", async (_caseName, state) => {
    const { steps, record } = fakeRedeemSteps({
      stateBefore: state,
      submit: "confirmed",
      stateAfter: released,
    });
    expect(await runInboundRedeem(steps, { dryRun: false })).toEqual({
      kind: "submitted",
      transactionId: "sig-redeem",
      state: released,
    });
    expect(record.submitCount).toBe(1);
  });

  test("a confirmed redeem below the attestation threshold reports not approved", async () => {
    const { steps } = fakeRedeemSteps({
      stateBefore: notReceived,
      submit: "confirmed",
      stateAfter: notApproved,
    });
    expect(await runInboundRedeem(steps, { dryRun: false })).toEqual({
      kind: "submitted",
      transactionId: "sig-redeem",
      state: notApproved,
    });
  });

  test("a confirmed redeem that the rate limit queued reports the queued state", async () => {
    const { steps } = fakeRedeemSteps({
      stateBefore: notReceived,
      submit: "confirmed",
      stateAfter: queuedUntil,
    });
    const result = await runInboundRedeem(steps, { dryRun: false });
    expect(result).toEqual({
      kind: "submitted",
      transactionId: "sig-redeem",
      state: queuedUntil,
    });
  });

  test.each([
    ["queued", queuedUntil],
    ["released", released],
    ["releasable now", releasableNow],
  ] as const)(
    "a redeem that lost a race reports the %s inbox state",
    async (_caseName, state) => {
      const { steps, record } = fakeRedeemSteps({
        stateBefore: notReceived,
        submit: "throws",
        stateAfter: state,
      });
      const result = await runInboundRedeem(steps, { dryRun: false });
      expect(result).toEqual({
        kind: "submitError",
        submitErrorText: "sig-redeem failed on chain",
        state,
      });
      expect(record.afterReadCount).toBe(1);
    }
  );

  test.each([
    ["not received", notReceived],
    ["not approved", notApproved],
  ] as const)(
    "a failed redeem with a %s state after it throws the submit error",
    async (_caseName, state) => {
      const { steps } = fakeRedeemSteps({
        stateBefore: notReceived,
        submit: "throws",
        stateAfter: state,
      });
      await expect(runInboundRedeem(steps, { dryRun: false })).rejects.toThrow(
        "sig-redeem failed on chain"
      );
    }
  );

  test("a failed redeem whose state read also fails throws the submit error", async () => {
    const { steps } = fakeRedeemSteps({
      stateBefore: notReceived,
      submit: "throws",
      stateAfter: "throws",
    });
    await expect(runInboundRedeem(steps, { dryRun: false })).rejects.toThrow(
      "sig-redeem failed on chain"
    );
  });

  test("a confirmed redeem whose state read fails throws with the transaction id", async () => {
    const { steps } = fakeRedeemSteps({
      stateBefore: notReceived,
      submit: "confirmed",
      stateAfter: "throws",
    });
    await expect(runInboundRedeem(steps, { dryRun: false })).rejects.toThrow(
      /sig-redeem.*state read failed/
    );
  });

  test("a confirmed redeem with no inbound record after it throws", async () => {
    const { steps } = fakeRedeemSteps({
      stateBefore: notReceived,
      submit: "confirmed",
      stateAfter: notReceived,
    });
    await expect(runInboundRedeem(steps, { dryRun: false })).rejects.toThrow(
      /no record/
    );
  });

  test("a dry run submits nothing and reads no state after", async () => {
    const { steps, record } = fakeRedeemSteps({
      stateBefore: notReceived,
      submit: "confirmed",
      stateAfter: released,
    });
    expect(await runInboundRedeem(steps, { dryRun: true })).toEqual({
      kind: "dryRun",
      state: notReceived,
    });
    expect(record.submitCount).toBe(0);
    expect(record.afterReadCount).toBe(0);
  });
});

function fakeReleaseSteps(script: {
  stateBefore: InboundTransferState;
  paused: boolean;
  submit: "confirmed" | "throws";
  stateAfter: InboundTransferState;
}) {
  const record = { submitCount: 0 };
  const steps: InboundReleaseSteps = {
    readStateBeforeSubmit: async () => script.stateBefore,
    readManagerIsPaused: async () => script.paused,
    async submitRelease(dryRun) {
      if (dryRun) return undefined;
      record.submitCount++;
      if (script.submit === "throws")
        throw new Error("sig-release result unknown");
      return { transactionId: "sig-release" };
    },
    readStateAfterSubmit: async () => script.stateAfter,
  };
  return { steps, record };
}

describe("runInboundRelease", () => {
  test("a releasable item is released", async () => {
    const { steps, record } = fakeReleaseSteps({
      stateBefore: releasableNow,
      paused: false,
      submit: "confirmed",
      stateAfter: released,
    });
    expect(await runInboundRelease(steps, { dryRun: false })).toEqual({
      kind: "submitted",
      transactionId: "sig-release",
      state: released,
    });
    expect(record.submitCount).toBe(1);
  });

  test.each([
    ["before the release time", queuedUntil, /queued/],
    ["on a released item", released, /released/],
    ["on a not approved item", notApproved, /not approved/],
    ["on a not received item", notReceived, /not received/],
  ] as const)(
    "a release %s submits nothing",
    async (_caseName, state, message) => {
      const { steps, record } = fakeReleaseSteps({
        stateBefore: state,
        paused: false,
        submit: "confirmed",
        stateAfter: released,
      });
      const releasing = runInboundRelease(steps, { dryRun: false });
      await expect(releasing).rejects.toThrow(message);
      await expect(releasing).rejects.toThrow(/nothing submitted/);
      expect(record.submitCount).toBe(0);
    }
  );

  test("an approved, not executed item is released", async () => {
    const { steps, record } = fakeReleaseSteps({
      stateBefore: releasableByExecution,
      paused: false,
      submit: "confirmed",
      stateAfter: released,
    });
    expect(await runInboundRelease(steps, { dryRun: false })).toEqual({
      kind: "submitted",
      transactionId: "sig-release",
      state: released,
    });
    expect(record.submitCount).toBe(1);
  });

  test.each([
    ["queued until a later time", queuedUntil],
    ["queued and releasable now", releasableNow],
    ["released", released],
  ] as const)(
    "an executeMsg release that ends %s is an accepted outcome",
    async (_caseName, stateAfter) => {
      const { steps } = fakeReleaseSteps({
        stateBefore: releasableByExecution,
        paused: false,
        submit: "confirmed",
        stateAfter,
      });
      expect(await runInboundRelease(steps, { dryRun: false })).toEqual({
        kind: "submitted",
        transactionId: "sig-release",
        state: stateAfter,
      });
    }
  );

  test.each([
    ["still approved, not executed", releasableByExecution],
    ["not approved", notApproved],
  ] as const)(
    "an executeMsg release that ends %s throws",
    async (_caseName, stateAfter) => {
      const { steps } = fakeReleaseSteps({
        stateBefore: releasableByExecution,
        paused: false,
        submit: "confirmed",
        stateAfter,
      });
      await expect(runInboundRelease(steps, { dryRun: false })).rejects.toThrow(
        /sig-release.*not released/
      );
    }
  );

  test("an executeMsg release with a submit error and a queued state reports the queued state", async () => {
    const { steps } = fakeReleaseSteps({
      stateBefore: releasableByExecution,
      paused: false,
      submit: "throws",
      stateAfter: queuedUntil,
    });
    expect(await runInboundRelease(steps, { dryRun: false })).toEqual({
      kind: "submitError",
      submitErrorText: "sig-release result unknown",
      state: queuedUntil,
    });
  });

  test("a release while the manager is paused is refused", async () => {
    const { steps, record } = fakeReleaseSteps({
      stateBefore: releasableNow,
      paused: true,
      submit: "confirmed",
      stateAfter: released,
    });
    await expect(runInboundRelease(steps, { dryRun: false })).rejects.toThrow(
      /paused.*nothing submitted/
    );
    expect(record.submitCount).toBe(0);
  });

  test.each([
    ["still releasable", releasableNow],
    ["queued", queuedUntil],
    ["not received", notReceived],
  ] as const)(
    "a confirmed release whose result is %s throws",
    async (_caseName, stateAfter) => {
      const { steps } = fakeReleaseSteps({
        stateBefore: releasableNow,
        paused: false,
        submit: "confirmed",
        stateAfter,
      });
      await expect(runInboundRelease(steps, { dryRun: false })).rejects.toThrow(
        /sig-release.*not released/
      );
    }
  );

  test("a release with a submit error and a released state reports released", async () => {
    const { steps } = fakeReleaseSteps({
      stateBefore: releasableNow,
      paused: false,
      submit: "throws",
      stateAfter: released,
    });
    expect(await runInboundRelease(steps, { dryRun: false })).toEqual({
      kind: "submitError",
      submitErrorText: "sig-release result unknown",
      state: released,
    });
  });

  test("a release with a submit error and a releasable state throws the submit error", async () => {
    const { steps } = fakeReleaseSteps({
      stateBefore: releasableNow,
      paused: false,
      submit: "throws",
      stateAfter: releasableNow,
    });
    await expect(runInboundRelease(steps, { dryRun: false })).rejects.toThrow(
      "sig-release result unknown"
    );
  });

  test("a dry run submits nothing", async () => {
    const { steps, record } = fakeReleaseSteps({
      stateBefore: releasableNow,
      paused: false,
      submit: "confirmed",
      stateAfter: released,
    });
    expect(await runInboundRelease(steps, { dryRun: true })).toEqual({
      kind: "dryRun",
      state: releasableNow,
    });
    expect(record.submitCount).toBe(0);
  });
});

describe("checkReleaseChainHasInboundQueue", () => {
  test("Canton release is refused", () => {
    expect(() => checkReleaseChainHasInboundQueue("Canton")).toThrow(
      /Canton.*no inbound queue/
    );
  });
  test.each([["Ethereum"], ["Solana"]] as const)("%s is accepted", (chain) => {
    expect(() => checkReleaseChainHasInboundQueue(chain)).not.toThrow();
  });
});

describe("inboundResultLines", () => {
  const context = {
    operation: "redeem" as const,
    releaseCommandText: "ntt private release --deployment canburn --vaa <hex>",
    releasedQualifierText: "at 1 confirmation",
  };

  test.each([
    [
      "queued",
      { kind: "submitted", transactionId: "tx-1", state: queuedUntil },
    ],
    [
      "releasable",
      { kind: "submitted", transactionId: "tx-1", state: releasableNow },
    ],
    [
      "nothing submitted, queued",
      { kind: "nothingSubmitted", state: queuedUntil },
    ],
  ] as const)(
    "%s: no redeemed text, the release command",
    (_caseName, result) => {
      const text = inboundResultLines(result, context).join("\n");
      expect(text).not.toContain("redeemed");
      expect(text).toContain(context.releaseCommandText);
    }
  );

  test("released: the qualifier, no release command", () => {
    const text = inboundResultLines(
      { kind: "submitted", transactionId: "tx-1", state: released },
      context
    ).join("\n");
    expect(text).toContain("tx-1");
    expect(text).toContain("at 1 confirmation");
    expect(text).not.toContain("ntt private release");
  });

  test("nothing submitted on a released item says so", () => {
    const text = inboundResultLines(
      { kind: "nothingSubmitted", state: released },
      context
    ).join("\n");
    expect(text).toContain("nothing submitted");
  });

  test("a submit error with a known state shows both", () => {
    const text = inboundResultLines(
      {
        kind: "submitError",
        submitErrorText: "tx-2 reverted",
        state: released,
      },
      context
    ).join("\n");
    expect(text).toContain("tx-2 reverted");
    expect(text).toMatch(/released/);
  });
});
