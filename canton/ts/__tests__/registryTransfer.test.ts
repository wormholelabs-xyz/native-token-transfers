// A lock/unlock deployment of a registry's instrument (Canton Coin, for example): the flow service
// names the committed TransferFactory missing, and the factory and the transfer context come from
// the registry of the instrument. The recorded flows are of a token-cip0056 deployment; the tests
// take the factory and the preapprovals out of them and mock the registry.
import {
  UniversalAddress,
  deserialize,
} from "@wormhole-foundation/sdk-definitions";
import { encoding } from "@wormhole-foundation/sdk-base";
import type { Network } from "@wormhole-foundation/sdk-base";
import type { Ntt } from "@wormhole-foundation/sdk-definitions-ntt";
import type { CantonUnsignedTransaction } from "@wormhole-foundation/sdk-canton";
import {
  CantonAddress,
  CantonTokenRegistry,
  REGISTRY_ROUTES,
} from "@wormhole-foundation/sdk-canton";
import { NttAnchorError, register } from "../src/index.js";
import { registryContract } from "./fixtures/blobRewrite.js";
import { SANDBOX } from "./fixtures/sandbox.js";
import {
  SETUP,
  collect,
  copy,
  flowSourceOf,
  mockFetch,
  nttOf,
} from "./helpers.js";

register();

const USER = new CantonAddress(SETUP.user) as never;
const ETHEREUM_RECIPIENT = {
  chain: "Ethereum" as const,
  address: new UniversalAddress("00".repeat(31) + "aa"),
};
const ETHEREUM_PEER_MANAGER = new UniversalAddress(
  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f"
);
const TRANSFER_OPTIONS = {
  queue: false,
  recipientManager: ETHEREUM_PEER_MANAGER,
  nonce: 7,
};
const REGISTRY_PACKAGE = "cd".repeat(32);
const ROGUE = `rogue::1220${"cc".repeat(32)}`;
const cid = (n: number) => `00${n.toString(16).padStart(64, "0")}`;

type FlowBody = {
  disclosures: Array<{
    role: string;
    contractId: string;
    synchronizerId: string;
  }>;
  missing: Array<{ role: string }>;
};

const REGISTRY_ROLES = [
  "committed TransferFactory",
  "custodian TransferPreapproval",
  "recipient TransferPreapproval",
];

/** The recorded flow as the flow service serves it for a registry's instrument */
function withRegistryFactory(recorded: unknown): FlowBody {
  const flow = copy(recorded) as FlowBody;
  const served = flow.disclosures.map((entry) => entry.role);
  flow.disclosures = flow.disclosures.filter(
    (entry) => !REGISTRY_ROLES.includes(entry.role)
  );
  flow.missing = REGISTRY_ROLES.filter((role) => served.includes(role)).map(
    (role) => ({ role })
  );
  return flow;
}

const roleOf = (recorded: unknown, role: string) =>
  (recorded as FlowBody).disclosures.find((entry) => entry.role === role)!;

/** The CoinFactory that the recorded manager commits: here it stands for the factory of a registry */
const COMMITTED_FACTORY = roleOf(
  SANDBOX.lockTransfer.flow,
  "committed TransferFactory"
);
const SYNCHRONIZER = COMMITTED_FACTORY.synchronizerId;
const INSTRUMENT_ADMIN = SETUP.locking.instrumentAdmin;
const CUSTODIAN = SETUP.locking.reserveCustodian;

const factoryContract = (
  overrides: { signatories?: string[]; synchronizerId?: string } = {}
) =>
  registryContract({
    contractId: COMMITTED_FACTORY.contractId,
    templateId: `${REGISTRY_PACKAGE}:Registry.Rules:TransferRules`,
    signatories: overrides.signatories ?? [INSTRUMENT_ADMIN],
    synchronizerId: overrides.synchronizerId ?? SYNCHRONIZER,
  });
const roundContract = () =>
  registryContract({
    contractId: cid(0xf2),
    templateId: `${REGISTRY_PACKAGE}:Registry.Round:OpenRound`,
    signatories: [INSTRUMENT_ADMIN],
    synchronizerId: SYNCHRONIZER,
  });
