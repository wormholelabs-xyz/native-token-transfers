// A core message fee above zero: Transfer and SetPeer execute an allocation of the fee. The
// recorded flows have a fee of zero; the CoreState blob is rewritten to a fee of 5 units. The
// participant and the registry of the fee instrument are mocked.
import { UniversalAddress } from "@wormhole-foundation/sdk-definitions";
import type {
  CantonUnsignedTransaction,
  FetchFunction,
} from "@wormhole-foundation/sdk-canton";
import {
  ALLOCATION_FACTORY_INTERFACE_ID,
  CantonAddress,
  CantonTokenRegistry,
  REGISTRY_ROUTES,
  createArgumentToJson,
  readCreatedEventBlob,
} from "@wormhole-foundation/sdk-canton";
import type { CantonFeeAllocation } from "@wormhole-foundation/sdk-canton-core";
import {
  CORE_STATE_LAYOUT,
  ExtraArgs,
  decodeCoreState,
} from "@wormhole-foundation/sdk-canton-core";
import type { Network } from "@wormhole-foundation/sdk-base";
import { register, transferCommandId } from "../src/index.js";
import { registryContract, withMessageFee } from "./fixtures/blobRewrite.js";
import { SANDBOX } from "./fixtures/sandbox.js";
import { SETUP, flowSourceOf, mockFetch, nttOf } from "./helpers.js";

register();

const FEE = 5;
const FEE_DECIMAL = "0.0000000005";
const USER = new CantonAddress(SETUP.user) as never;
const BURN_ADMIN = SETUP.burning.admin;
const ROGUE = `rogue::1220${"cc".repeat(32)}`;
const ETHEREUM_RECIPIENT = {
  chain: "Ethereum" as const,
  address: new UniversalAddress("00".repeat(31) + "aa"),
};
const ETHEREUM_PEER_MANAGER = new UniversalAddress(
  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f"
);
const REGISTRY_PACKAGE = "cd".repeat(32);
const EMPTY_META = { values: {} };
const cid = (n: number) => `00${n.toString(16).padStart(64, "0")}`;

type FlowBody = {
  disclosures: Array<{
    role: string;
    createdEventBlob: string;
    synchronizerId: string;
  }>;
};

/** The fee terms of the recorded CoreState */
const CORE_STATE = (() => {
  const entry = (
    SANDBOX.burnTransfer.flow as unknown as FlowBody
  ).disclosures.find((disclosure) => disclosure.role === "CoreState")!;
  const state = decodeCoreState(
    createArgumentToJson(
      readCreatedEventBlob(entry.createdEventBlob).createArgument,
      CORE_STATE_LAYOUT
    )
  );
  return { ...state, synchronizerId: entry.synchronizerId };
})();
const SYNCHRONIZER = CORE_STATE.synchronizerId;
const FEE_INSTRUMENT = CORE_STATE.feeInstrument;

const rulesContract = (synchronizerId = SYNCHRONIZER) =>
  registryContract({
    contractId: cid(0xf2),
    templateId: `${REGISTRY_PACKAGE}:Registry.Rules:Rules`,
    signatories: [FEE_INSTRUMENT.admin],
    synchronizerId,
  });
const factoryContract = (signatories = [FEE_INSTRUMENT.admin]) =>
  registryContract({
    contractId: cid(0xf1),
    templateId: `${REGISTRY_PACKAGE}:Registry.Rules:Factory`,
    signatories,
    synchronizerId: SYNCHRONIZER,
  });
const CONTEXT_DATA = {
  values: { rules: { tag: "AV_ContractId", value: cid(0xf2) } },
};
const choiceContext = (disclosedContracts: unknown[] = [rulesContract()]) => ({
  choiceContextData: CONTEXT_DATA,
  disclosedContracts,
});

