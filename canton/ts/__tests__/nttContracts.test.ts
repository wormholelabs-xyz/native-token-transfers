import {
  createArgumentToJson,
  readCreatedEventBlob,
} from "@wormhole-foundation/sdk-canton";
import {
  LOCKED_LEDGER_LAYOUT,
  NTT_MANAGER_LAYOUT,
  acceptAdminTransferArgument,
  encodeWholeNumberDecimal,
  proposeAdminTransferArgument,
  retractAdminTransferArgument,
  decodeGuardianGovernanceReplayNode,
  replayNodeRecordsDigest,
  setPausedArgument,
  setPeerArgument,
  decodeLockedLedger,
  decodeNttManager,
  decodeTransferResult,
  extraArgs,
  mintArgument,
  releaseArgument,
  transferArgument,
} from "../src/index.js";
import { withNttManagerPendingAdmin } from "./fixtures/blobRewrite.js";
import { SANDBOX } from "./fixtures/sandbox.js";
import { SETUP, copy } from "./helpers.js";

const managerEntries = [
  SANDBOX.burnTransfer.flow,
  SANDBOX.lockTransfer.flow,
].map((flow) => flow.disclosures.find((entry) => entry.role === "NttManager")!);

describe("NttManager layout (ntt 0.14.0)", () => {
  it.each(
    managerEntries.map(
      (entry) => [entry.contractId.slice(0, 12), entry] as const
    )
  )("reads blob %s as the JSON the participant served", (_id, entry) => {
    const fromBlob = createArgumentToJson(
      readCreatedEventBlob(entry.createdEventBlob).createArgument,
      NTT_MANAGER_LAYOUT
    );
    // A blob drops a trailing None; the layout reads it back as null.
    expect(fromBlob).toEqual({ pendingAdmin: null, ...entry.createArgument });
  });

  it("decodes the fields, with peers as a Daml Map of [key, value] pairs", () => {
    const manager = decodeNttManager(managerEntries[1]!.createArgument);
    expect(Array.isArray(managerEntries[1]!.createArgument.peers)).toBe(true);
    expect(manager).toMatchObject({
      managerAddress: SETUP.locking.managerAddress,
      tokenConfig: "LockUnlock",
      tokenDecimals: 10,
      chainId: 75,
      managerId: 1n,
      factory: { tag: "TransferFactoryCid" },
      paused: false,
      configEpoch: 2n,
    });
    expect(manager.pendingAdmin).toBeUndefined();
    expect(manager.peers.get(2)?.decimals).toBe(18);
  });

  it.each([
    ["null (None)", null, undefined],
    ["an absent field (None)", "absent", undefined],
    ["a party (Some)", SETUP.other, SETUP.other],
  ] as const)(
    "decodes pendingAdmin from %s",
    (_case, pendingAdminJson, expected) => {
      const { pendingAdmin: _pendingAdmin, ...payload } = copy(
        managerEntries[0]!.createArgument
      ) as Record<string, unknown>;
      const json =
        pendingAdminJson === "absent"
          ? payload
          : { ...payload, pendingAdmin: pendingAdminJson };
      expect(decodeNttManager(json).pendingAdmin).toBe(expected);
    }
  );

  it.each([
    ["a number", 7],
    ["an object", { tag: "Some", value: "x" }],
    ["a string that is not a party id", "not a party"],
  ])("refuses a pendingAdmin that is %s", (_case, pendingAdminJson) => {
    expect(() =>
      decodeNttManager({
        ...(managerEntries[0]!.createArgument as Record<string, unknown>),
        pendingAdmin: pendingAdminJson,
      })
    ).toThrow(/NttManager.pendingAdmin: /);
  });

  it("reads pendingAdmin None from a blob without the trailing field, and Some from one with it", () => {
    const blob = managerEntries[0]!.createdEventBlob;
    const readPendingAdmin = (managerBlob: string) =>
      decodeNttManager(
        createArgumentToJson(
          readCreatedEventBlob(managerBlob).createArgument,
          NTT_MANAGER_LAYOUT
        )
      ).pendingAdmin;
    expect(readPendingAdmin(blob)).toBeUndefined();
    expect(
      readPendingAdmin(withNttManagerPendingAdmin(blob, SETUP.other))
    ).toBe(SETUP.other);
  });

  it("accepts peers as an object keyed by chain id, and refuses malformed fields", () => {
    const payload = copy(managerEntries[0]!.createArgument) as Record<
      string,
      unknown
    >;
    const pairs = payload["peers"] as Array<[string, unknown]>;
    expect(
      decodeNttManager({
        ...payload,
        peers: Object.fromEntries(pairs),
      }).peers.get(2)
    ).toBeDefined();
    expect(() =>
      decodeNttManager({ ...payload, tokenConfig: "Other" })
    ).toThrow(/unknown value "Other"/);
    expect(() => decodeNttManager({ ...payload, tokenDecimals: "11" })).toThrow(
      /expected 0 to 10, got 11/
    );
    expect(() =>
      decodeNttManager({ ...payload, peers: [pairs[0], pairs[0]] })
    ).toThrow(/appears twice/);
    expect(() =>
      decodeNttManager({
        ...payload,
        managerAddress: { tag: "NttManagerAddress", value: "ab" },
      })
    ).toThrow(/expected 32 bytes/);
    expect(() =>
      decodeNttManager({ ...payload, factory: { tag: "Other", value: "00" } })
    ).toThrow(/unknown constructor/);
    const { configEpoch: _configEpoch, ...withoutEpoch } = payload;
    expect(() => decodeNttManager(withoutEpoch)).toThrow(
      /NttManager.configEpoch/
    );
    expect(() => decodeNttManager({ ...payload, configEpoch: "-1" })).toThrow(
      /NttManager.configEpoch: expected 0 to/
    );
  });
});