const CONTEXT_DATA = {
  values: {
    "open-round": { tag: "AV_ContractId", value: cid(0xf2) },
    "transfer-preapproval": { tag: "AV_ContractId", value: cid(0xf3) },
  },
};
const factoryReply = (overrides: Record<string, unknown> = {}) => ({
  factoryId: COMMITTED_FACTORY.contractId,
  transferKind: "direct",
  choiceContext: {
    choiceContextData: CONTEXT_DATA,
    disclosedContracts: [factoryContract(), roundContract()],
  },
  ...overrides,
});

function registryOf(reply: unknown) {
  const { fetchFunction, requests } = mockFetch({
    [REGISTRY_ROUTES.transferFactory]: [{ json: reply }],
  });
  return {
    registry: new CantonTokenRegistry({
      baseUrl: "https://registry.test",
      fetch: fetchFunction,
    }),
    requests,
  };
}

function holdingsLedger(holdings: unknown) {
  return mockFetch({
    "/v2/state/ledger-end": [{ json: { offset: 100 } }],
    "/v2/state/active-contracts": [{ json: holdings }],
  });
}

const lockFlowSource = () =>
  flowSourceOf(
    [
      {
        flowUrl: SANDBOX.lockTransfer.flowUrl,
        flow: withRegistryFactory(SANDBOX.lockTransfer.flow),
      },
    ],
    SANDBOX.managers
  );
const releaseFlowSource = () =>
  flowSourceOf(
    [
      {
        flowUrl: SANDBOX.release.flowUrl,
        flow: withRegistryFactory(SANDBOX.release.flow),
      },
    ],
    SANDBOX.managers
  );

const exerciseOf = (tx: CantonUnsignedTransaction<Network, "Canton">) =>
  (
    tx.transaction.commands[0] as {
      ExerciseCommand: {
        choice: string;
        choiceArgument: Record<string, any>;
      };
    }
  ).ExerciseCommand;

function lockOf(reply: unknown, withRegistry = true) {
  const { fetchFunction } = holdingsLedger(SANDBOX.lockTransfer.holdings);
  const { registry, requests } = registryOf(reply);
  const ntt = nttOf("locking", {
    ledgerFetch: fetchFunction,
    flowSource: lockFlowSource(),
    ...(withRegistry ? { nttOptions: { tokenRegistry: registry } } : {}),
  });
  return {
    requests,
    transactions: () =>
      collect(
        ntt.transfer(
          USER,
          15_000_000_000n,
          ETHEREUM_RECIPIENT,
          TRANSFER_OPTIONS
        )
      ),
  };
}

function attestation(vaaHex: string): Ntt.Attestation {
  return deserialize(
    "Ntt:WormholeTransfer",
    encoding.hex.decode(vaaHex)
  ) as Ntt.Attestation;
}

