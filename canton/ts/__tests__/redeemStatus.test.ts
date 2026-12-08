// Redeem status from the ledger: the rejections that prove a VAA digest consumed, and the redeem that
// submits when the served GuardianGovernanceReplayNode records the digest, so the ledger gives the answer.
import { deserialize } from "@wormhole-foundation/sdk-definitions";
import { encoding } from "@wormhole-foundation/sdk-base";
import type { Ntt } from "@wormhole-foundation/sdk-definitions-ntt";
import {
  CORE_PACKAGE_ID,
  CantonAddress,
  CantonLedgerError,
} from "@wormhole-foundation/sdk-canton";
import {
  NttAnchorError,
  acceptedDuplicateOfCommand,
  parseFlowResponse,
  redeemCommandId,
  redeemRejectionProvesDigestConsumed,
  register,
  vaaDigest,
} from "../src/index.js";
import { SANDBOX } from "./fixtures/sandbox.js";
import { SETUP, collect, copy, nttOf, recordedFlowSource } from "./helpers.js";

register();

const USER = new CantonAddress(SETUP.user) as never;

function attestation(vaaHex: string): Ntt.Attestation {
  return deserialize(
    "Ntt:WormholeTransfer",
    encoding.hex.decode(vaaHex)
  ) as Ntt.Attestation;
}

const MINT_VAA = attestation(SANDBOX.mint.vaa);
const MINT_DIGEST = vaaDigest(MINT_VAA.hash);
const RELEASE_VAA = attestation(SANDBOX.release.vaa);
const RELEASE_DIGEST = vaaDigest(RELEASE_VAA.hash);
const RELEASE_BELOW_LEDGER_DIGEST = vaaDigest(
  attestation(SANDBOX.releaseBelowLedger.vaa).hash
);

type RejectionBody = {
  code: string;
  cause: string;
  context: Record<string, string>;
} & Record<string, unknown>;

function ledgerRejection(status: number, body: RejectionBody | string) {
  const text = typeof body === "string" ? body : JSON.stringify(body);
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    json = undefined;
  }
  return new CantonLedgerError(
    "POST",
    "/v2/commands/submit-and-wait-for-transaction",
    status,
    text,
    json as never
  );
}

/** The recorded replay rejection, with an edit */
function replayRejection(edit: (body: RejectionBody) => void = () => {}) {
  const body = JSON.parse(SANDBOX.mintReplayError) as RejectionBody;
  edit(body);
  return ledgerRejection(400, body);
}

/** The recorded duplicate-command rejection, with an edit */
function duplicateRejection(edit: (body: RejectionBody) => void = () => {}) {
  const body = JSON.parse(SANDBOX.mintDuplicateError) as RejectionBody;
  edit(body);
  return ledgerRejection(409, body);
}

describe("acceptedDuplicateOfCommand", () => {
  const MINT_COMMAND_ID = redeemCommandId(MINT_DIGEST);

  it("the recorded accepted duplicate names its completion offset", () => {
    expect(
      acceptedDuplicateOfCommand(duplicateRejection(), MINT_COMMAND_ID)
    ).toEqual({ completionOffset: 1176 });
  });

  it.each([
    ["no completion_offset", undefined],
    ["a completion_offset of 0", "0"],
    ["a completion_offset that is not a number", "1176x"],
  ])("%s: accepted, the offset unknown", (_caseName, offsetText) => {
    const rejection = duplicateRejection((body) => {
      if (offsetText === undefined) delete body.context["completion_offset"];
      else body.context["completion_offset"] = offsetText;
    });
    expect(acceptedDuplicateOfCommand(rejection, MINT_COMMAND_ID)).toEqual({
      completionOffset: undefined,
    });
  });

  it.each([
    [
      "accepted false",
      () =>
        duplicateRejection((body) => {
          body.context["accepted"] = "false";
        }),
      MINT_COMMAND_ID,
    ],
    ["another command id", () => duplicateRejection(), "ntt-private-send-x"],
    [
      "the same body, not from the participant",
      () => new Error(SANDBOX.mintDuplicateError),
      MINT_COMMAND_ID,
    ],
    [
      "SUBMISSION_ALREADY_IN_FLIGHT",
      () =>
        ledgerRejection(409, {
          code: "SUBMISSION_ALREADY_IN_FLIGHT",
          cause: "The submission is already in flight",
          context: {},
        } as unknown as RejectionBody),
      MINT_COMMAND_ID,
    ],
  ] as const)(
    "%s is not an accepted duplicate",
    (_caseName, rejection, commandId) => {
      expect(
        acceptedDuplicateOfCommand(rejection(), commandId)
      ).toBeUndefined();
    }
  );
});