describe("LockedLedger layout (ntt 0.14.0)", () => {
  const ledgerOf = (flow: { disclosures: readonly { role: string }[] }) =>
    flow.disclosures.find(
      (entry) => entry.role === "LockedLedger"
    ) as unknown as {
      createdEventBlob: string;
      createArgument: Record<string, unknown>;
    };

  it("reads the balance and the tracked custody holdings from the blob", () => {
    const withPot = ledgerOf(SANDBOX.release.flow);
    const json = createArgumentToJson(
      readCreatedEventBlob(withPot.createdEventBlob).createArgument,
      LOCKED_LEDGER_LAYOUT
    );
    expect(json).toEqual({
      ...withPot.createArgument,
      lastConsolidatedAt: null,
    });
    const ledger = decodeLockedLedger(json);
    expect(ledger.managerAddress).toBe(SETUP.locking.managerAddress);
    expect(ledger.balance).toBe(15_000_000_000n);
    expect(ledger.custodyHoldingCids).toHaveLength(1);
    expect(ledger.custodyHoldingCids[0]).toMatch(/^00[0-9a-f]+$/);
  });

  it("reads a ledger that tracks nothing and was never consolidated: a trailing None the served payload omits", () => {
    const first = ledgerOf(SANDBOX.lockTransfer.flow);
    expect(first.createArgument["custodyHoldingCids"]).toEqual([]);
    expect("lastConsolidatedAt" in first.createArgument).toBe(false);
    const json = createArgumentToJson(
      readCreatedEventBlob(first.createdEventBlob).createArgument,
      LOCKED_LEDGER_LAYOUT
    );
    expect(json).toEqual({ ...first.createArgument, lastConsolidatedAt: null });
    expect(decodeLockedLedger(first.createArgument)).toEqual(
      decodeLockedLedger(json)
    );
    expect(decodeLockedLedger(json).balance).toBe(0n);
  });

  it("refuses a tracked list that is not a list or is past its bound", () => {
    const first = ledgerOf(SANDBOX.lockTransfer.flow);
    expect(() =>
      decodeLockedLedger({
        ...first.createArgument,
        custodyHoldingCids: "00ab",
      })
    ).toThrow(/custodyHoldingCids is not a list/);
    const pastTheBound = Array.from(
      { length: 9 },
      (_, index) => `00${index.toString(16).padStart(2, "0")}`
    );
    expect(() =>
      decodeLockedLedger({
        ...first.createArgument,
        custodyHoldingCids: pastTheBound,
      })
    ).toThrow(/has 9 entries, at most 8/);
  });
});