/** An active Allocation of the fee, as the Allocation interface view shows it */
function allocationEntry(
  contractId: string,
  sender: string,
  overrides: { amount?: string; receiver?: string; signatories?: string[] } = {}
) {
  const allocation = {
    settlement: {
      executor: sender,
      settlementRef: { id: "wormhole-fee-test" },
      requestedAt: "2020-01-01T00:00:00Z",
      allocateBefore: "2999-01-01T00:00:00Z",
      settleBefore: "2999-01-01T00:00:00Z",
      meta: EMPTY_META,
    },
    transferLegId: "wormhole-fee",
    transferLeg: {
      sender,
      receiver: overrides.receiver ?? CORE_STATE.feeRecipient,
      amount: overrides.amount ?? FEE_DECIMAL,
      instrumentId: FEE_INSTRUMENT,
      meta: EMPTY_META,
    },
  };
  return {
    contractEntry: {
      JsActiveContract: {
        createdEvent: {
          contractId,
          templateId: `${REGISTRY_PACKAGE}:Registry.Allocation:Allocation`,
          signatories: overrides.signatories ?? [FEE_INSTRUMENT.admin, sender],
          interfaceViews: [
            {
              interfaceId: `${"ab".repeat(
                32
              )}:Splice.Api.Token.AllocationV1:Allocation`,
              viewValue: { allocation, holdingCids: [], meta: EMPTY_META },
            },
          ],
        },
        synchronizerId: SYNCHRONIZER,
        reassignmentCounter: 0,
      },
    },
  };
}

/** An unlocked holding of the fee instrument */
function feeHoldingEntry(contractId: string, owner: string, amount: string) {
  return {
    contractEntry: {
      JsActiveContract: {
        createdEvent: {
          contractId,
          templateId: `${REGISTRY_PACKAGE}:Registry.Holding:Holding`,
          createdAt: "2020-01-01T00:00:00Z",
          interfaceViews: [
            {
              interfaceId: `${"ab".repeat(
                32
              )}:Splice.Api.Token.HoldingV1:Holding`,
              viewValue: {
                owner,
                instrumentId: FEE_INSTRUMENT,
                amount,
                lock: null,
                meta: EMPTY_META,
              },
            },
          ],
        },
        synchronizerId: SYNCHRONIZER,
        reassignmentCounter: 0,
      },
    },
  };
}

/**
 * A participant that answers an active-contracts request by its filter: the Holding interface, the
 * Allocation interface, or templates (the admin's own contracts). `allocations` is read at each request.
 */
function participant(state: {
  holdings?: unknown[];
  allocations: () => unknown[];
  templates?: unknown;
}) {
  const reads: string[] = [];
  const fetchFunction: FetchFunction = async (url, init) => {
    const path = new URL(url).pathname;
    if (path === "/v2/state/ledger-end")
      return new Response(JSON.stringify({ offset: 100 }));
    if (path !== "/v2/state/active-contracts")
      return new Response(`no reply for ${path}`, { status: 404 });
    const body = JSON.stringify(JSON.parse(init.body as string).eventFormat);
    const kind = body.includes("HoldingV1")
      ? "holdings"
      : body.includes("AllocationV1")
        ? "allocations"
        : "templates";
    reads.push(kind);
    const answer =
      kind === "holdings"
        ? (state.holdings ?? [])
        : kind === "allocations"
          ? state.allocations()
          : (state.templates ?? []);
    return new Response(JSON.stringify(answer));
  };
  return { fetchFunction, reads };
}

function registryOf(replies: Parameters<typeof mockFetch>[0]) {
  const { fetchFunction, requests } = mockFetch(replies);
  return {
    registry: new CantonTokenRegistry({
      baseUrl: "https://registry.test",
      fetch: fetchFunction,
    }),
    requests,
  };
}

const executeRoute = (allocation: string) =>
  REGISTRY_ROUTES.allocationExecuteTransferContext(allocation);

const exerciseOf = (tx: CantonUnsignedTransaction<Network, "Canton">) =>
  (
    tx.transaction.commands[0] as {
      ExerciseCommand: {
        templateId: string;
        contractId: string;
        choice: string;
        choiceArgument: Record<string, any>;
      };
    }
  ).ExerciseCommand;