describe("redeemRejectionProvesDigestConsumed", () => {
  it("pins the recorded rejection texts of the replay assertion and the duplicate command id", () => {
    expect(MINT_DIGEST).toBe(
      "646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8"
    );
    const replay = JSON.parse(SANDBOX.mintReplayError) as RejectionBody;
    expect(replay.code).toBe("DAML_FAILURE");
    expect(replay.cause).toBe(
      "Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed"
    );
    expect(replay.context["error_id"]).toBe(
      "UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed"
    );
    expect(replay.context["exercise_trace"]).toMatch(
      /^ {4}in choice 1c9e2ffa:Wormhole\.Core\.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract /
    );
    expect(replay.context["commands"]).toContain(
      `commandId: '${redeemCommandId(MINT_DIGEST)}'`
    );
    const duplicate = JSON.parse(SANDBOX.mintDuplicateError) as RejectionBody;
    expect(duplicate.code).toBe("DUPLICATE_COMMAND");
    expect(duplicate.cause).toBe("Command submission already exists.");
    expect(duplicate.context["accepted"]).toBe("true");
    expect(duplicate.context["changeId"]).toContain(
      `,${redeemCommandId(MINT_DIGEST)},`
    );
  });

  it.each([
    [
      "a Release replay",
      () => SANDBOX.releaseReplayError,
      RELEASE_DIGEST,
      RELEASE_BELOW_LEDGER_DIGEST,
    ],
    [
      "a Release replay above the LockedLedger balance",
      () => SANDBOX.releaseBelowLedger.replayError,
      RELEASE_BELOW_LEDGER_DIGEST,
      RELEASE_DIGEST,
    ],
  ])(
    "pins the recorded rejection of %s: the replay assertion of ConsumeGuardianGovernanceDigest, proof for its digest only",
    (_caseName, recordedBody, digest, otherDigest) => {
      expect(digest).not.toBe(otherDigest);
      const body = JSON.parse(recordedBody()) as RejectionBody;
      expect(body.code).toBe("DAML_FAILURE");
      expect(body.cause).toBe(
        "Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed"
      );
      expect(body.context["error_id"]).toBe(
        "UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed"
      );
      expect(body.context["exercise_trace"]).toMatch(
        /^ {4}in choice 1c9e2ffa:Wormhole\.Core\.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract /
      );
      expect(body.context["commands"]).toContain(
        `commandId: '${redeemCommandId(digest)}'`
      );
      const rejection = ledgerRejection(400, body);
      expect(
        redeemRejectionProvesDigestConsumed(rejection, digest, [
          CORE_PACKAGE_ID,
        ])
      ).toBe(true);
      expect(
        redeemRejectionProvesDigestConsumed(rejection, otherDigest, [
          CORE_PACKAGE_ID,
        ])
      ).toBe(false);
    }
  );

  it.each([
    ["the recorded replay rejection", () => replayRejection()],
    ["the recorded duplicate-command rejection", () => duplicateRejection()],
  ])("%s proves the digest consumed", (_caseName, rejection) => {
    expect(
      redeemRejectionProvesDigestConsumed(rejection(), MINT_DIGEST, [
        CORE_PACKAGE_ID,
      ])
    ).toBe(true);
  });

  it.each([
    [
      "the replay rejection of another digest's command",
      () => replayRejection(),
      RELEASE_DIGEST,
    ],
    [
      "the duplicate rejection of another digest's command",
      () => duplicateRejection(),
      RELEASE_DIGEST,
    ],
    [
      "a duplicate command id whose earlier submission was not accepted",
      () =>
        duplicateRejection((body) => {
          body.context["accepted"] = "false";
        }),
      MINT_DIGEST,
    ],
    [
      "another assertion of the core",
      () =>
        replayRejection((body) => {
          body.cause = body.cause.replace(
            "digest already consumed",
            "replay node does not cover digest"
          );
        }),
      MINT_DIGEST,
    ],
    [
      "the replay text under another error code",
      () =>
        replayRejection((body) => {
          body.code = "INVALID_ARGUMENT";
        }),
      MINT_DIGEST,
    ],
    [
      "a forged-blob rejection that echoes the replay text",
      () =>
        replayRejection((body) => {
          body.code = "DISCLOSED_CONTRACT_AUTHENTICATION_FAILED";
          body.cause = `Contract with 0021e4198c has an invalid argument: digest already consumed`;
          body.context["error_id"] = "DISCLOSED_CONTRACT_AUTHENTICATION_FAILED";
        }),
      MINT_DIGEST,
    ],
    [
      "the replay assertion raised by a package that is not the pinned core",
      () =>
        replayRejection((body) => {
          body.context["exercise_trace"] = body.context[
            "exercise_trace"
          ]!.replace("1c9e2ffa:", "0badc0de:");
        }),
      MINT_DIGEST,
    ],
    [
      "the replay assertion raised outside ConsumeGuardianGovernanceDigest",
      () =>
        replayRejection((body) => {
          body.context["exercise_trace"] = body.context[
            "exercise_trace"
          ]!.replace(
            "Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest",
            "Wormhole.Core.Replay:GuardianGovernanceReplayNode:Split"
          );
        }),
      MINT_DIGEST,
    ],
    [
      "a duplicate whose change id holds the command id only in its party set",
      () =>
        duplicateRejection((body) => {
          body.context["changeId"] =
            `ChangeId(ntt-sdk-test,other-command,Set(x,${redeemCommandId(MINT_DIGEST)},y))`;
        }),
      MINT_DIGEST,
    ],
    [
      "a duplicate whose change id has text after the party set",
      () =>
        duplicateRejection((body) => {
          body.context["changeId"] = `${body.context["changeId"]!}x`;
        }),
      MINT_DIGEST,
    ],
    [
      "a duplicate whose change id holds a longer command id",
      () =>
        duplicateRejection((body) => {
          body.context["changeId"] = body.context["changeId"]!.replace(
            redeemCommandId(MINT_DIGEST),
            `${redeemCommandId(MINT_DIGEST)}0`
          );
        }),
      MINT_DIGEST,
    ],
    [
      "a replay whose commands hold the command id only inside another field",
      () =>
        replayRejection((body) => {
          const commandIdField = `commandId: '${redeemCommandId(MINT_DIGEST)}'`;
          body.context["commands"] = body.context["commands"]!.replace(
            commandIdField,
            "commandId: 'other-command'"
          ).replace("workflowId: }", `workflowId: x${commandIdField}}`);
        }),
      MINT_DIGEST,
    ],
    [
      "a replay whose commands hold two commandId fields",
      () =>
        replayRejection((body) => {
          body.context["commands"] = body.context["commands"]!.replace(
            "workflowId: }",
            "workflowId: , commandId: 'other-command'}"
          );
        }),
      MINT_DIGEST,
    ],
    [
      "the recorded stale-contract rejection",
      () =>
        ledgerRejection(
          SANDBOX.staleRejection.status,
          SANDBOX.staleRejection.body as never
        ),
      MINT_DIGEST,
    ],
    [
      "a body that is not JSON",
      () => ledgerRejection(400, "digest already consumed"),
      MINT_DIGEST,
    ],
  ] as const)("%s does not", (_caseName, rejection, digest) => {
    expect(
      redeemRejectionProvesDigestConsumed(rejection(), digest, [
        CORE_PACKAGE_ID,
      ])
    ).toBe(false);
  });

  it("an error that is not the participant's answer does not, whatever its text", () => {
    const relayed = new Error(SANDBOX.mintReplayError);
    expect(
      redeemRejectionProvesDigestConsumed(relayed, MINT_DIGEST, [
        CORE_PACKAGE_ID,
      ])
    ).toBe(false);
    expect(
      redeemRejectionProvesDigestConsumed(
        { code: "DUPLICATE_COMMAND", body: SANDBOX.mintDuplicateError },
        MINT_DIGEST,
        [CORE_PACKAGE_ID]
      )
    ).toBe(false);
  });

  it("CantonNtt checks against the VAA digest and its pinned core package", () => {
    const burning = nttOf("burning");
    expect(
      burning.redeemRejectionProvesDigestConsumed(replayRejection(), MINT_VAA)
    ).toBe(true);
    expect(
      burning.redeemRejectionProvesDigestConsumed(
        duplicateRejection(),
        MINT_VAA
      )
    ).toBe(true);
    expect(
      nttOf("locking").redeemRejectionProvesDigestConsumed(
        replayRejection(),
        RELEASE_VAA
      )
    ).toBe(false);
    expect(() =>
      burning.redeemRejectionProvesDigestConsumed(
        replayRejection(),
        RELEASE_VAA
      )
    ).toThrow(/The VAA is for manager/);
    const otherCore = nttOf("burning", {
      canton: { corePackageIds: { current: "0badc0de".repeat(8) } },
    });
    expect(
      otherCore.redeemRejectionProvesDigestConsumed(replayRejection(), MINT_VAA)
    ).toBe(false);
  });
});