describe("choice arguments", () => {
  const recorded = (envelope: { commands: readonly unknown[] }) =>
    (
      envelope.commands[0] as {
        ExerciseCommand: { choiceArgument: Record<string, unknown> };
      }
    ).ExerciseCommand.choiceArgument;

  it("builds Transfer with the CLI's fields, expectedManagerAddress and expectedRecipientManagerAddress", () => {
    const argument = recorded(SANDBOX.lockTransfer.envelope);
    expect(Object.keys(argument).sort()).toEqual(
      [
        "user",
        "transceiverEmitterCid",
        "coreStateCid",
        "ledgerCid",
        "recipientChain",
        "recipientAddress",
        "rawAmount",
        "nonce",
        "consistencyLevel",
        "inputHoldingCids",
        "feeAllocation",
        "extraArgs",
        "expectedManagerAddress",
        "expectedRecipientManagerAddress",
      ].sort()
    );
    const rebuilt = transferArgument({
      user: argument["user"] as string,
      transceiverEmitterCid: argument["transceiverEmitterCid"] as string,
      coreStateCid: argument["coreStateCid"] as string,
      ledgerCid: argument["ledgerCid"] as string,
      recipientChain: 2,
      recipientAddress: "00".repeat(31) + "aa",
      rawAmount: 15_000_000_000n,
      nonce: 7,
      consistencyLevel: 0,
      inputHoldingCids: argument["inputHoldingCids"] as string[],
      transferPreapprovalCid: SANDBOX.lockTransfer.flow.disclosures.find(
        (entry) => entry.role === "custodian TransferPreapproval"
      )!.contractId,
      expectedManagerAddress: SETUP.locking.managerAddress,
      expectedRecipientManagerAddress:
        "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
    });
    expect(rebuilt).toEqual(argument);
    expect(() =>
      transferArgument({
        ...(rebuilt as Record<string, unknown>),
        nonce: 2 ** 32,
        rawAmount: 1n,
      } as never)
    ).toThrow(/uint32/);
  });

  it("puts a receiver TransferPreapproval in the token-cip0056 choice context", () => {
    expect(extraArgs()).toEqual({
      context: { values: {} },
      meta: { values: {} },
    });
    const cid = "00" + "ab".repeat(32);
    expect(extraArgs(cid)).toEqual({
      context: {
        values: {
          "token-cip0056.transferPreapprovalCid": {
            tag: "AV_ContractId",
            value: cid,
          },
        },
      },
      meta: { values: {} },
    });
  });

  it("builds Release and Mint as the ledger accepted them", () => {
    const release = recorded(SANDBOX.release.envelope);
    expect(
      releaseArgument({
        executor: release["executor"] as string,
        coreStateCid: release["coreStateCid"] as string,
        replayNodeCid: release["replayNodeCid"] as string,
        vaaBytes: Uint8Array.from(Buffer.from(SANDBOX.release.vaa, "hex")),
        recipient: release["recipient"] as string,
        ledgerCid: release["ledgerCid"] as string,
        transferPreapprovalCid: SANDBOX.release.flow.disclosures.find(
          (entry) => entry.role === "recipient TransferPreapproval"
        )!.contractId,
      })
    ).toEqual(release);
    const mint = recorded(SANDBOX.mint.envelope);
    expect(
      mintArgument({
        executor: mint["executor"] as string,
        coreStateCid: mint["coreStateCid"] as string,
        replayNodeCid: mint["replayNodeCid"] as string,
        vaaBytes: Uint8Array.from(Buffer.from(SANDBOX.mint.vaa, "hex")),
        recipient: mint["recipient"] as string,
        depositPreapprovalCid: mint["depositPreapprovalCid"] as string,
      })
    ).toEqual(mint);
  });

  it("decodes the Transfer result: the WormholeMessage of its nested publish", () => {
    const exercised = SANDBOX.lockTransfer.transaction.events
      .map(
        (event) =>
          (
            event as {
              ExercisedEvent?: { choice: string; exerciseResult: unknown };
            }
          ).ExercisedEvent
      )
      .find((event) => event?.choice === "Transfer")!;
    const message = decodeTransferResult(exercised.exerciseResult);
    expect(message.registrar).toBe(SETUP.guardianGovernance);
    expect(message.nonce).toBe(7);
    expect(message.payload.startsWith("9945ff10")).toBe(true);
  });
});