describe("lock of a registry's instrument", () => {
  it("takes the factory and the transfer context from the registry", async () => {
    const { transactions, requests } = lockOf(factoryReply());
    const [transfer, ...rest] = await transactions();
    expect(rest).toHaveLength(0);
    const recorded = SANDBOX.lockTransfer.envelope as unknown as {
      commandId: string;
      commands: Array<{
        ExerciseCommand: { choiceArgument: Record<string, unknown> };
      }>;
      disclosedContracts: Array<{ contractId: string }>;
    };
    const exercise = exerciseOf(transfer!);
    expect(exercise.choice).toBe("Transfer");
    // The command is the recorded one but for the context of the registry.
    expect(exercise.choiceArgument).toEqual({
      ...recorded.commands[0]!.ExerciseCommand.choiceArgument,
      extraArgs: { context: CONTEXT_DATA, meta: { values: {} } },
    });
    expect(transfer!.transaction.commandId).toBe(recorded.commandId);
    const disclosed = transfer!.transaction.disclosedContracts.map(
      (entry) => entry.contractId
    );
    expect(disclosed).toContain(COMMITTED_FACTORY.contractId);
    expect(disclosed).toContain(cid(0xf2));
    expect(new Set(disclosed).size).toBe(disclosed.length);

    // The registry request describes the lock: the sender's holdings to the reserve custodian.
    expect(requests).toHaveLength(1);
    const body = requests[0]!.body as {
      choiceArguments: {
        expectedAdmin: string;
        transfer: Record<string, any>;
        extraArgs: unknown;
      };
      excludeDebugFields: boolean;
    };
    expect(body.excludeDebugFields).toBe(true);
    expect(body.choiceArguments.expectedAdmin).toBe(INSTRUMENT_ADMIN);
    expect(body.choiceArguments.transfer).toMatchObject({
      sender: SETUP.user,
      receiver: CUSTODIAN,
      amount: "1.5000000000",
      instrumentId: {
        admin: INSTRUMENT_ADMIN,
        id: SETUP.locking.instrumentId,
      },
      inputHoldingCids: exercise.choiceArgument["inputHoldingCids"],
    });
    expect(
      Date.parse(body.choiceArguments.transfer["requestedAt"])
    ).toBeLessThan(Date.now());
    expect(
      Date.parse(body.choiceArguments.transfer["executeBefore"])
    ).toBeGreaterThan(Date.now());
    expect(body.choiceArguments.extraArgs).toEqual({
      context: { values: {} },
      meta: { values: {} },
    });
  });

  it("needs the registry of the instrument", async () => {
    const { transactions, requests } = lockOf(factoryReply(), false);
    await expect(transactions()).rejects.toThrow(
      /the flow service does not serve the TransferFactory .* that the NttManager commits: it is a factory of the registry of sdk-lock-s6 .*; a lock needs that registry \(options\.tokenRegistry or contracts\.ntt\.canton\.tokenRegistryUrl\)/
    );
    expect(requests).toHaveLength(0);
  });

  it("refuses a factory that the manager does not commit", async () => {
    const other = registryContract({
      contractId: cid(0xee),
      templateId: `${REGISTRY_PACKAGE}:Registry.Rules:TransferRules`,
      signatories: [INSTRUMENT_ADMIN],
      synchronizerId: SYNCHRONIZER,
    });
    const { transactions } = lockOf(
      factoryReply({
        factoryId: cid(0xee),
        choiceContext: {
          choiceContextData: CONTEXT_DATA,
          disclosedContracts: [other],
        },
      })
    );
    await expect(transactions()).rejects.toThrow(
      /names the TransferFactory 00.*ee; the NttManager commits/
    );
    await expect(transactions()).rejects.toBeInstanceOf(NttAnchorError);
  });

  it("refuses a factory that is not disclosed, or that the instrument admin does not sign", async () => {
    await expect(
      lockOf(
        factoryReply({
          choiceContext: {
            choiceContextData: CONTEXT_DATA,
            disclosedContracts: [roundContract()],
          },
        })
      ).transactions()
    ).rejects.toThrow(/did not disclose its factory/);
    await expect(
      lockOf(
        factoryReply({
          choiceContext: {
            choiceContextData: CONTEXT_DATA,
            disclosedContracts: [factoryContract({ signatories: [ROGUE] })],
          },
        })
      ).transactions()
    ).rejects.toThrow(/is not signed by the instrument admin/);
  });

  it("refuses a registry contract on another synchronizer", async () => {
    await expect(
      lockOf(
        factoryReply({
          choiceContext: {
            choiceContextData: CONTEXT_DATA,
            disclosedContracts: [
              factoryContract({ synchronizerId: "other::1220bb" }),
            ],
          },
        })
      ).transactions()
    ).rejects.toThrow(
      /The registry contract .* is on synchronizer other::1220bb, the NttManager on/
    );
  });

  it("refuses a transfer that the custodian must accept", async () => {
    await expect(
      lockOf(factoryReply({ transferKind: "offer" })).transactions()
    ).rejects.toThrow(
      /only as an offer that the receiver accepts; a lock needs a transfer that settles in one step: SdkNttCustody-.* needs a transfer preapproval of the instrument/
    );
  });

  it("does not ask the registry when the flow serves the committed factory", async () => {
    const { fetchFunction } = holdingsLedger(SANDBOX.lockTransfer.holdings);
    const { registry, requests } = registryOf(factoryReply());
    const ntt = nttOf("locking", {
      ledgerFetch: fetchFunction,
      nttOptions: { tokenRegistry: registry },
    });
    const txs = await collect(
      ntt.transfer(USER, 15_000_000_000n, ETHEREUM_RECIPIENT, TRANSFER_OPTIONS)
    );
    expect(txs[0]!.transaction).toEqual(SANDBOX.lockTransfer.envelope);
    expect(requests).toHaveLength(0);
  });
});