type FlowBody = { disclosures: Array<Record<string, unknown>> };

function managerNamespaceOf(flow: unknown): string {
  const manager = (flow as FlowBody).disclosures.find(
    (entry) => entry["role"] === "NttManager"
  )!;
  return (manager["createArgument"] as { namespace: string }).namespace;
}

/**
 * The covering GuardianGovernanceReplayNode of the recorded executed flow, moved to the locking manager's namespace
 * with the release digest in place of the first consumed digest. Both edits keep every length.
 */
function lockingReplayNodeRecordingReleaseDigest(): Record<string, unknown> {
  const node = (copy(SANDBOX.executed.after.flow) as FlowBody).disclosures.find(
    (entry) => entry["role"] === "covering GuardianGovernanceReplayNode"
  )!;
  const blob = Buffer.from(node["createdEventBlob"] as string, "base64");
  const replaceOnce = (from: string, to: string) => {
    expect(to.length).toBe(from.length);
    const at = blob.indexOf(Buffer.from(from));
    expect(at).toBeGreaterThanOrEqual(0);
    expect(blob.indexOf(Buffer.from(from), at + 1)).toBe(-1);
    blob.write(to, at, "latin1");
  };
  replaceOnce(
    managerNamespaceOf(SANDBOX.burnTransfer.flow),
    managerNamespaceOf(SANDBOX.lockTransfer.flow)
  );
  replaceOnce(MINT_DIGEST, RELEASE_DIGEST);
  node["createdEventBlob"] = blob.toString("base64");
  return node;
}