// The core's GuardianGovernanceReplayNode (getIsExecuted) and the admin layouts

/** Encoders of a serialized Daml-LF Value (lfValue.ts), to build blobs the reader must refuse */
const lf = (() => {
  const varint = (value: number): number[] => {
    const out: number[] = [];
    let rest = value;
    while (rest >= 0x80) {
      out.push((rest & 0x7f) | 0x80);
      rest = Math.floor(rest / 128);
    }
    out.push(rest);
    return out;
  };
  const delimited = (field: number, bytes: number[]): number[] => [
    (field << 3) | 2,
    ...varint(bytes.length),
    ...bytes,
  ];
  const utf8 = (text: string) => [...new TextEncoder().encode(text)];
  const value = {
    unit: () => delimited(1, []),
    int64: (n: number) => [3 << 3, ...varint(n * 2)],
    party: (text: string) => delimited(7, utf8(text)),
    text: (text: string) => delimited(8, utf8(text)),
    variant: (constructor: string, inner: number[]) =>
      delimited(14, [
        ...delimited(1, utf8(constructor)),
        ...delimited(2, inner),
      ]),
    record: (fields: number[][]) =>
      delimited(
        13,
        fields.flatMap((field) => delimited(1, delimited(1, field)))
      ),
    map: (entries: Array<[number[], number[]]>) =>
      delimited(
        12,
        entries.flatMap(([key, entry]) =>
          delimited(1, [...delimited(1, key), ...delimited(2, entry)])
        )
      ),
  };
  return value;
})();

interface GuardianGovernanceReplayNodeInput {
  prefix?: string;
  suffixes?: string[];
  setValue?: number[];
  extraField?: boolean;
  suffixConstructor?: string;
  setFields?: number;
}

function guardianGovernanceReplayNodeBytes(
  input: GuardianGovernanceReplayNodeInput = {}
): Uint8Array {
  const prefix = input.prefix ?? "";
  const set = lf.record([
    lf.map(
      (input.suffixes ?? []).map((suffix) => [
        lf.variant(
          input.suffixConstructor ?? "DigestNibbleSuffix",
          lf.text(suffix)
        ),
        input.setValue ?? lf.unit(),
      ])
    ),
    ...(input.setFields === 2 ? [lf.unit()] : []),
  ]);
  return new Uint8Array(
    lf.record([
      lf.party("gg::1220aa"),
      lf.text("ntt:namespace"),
      lf.variant("DigestNibblePrefix", lf.text(prefix)),
      set,
      ...(input.extraField ? [lf.unit()] : []),
    ])
  );
}