const burnFlowSource = (fee = FEE) =>
  flowSourceOf(
    [
      {
        flowUrl: SANDBOX.burnTransfer.flowUrl,
        flow:
          fee === 0
            ? SANDBOX.burnTransfer.flow
            : withMessageFee(SANDBOX.burnTransfer.flow, fee),
      },
    ],
    SANDBOX.managers
  );

const TRANSFER_OPTIONS = {
  queue: false,
  recipientManager: ETHEREUM_PEER_MANAGER,
  nonce: 7,
};
const burnHoldings = SANDBOX.burnTransfer.holdings as unknown as unknown[];

async function next<T>(generator: AsyncGenerator<T>): Promise<T> {
  const result = await generator.next();
  if (result.done) throw new Error("the generator has no further transaction");
  return result.value;
}

describe("transfer with a core message fee", () => {
  it("needs a fee registry or an allocation of the caller", async () => {
    const { fetchFunction } = participant({
      holdings: burnHoldings,
      allocations: () => [],
    });
    const ntt = nttOf("burning", {
      ledgerFetch: fetchFunction,
      flowSource: burnFlowSource(),
    });
    await expect(
      next(
        ntt.transfer(USER, 100_000_000n, ETHEREUM_RECIPIENT, TRANSFER_OPTIONS)
      )
    ).rejects.toThrow(
      /the core message fee is 5 \(10\^-10 units of the fee instrument\); a transfer needs an allocation of the fee: configure the registry of the fee instrument/
    );
  });

  it("passes the caller's allocation and discloses its contracts", async () => {
    const { fetchFunction, reads } = participant({
      holdings: burnHoldings,
      allocations: () => [],
    });
    const ntt = nttOf("burning", {
      ledgerFetch: fetchFunction,
      flowSource: burnFlowSource(),
    });
    const feeAllocation: CantonFeeAllocation = {
      allocationContractId: cid(0xa1),
      extraArgs: new ExtraArgs({ context: CONTEXT_DATA, meta: EMPTY_META }),
      disclosedContracts: [rulesContract()],
    };
    const transactions = ntt.transfer(USER, 100_000_000n, ETHEREUM_RECIPIENT, {
      ...TRANSFER_OPTIONS,
      feeAllocation,
    });
    const transfer = await next(transactions);
    expect((await transactions.next()).done).toBe(true);
    expect(exerciseOf(transfer).choice).toBe("Transfer");
    expect(exerciseOf(transfer).choiceArgument["feeAllocation"]).toEqual({
      _1: cid(0xa1),
      _2: { context: CONTEXT_DATA, meta: EMPTY_META },
    });
    expect(
      transfer.transaction.disclosedContracts.map((entry) => entry.contractId)
    ).toContain(cid(0xf2));
    // The fee does not change the command id: a retry is the same command.
    expect(transfer.transaction.commandId).toBe(
      transferCommandId({
        user: SETUP.user,
        manager: SETUP.burning.managerAddress,
        rawAmount: 100_000_000n,
        recipientChainId: 2,
        recipient: "00".repeat(31) + "aa",
        nonce: 7,
      })
    );
    // No allocation is looked for.
    expect(reads).toEqual(["holdings"]);
    await expect(
      next(
        ntt.transfer(USER, 100_000_000n, ETHEREUM_RECIPIENT, {
          ...TRANSFER_OPTIONS,
          feeAllocation: {
            ...feeAllocation,
            disclosedContracts: [rulesContract("other::1220bb")],
          },
        })
      )
    ).rejects.toThrow(
      /Fee contract .* is on synchronizer other::1220bb, the NttManager on/
    );
  });

  it("uses the sender's allocation of the fee, with the registry's context", async () => {
    const { fetchFunction } = participant({
      holdings: burnHoldings,
      allocations: () => [
        // Not usable: another amount, another receiver, not signed by the instrument admin.
        allocationEntry(cid(0xb1), SETUP.user, { amount: "0.0000000006" }),
        allocationEntry(cid(0xb2), SETUP.user, { receiver: ROGUE }),
        allocationEntry(cid(0xb3), SETUP.user, {
          signatories: [SETUP.user, ROGUE],
        }),
        allocationEntry(cid(0xa1), SETUP.user),
      ],
    });
    const { registry, requests } = registryOf({
      [executeRoute(cid(0xa1))]: [{ json: choiceContext() }],
    });
    const ntt = nttOf("burning", {
      ledgerFetch: fetchFunction,
      flowSource: burnFlowSource(),
      nttOptions: { feeRegistry: registry },
    });
    const transactions = ntt.transfer(
      USER,
      100_000_000n,
      ETHEREUM_RECIPIENT,
      TRANSFER_OPTIONS
    );
    const transfer = await next(transactions);
    expect((await transactions.next()).done).toBe(true);
    expect(exerciseOf(transfer).choice).toBe("Transfer");
    expect(exerciseOf(transfer).choiceArgument["feeAllocation"]).toEqual({
      _1: cid(0xa1),
      _2: { context: CONTEXT_DATA, meta: EMPTY_META },
    });
    expect(requests).toHaveLength(1);
  });

  it("first yields the allocation of the fee when the sender has none", async () => {
    let allocated = false;
    const { fetchFunction } = participant({
      holdings: [
        ...burnHoldings,
        feeHoldingEntry(cid(0xc1), SETUP.user, "1.0"),
      ],
      allocations: () =>
        allocated ? [allocationEntry(cid(0xa1), SETUP.user)] : [],
    });
    const { registry, requests } = registryOf({
      [REGISTRY_ROUTES.allocationFactory]: [
        {
          json: {
            factoryId: cid(0xf1),
            choiceContext: choiceContext([factoryContract(), rulesContract()]),
          },
        },
      ],
      [executeRoute(cid(0xa1))]: [{ json: choiceContext() }],
    });
    const ntt = nttOf("burning", {
      ledgerFetch: fetchFunction,
      flowSource: burnFlowSource(),
      canton: { feeInstrument: FEE_INSTRUMENT },
      nttOptions: { feeRegistry: registry },
    });
    const transactions = ntt.transfer(
      USER,
      100_000_000n,
      ETHEREUM_RECIPIENT,
      TRANSFER_OPTIONS
    );
    const allocate = await next(transactions);
    expect(allocate.description).toBe("CantonNtt.allocateFee");
    expect(exerciseOf(allocate)).toMatchObject({
      templateId: ALLOCATION_FACTORY_INTERFACE_ID,
      contractId: cid(0xf1),
      choice: "AllocationFactory_Allocate",
    });
    const argument = exerciseOf(allocate).choiceArgument;
    expect(argument["expectedAdmin"]).toBe(FEE_INSTRUMENT.admin);
    expect(argument["allocation"].transferLeg).toEqual({
      sender: SETUP.user,
      receiver: CORE_STATE.feeRecipient,
      amount: FEE_DECIMAL,
      instrumentId: FEE_INSTRUMENT,
      meta: EMPTY_META,
    });
    expect(argument["allocation"].settlement.executor).toBe(SETUP.user);
    expect(argument["inputHoldingCids"]).toEqual([cid(0xc1)]);
    expect(allocate.transaction.actAs).toEqual([SETUP.user]);
    expect(allocate.transaction.synchronizerId).toBe(SYNCHRONIZER);
    expect(typeof allocate.rebuild).toBe("function");
    // The Transfer is built after the caller submitted the allocation.
    expect(requests).toHaveLength(1);
    allocated = true;
    const transfer = await next(transactions);
    expect(exerciseOf(transfer).choice).toBe("Transfer");
    expect(exerciseOf(transfer).choiceArgument["feeAllocation"]._1).toBe(
      cid(0xa1)
    );
    expect((await transactions.next()).done).toBe(true);
  });

  it("refuses a factory that the instrument admin does not sign, and another fee instrument", async () => {
    const state = {
      holdings: [
        ...burnHoldings,
        feeHoldingEntry(cid(0xc1), SETUP.user, "1.0"),
      ],
      allocations: () => [],
    };
    const { registry } = registryOf({
      [REGISTRY_ROUTES.allocationFactory]: [
        {
          json: {
            factoryId: cid(0xf1),
            choiceContext: choiceContext([
              factoryContract([ROGUE]),
              rulesContract(),
            ]),
          },
        },
      ],
    });
    await expect(
      next(
        nttOf("burning", {
          ledgerFetch: participant(state).fetchFunction,
          flowSource: burnFlowSource(),
          nttOptions: { feeRegistry: registry },
        }).transfer(USER, 100_000_000n, ETHEREUM_RECIPIENT, TRANSFER_OPTIONS)
      )
    ).rejects.toThrow(/is not signed by the instrument admin/);
    await expect(
      next(
        nttOf("burning", {
          ledgerFetch: participant(state).fetchFunction,
          flowSource: burnFlowSource(),
          canton: { feeInstrument: { admin: ROGUE, id: FEE_INSTRUMENT.id } },
          nttOptions: { feeRegistry: registry },
        }).transfer(USER, 100_000_000n, ETHEREUM_RECIPIENT, TRANSFER_OPTIONS)
      )
    ).rejects.toThrow(
      /the CoreState names the fee instrument .* not the configured .* \(admin rogue::/
    );
  });

  it("at fee zero asks no registry and refuses an allocation of the caller", async () => {
    const { fetchFunction, reads } = participant({
      holdings: burnHoldings,
      allocations: () => [],
    });
    const { registry, requests } = registryOf({});
    const ntt = nttOf("burning", {
      ledgerFetch: fetchFunction,
      flowSource: burnFlowSource(0),
      canton: { feeRegistryUrl: "https://unused.test" },
      nttOptions: { feeRegistry: registry },
    });
    const transfer = await next(
      ntt.transfer(USER, 100_000_000n, ETHEREUM_RECIPIENT, TRANSFER_OPTIONS)
    );
    expect(exerciseOf(transfer).choiceArgument["feeAllocation"]).toBeNull();
    expect(requests).toHaveLength(0);
    expect(reads).toEqual(["holdings"]);
    await expect(
      next(
        ntt.transfer(USER, 100_000_000n, ETHEREUM_RECIPIENT, {
          ...TRANSFER_OPTIONS,
          feeAllocation: {
            allocationContractId: cid(0xa1),
            extraArgs: new ExtraArgs({
              context: { values: {} },
              meta: EMPTY_META,
            }),
          },
        })
      )
    ).rejects.toThrow(
      /the core message fee is zero; the core refuses a fee allocation/
    );
  });
});

describe("setPeer with a core message fee", () => {
  const manager = new UniversalAddress("5a".repeat(32));
  const transceiver = new UniversalAddress("5b".repeat(32));

  it("pays the fee of the registration message with the admin's allocation", async () => {
    const { fetchFunction } = participant({
      templates: SANDBOX.setPeerFull.acs,
      allocations: () => [allocationEntry(cid(0xa7), BURN_ADMIN)],
    });
    const { registry } = registryOf({
      [executeRoute(cid(0xa7))]: [{ json: choiceContext() }],
    });
    const ntt = nttOf("burning", {
      ledgerFetch: fetchFunction,
      flowSource: flowSourceOf(
        [
          {
            flowUrl: SANDBOX.setPeerFull.flowUrl,
            flow: withMessageFee(SANDBOX.setPeerFull.flow, FEE),
          },
        ],
        SANDBOX.setPeerFull.managers
      ),
      nttOptions: { adminParty: BURN_ADMIN, feeRegistry: registry },
    });
    const transactions = ntt.setPeerFull("Sui", manager, transceiver, 9);
    const setPeer = await next(transactions);
    expect((await transactions.next()).done).toBe(true);
    expect(exerciseOf(setPeer).choice).toBe("SetPeer");
    expect(exerciseOf(setPeer).choiceArgument["payer"]).toBe(BURN_ADMIN);
    expect(exerciseOf(setPeer).choiceArgument["feeAllocation"]).toEqual({
      _1: cid(0xa7),
      _2: { context: CONTEXT_DATA, meta: EMPTY_META },
    });
    expect(
      setPeer.transaction.disclosedContracts.map((entry) => entry.contractId)
    ).toContain(cid(0xf2));
  });
});