/** The recorded release flow with a stale LockedLedger (balance 0, no pot) and the given GuardianGovernanceReplayNode */
function staleReleaseFlow(replayNode?: Record<string, unknown>) {
  const flow = parseFlowResponse(SANDBOX.release.flow, "release");
  const staleLedger = parseFlowResponse(
    SANDBOX.lockTransfer.flow,
    "transfer"
  ).disclosures.find((entry) => entry.role === "LockedLedger")!;
  const releaseFlowNode =
    replayNode === undefined
      ? undefined
      : parseFlowResponse(
          {
            ...(copy(SANDBOX.release.flow) as FlowBody),
            disclosures: [replayNode],
          },
          "release"
        ).disclosures[0]!;
  flow.disclosures = flow.disclosures
    .filter((entry) => entry.role !== "tracked custody Holding 0")
    .map((entry) =>
      entry.role === "LockedLedger"
        ? staleLedger
        : entry.role === "covering GuardianGovernanceReplayNode" &&
            releaseFlowNode
          ? releaseFlowNode
          : entry
    );
  return flow;
}

function sourceServing(releaseFlow: ReturnType<typeof staleReleaseFlow>) {
  const recorded = recordedFlowSource();
  let served = 0;
  return {
    source: {
      flow: async (
        flow: "transfer" | "release" | "mint",
        parameters: Readonly<Record<string, string>>
      ) => {
        if (flow !== "release") return recorded.flow(flow, parameters);
        served++;
        return releaseFlow;
      },
      managers: () => recorded.managers(),
      manager: (managerAddress: string) => recorded.manager(managerAddress),
    },
    served: () => served,
  };
}

describe("redeem when the served GuardianGovernanceReplayNode records the digest", () => {
  it("skips the LockedLedger coverage check and builds the Release, so the ledger answers", async () => {
    const { source, served } = sourceServing(
      staleReleaseFlow(lockingReplayNodeRecordingReleaseDigest())
    );
    const ntt = nttOf("locking", { flowSource: source });
    const [tx] = await collect(ntt.redeem([RELEASE_VAA], USER));
    expect(served()).toBe(1);
    expect(tx!.transaction.commandId).toBe(redeemCommandId(RELEASE_DIGEST));
    expect(tx!.transaction.commandId).toBe(SANDBOX.release.envelope.commandId);
  });

  it("keeps the coverage check when the served GuardianGovernanceReplayNode does not record the digest", async () => {
    const { source, served } = sourceServing(staleReleaseFlow());
    await expect(
      collect(
        nttOf("locking", { flowSource: source }).redeem([RELEASE_VAA], USER)
      )
    ).rejects.toThrow(NttAnchorError);
    expect(served()).toBe(2);
  });
});