describe("GuardianGovernanceReplayNode layout (wormhole-core 0.15.0)", () => {
  const digest = "7e".repeat(32);

  it("reads the recorded covering node: the redeemed digest is in its consumed set", () => {
    const entry = SANDBOX.executed.after.flow.disclosures.find(
      (disclosure) =>
        disclosure.role === "covering GuardianGovernanceReplayNode"
    )!;
    const node = decodeGuardianGovernanceReplayNode(
      readCreatedEventBlob(entry.createdEventBlob).createArgument
    );
    // The served payload, as the JSON Ledger API writes a Set: {"map": [[key, {}], ...]}.
    const served = entry.createArgument as unknown as {
      namespace: string;
      prefix: { value: string };
      consumed: { map: Array<[{ tag: string; value: string }, unknown]> };
    };
    expect(node.guardianGovernance).toBe(SETUP.guardianGovernance);
    expect(node.namespace).toBe(served.namespace);
    expect(node.prefix).toBe(served.prefix.value);
    expect([...node.consumed].sort()).toEqual(
      served.consumed.map.map(([key]) => key.value).sort()
    );
    const executedDigest = new URL(
      SANDBOX.executed.after.flowUrl,
      "http://x"
    ).searchParams.get("digest")!;
    expect(replayNodeRecordsDigest(node, executedDigest)).toBe(true);
    const before = SANDBOX.executed.before.flow.disclosures.find(
      (disclosure) =>
        disclosure.role === "covering GuardianGovernanceReplayNode"
    )!;
    expect(
      replayNodeRecordsDigest(
        decodeGuardianGovernanceReplayNode(
          readCreatedEventBlob(before.createdEventBlob).createArgument
        ),
        executedDigest
      )
    ).toBe(false);
  });

  it("stores a digest below the node's prefix: the suffix is the rest of the nibbles", () => {
    const node = decodeGuardianGovernanceReplayNode(
      guardianGovernanceReplayNodeBytes({
        prefix: "7e",
        suffixes: ["7e".repeat(31)],
      })
    );
    expect(replayNodeRecordsDigest(node, digest)).toBe(true);
    expect(replayNodeRecordsDigest(node, `7e${"00".repeat(31)}`)).toBe(false);
    expect(() => replayNodeRecordsDigest(node, "ab".repeat(32))).toThrow(
      /prefix "7e" does not cover digest/
    );
    expect(() => replayNodeRecordsDigest(node, "AB".repeat(32))).toThrow(
      /64 lowercase hex/
    );
  });

  it.each<[string, GuardianGovernanceReplayNodeInput, RegExp]>([
    ["an extra field", { extraField: true }, /5 fields, expected 4/],
    ["a Set with two fields", { setFields: 2 }, /Set has 2 fields/],
    [
      "a set value that is not unit",
      { suffixes: ["7e".repeat(32)], setValue: lf.int64(1) },
      /consumed.map\[0\].value is int64, expected unit/,
    ],
    [
      "a suffix of another width",
      { prefix: "7", suffixes: ["7e".repeat(32)] },
      /64 nibbles under a 1-nibble prefix/,
    ],
    [
      "a suffix under another constructor",
      { suffixes: ["7e".repeat(32)], suffixConstructor: "VaaDigest" },
      /constructor VaaDigest, expected DigestNibbleSuffix/,
    ],
    [
      "a repeated suffix",
      { suffixes: ["7e".repeat(32), "7e".repeat(32)] },
      /repeats a suffix/,
    ],
    [
      "uppercase nibbles",
      { suffixes: ["7E".repeat(32)] },
      /not lowercase hex nibbles/,
    ],
    ["a 64-nibble prefix", { prefix: "7e".repeat(32) }, /at most 63/],
  ])("refuses %s", (_name, input, pattern) => {
    expect(() =>
      decodeGuardianGovernanceReplayNode(
        guardianGovernanceReplayNodeBytes(input)
      )
    ).toThrow(pattern);
  });

  it("refuses a value that is not a record, and bytes that are not a Value", () => {
    expect(() =>
      decodeGuardianGovernanceReplayNode(new Uint8Array(lf.text("x")))
    ).toThrow(
      /GuardianGovernanceReplayNode layout: GuardianGovernanceReplayNode is text, expected a record/
    );
    expect(() =>
      decodeGuardianGovernanceReplayNode(new Uint8Array([0xff]))
    ).toThrow(/GuardianGovernanceReplayNode layout/);
  });
});