describe("release of a registry's instrument", () => {
  const releaseFactory = roleOf(
    SANDBOX.release.flow,
    "committed TransferFactory"
  );
  const releaseReply = (overrides: Record<string, unknown> = {}) =>
    factoryReply({
      factoryId: releaseFactory.contractId,
      choiceContext: {
        choiceContextData: CONTEXT_DATA,
        disclosedContracts: [
          registryContract({
            contractId: releaseFactory.contractId,
            templateId: `${REGISTRY_PACKAGE}:Registry.Rules:TransferRules`,
            signatories: [INSTRUMENT_ADMIN],
            synchronizerId: releaseFactory.synchronizerId,
          }),
          roundContract(),
        ],
      },
      ...overrides,
    });

  it("takes the custodian-to-recipient context from the registry", async () => {
    const { registry, requests } = registryOf(releaseReply());
    const ntt = nttOf("locking", {
      flowSource: releaseFlowSource(),
      nttOptions: { tokenRegistry: registry },
    });
    const [release] = await collect(
      ntt.redeem([attestation(SANDBOX.release.vaa)], USER)
    );
    const recorded = SANDBOX.release.envelope as unknown as {
      commandId: string;
      commands: Array<{
        ExerciseCommand: { choiceArgument: Record<string, unknown> };
      }>;
    };
    const exercise = exerciseOf(release!);
    expect(exercise.choice).toBe("Release");
    expect(exercise.choiceArgument).toEqual({
      ...recorded.commands[0]!.ExerciseCommand.choiceArgument,
      extraArgs: { context: CONTEXT_DATA, meta: { values: {} } },
    });
    expect(release!.transaction.commandId).toBe(recorded.commandId);
    const disclosed = release!.transaction.disclosedContracts.map(
      (entry) => entry.contractId
    );
    expect(disclosed).toContain(releaseFactory.contractId);
    expect(disclosed).toContain(cid(0xf2));

    // The request spends the custody holdings that the LockedLedger tracks.
    const tracked = (SANDBOX.release.flow as unknown as FlowBody).disclosures
      .filter((entry) => entry.role.startsWith("tracked custody Holding"))
      .map((entry) => entry.contractId);
    expect(tracked.length).toBeGreaterThan(0);
    const body = requests[0]!.body as {
      choiceArguments: { transfer: Record<string, any> };
    };
    expect(body.choiceArguments.transfer).toMatchObject({
      sender: CUSTODIAN,
      receiver: SETUP.user,
      inputHoldingCids: tracked,
    });
    expect(body.choiceArguments.transfer["amount"]).toMatch(/^\d+\.\d{10}$/);
  });

  it("refuses a release that the recipient must accept, and one without the registry", async () => {
    const { registry } = registryOf(releaseReply({ transferKind: "offer" }));
    await expect(
      collect(
        nttOf("locking", {
          flowSource: releaseFlowSource(),
          nttOptions: { tokenRegistry: registry },
        }).redeem([attestation(SANDBOX.release.vaa)], USER)
      )
    ).rejects.toThrow(
      /a release needs a transfer that settles in one step: SdkUser-.* needs a transfer preapproval of the instrument/
    );
    await expect(
      collect(
        nttOf("locking", { flowSource: releaseFlowSource() }).redeem(
          [attestation(SANDBOX.release.vaa)],
          USER
        )
      )
    ).rejects.toThrow(/a release needs that registry/);
  });
});

describe("flows that do not use a registry factory", () => {
  it("still refuse a flow that cannot supply the committed TransferFactory", async () => {
    // An admin command reads the transfer flow with a list of the roles that it uses; a read of the whole
    // flow by another caller must still fail.
    const { fetchFunction } = holdingsLedger(SANDBOX.lockTransfer.holdings);
    const ntt = nttOf("locking", {
      ledgerFetch: fetchFunction,
      flowSource: lockFlowSource(),
    });
    await expect(ntt.verifiedFlow("transfer", {})).rejects.toThrow(
      /the transfer flow cannot supply: committed TransferFactory/
    );
  });
});