describe("the admin choice arguments", () => {
  it("builds SetPaused, SetPeer and ProposeAdminTransfer as the ledger accepted them", () => {
    const exercised = (envelope: { commands: readonly unknown[] }) =>
      (
        envelope.commands[0] as {
          ExerciseCommand: { choiceArgument: Record<string, unknown> };
        }
      ).ExerciseCommand.choiceArgument;
    expect(setPausedArgument(true)).toEqual(exercised(SANDBOX.pause.envelope));
    const setPeer = exercised(SANDBOX.setPeerFull.envelope) as {
      transceiverEmitterCid: string;
      coreStateCid: string;
      payer: string;
    };
    expect(
      setPeerArgument({
        chainId: 21,
        peer: {
          managerAddress: "5a".repeat(32),
          transceiverAddress: "5b".repeat(32),
          decimals: 9,
        },
        transceiverEmitterCid: setPeer.transceiverEmitterCid,
        coreStateCid: setPeer.coreStateCid,
        consistencyLevel: 0,
        payer: setPeer.payer,
      })
    ).toEqual(setPeer);
    expect(() =>
      setPeerArgument({
        chainId: 0,
        peer: {
          managerAddress: "5a".repeat(32),
          transceiverAddress: "5b".repeat(32),
          decimals: 9,
        },
        transceiverEmitterCid: setPeer.transceiverEmitterCid,
        coreStateCid: setPeer.coreStateCid,
        consistencyLevel: 0,
        payer: setPeer.payer,
      })
    ).toThrow(/positive uint16/);
    expect(proposeAdminTransferArgument(SETUP.other)).toEqual(
      exercised(SANDBOX.setOwner.envelope)
    );
  });

  it("builds RetractAdminTransfer with no fields, and AcceptAdminTransfer with newAdmin in place of managerCid", () => {
    expect(retractAdminTransferArgument()).toEqual({});
    const ledgerCid = "00" + "cd".repeat(32);
    const factoryCid = "00" + "ef".repeat(32);
    expect(
      acceptAdminTransferArgument({
        newAdmin: SETUP.other,
        ledgerCid,
        vettedFactory: { tag: "TransferFactoryCid", contractId: factoryCid },
      })
    ).toEqual({
      newAdmin: SETUP.other,
      ledgerCid,
      vettedFactory: { tag: "TransferFactoryCid", value: factoryCid },
      extraArgs: extraArgs(),
    });
    expect(
      acceptAdminTransferArgument({
        newAdmin: SETUP.other,
        vettedFactory: { tag: "BurnMintFactoryCid", contractId: factoryCid },
      })
    ).toMatchObject({ ledgerCid: null });
    expect(() =>
      acceptAdminTransferArgument({
        newAdmin: "not a party",
        vettedFactory: { tag: "BurnMintFactoryCid", contractId: factoryCid },
      })
    ).toThrow(/is not a party id/);
  });
});

describe("Transfer.rawAmount as a whole-number Decimal", () => {
  it.each([
    [1n, "1"],
    [15_000_000_000n, "15000000000"],
    // Above the Daml Int range: a Decimal holds it.
    [2n ** 63n, "9223372036854775808"],
    [10n ** 28n - 1n, "9999999999999999999999999999"],
  ])("encodes %s as the Decimal string %s", (rawAmount, expected) => {
    expect(encodeWholeNumberDecimal(rawAmount, "rawAmount")).toBe(expected);
  });

  it.each([
    [-1n, /rawAmount must not be negative, got -1/],
    [10n ** 28n, /rawAmount 10{28} does not fit a Daml Decimal/],
  ])("refuses %s", (rawAmount, expected) => {
    expect(() => encodeWholeNumberDecimal(rawAmount, "rawAmount")).toThrow(
      expected
    );
  });

  it("puts the Decimal string in Transfer, and refuses a zero or negative amount", () => {
    const recordedArgument = (
      SANDBOX.burnTransfer.envelope.commands[0] as {
        ExerciseCommand: { choiceArgument: Record<string, unknown> };
      }
    ).ExerciseCommand.choiceArgument;
    const input = {
      user: recordedArgument["user"] as string,
      transceiverEmitterCid: recordedArgument[
        "transceiverEmitterCid"
      ] as string,
      coreStateCid: recordedArgument["coreStateCid"] as string,
      recipientChain: 2,
      recipientAddress: "00".repeat(31) + "aa",
      rawAmount: 1n,
      nonce: 7,
      consistencyLevel: 0,
      inputHoldingCids: recordedArgument["inputHoldingCids"] as string[],
      expectedManagerAddress: SETUP.burning.managerAddress,
      expectedRecipientManagerAddress: "00".repeat(31) + "bb",
    };
    expect(transferArgument({ ...input, rawAmount: 2n ** 64n })).toMatchObject({
      rawAmount: "18446744073709551616",
    });
    for (const rawAmount of [0n, -1n])
      expect(() => transferArgument({ ...input, rawAmount })).toThrow(
        /rawAmount must be positive/
      );
  });
});
