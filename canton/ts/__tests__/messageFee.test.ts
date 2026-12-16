// A core message fee above zero on the two NTT paths this client builds: Transfer (the sender pays)
// and SetPeer (the admin pays). The fee is paid with a CIP-0056 allocation, found through the fee
// instrument's registry or given by the caller.
import { UniversalAddress } from "@wormhole-foundation/sdk-definitions";
import {
  CantonAddress,
  CantonTokenRegistry,
  createArgumentToJson,
  readCreatedEventBlob,
} from "@wormhole-foundation/sdk-canton";
import type { CantonFeeAllocation } from "@wormhole-foundation/sdk-canton-core";
import {
  CORE_STATE_LAYOUT,
  ExtraArgs,
  decodeCoreState,
  feeAllocationArgument,
} from "@wormhole-foundation/sdk-canton-core";
import { mockRegistryContract } from "./fixtures/registryBlob.js";
import { SANDBOX } from "./fixtures/sandbox.js";
import {
  SETUP,
  collect,
  flowSourceOf,
  mockFetch,
  nttOf,
  withMessageFee,
} from "./helpers.js";

const USER = new CantonAddress(SETUP.user) as never;
const ETHEREUM_RECIPIENT = {
  chain: "Ethereum" as const,
  address: new UniversalAddress("00".repeat(31) + "aa"),
};
const ETHEREUM_PEER_MANAGER = new UniversalAddress(
  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f"
);
const REGISTRY_URL = "https://registry.test";
const FEE = 1;
const cid = (n: number) => `00${n.toString(16).padStart(64, "0")}`;

type FlowEntry = {
  role: string;
  createdEventBlob: string;
  synchronizerId: string;
};

/** The fee terms of a recorded flow's CoreState, from its blob */
function feeTermsOf(flow: unknown) {
  const entry = (flow as { disclosures: FlowEntry[] }).disclosures.find(
    (disclosure) => disclosure.role === "CoreState"
  )!;
  const state = decodeCoreState(
    createArgumentToJson(
      readCreatedEventBlob(entry.createdEventBlob).createArgument,
      CORE_STATE_LAYOUT
    )
  );
  return {
    feeInstrument: state.feeInstrument,
    feeRecipient: state.feeRecipient,
    guardianGovernance: state.guardianGovernance,
    synchronizerId: entry.synchronizerId,
  };
}

const lockFlow = withMessageFee(SANDBOX.lockTransfer.flow, FEE);
const terms = feeTermsOf(lockFlow);

/** An active-contracts entry of an allocation that `sender` funds */
function allocationEntry(
  contractId: string,
  sender: string,
  overrides: { receiver?: string; amount?: string } = {}
) {
  const settleBefore = new Date(Date.now() + 10 * 60_000).toISOString();
  return {
    workflowId: "",
    contractEntry: {
      JsActiveContract: {
        createdEvent: {
          contractId,
          templateId: `${"ab".repeat(32)}:Mock.Allocation:Allocation`,
          signatories: [terms.feeInstrument.admin, sender],
          interfaceViews: [
            {
              interfaceId: `${"cd".repeat(32)}:Splice.Api.Token.AllocationV1:Allocation`,
              viewValue: {
                allocation: {
                  settlement: {
                    executor: sender,
                    settlementRef: { id: "wormhole-fee-test", cid: null },
                    requestedAt: new Date(Date.now() - 60_000).toISOString(),
                    allocateBefore: settleBefore,
                    settleBefore,
                    meta: { values: {} },
                  },
                  transferLegId: "wormhole-fee",
                  transferLeg: {
                    sender,
                    receiver: overrides.receiver ?? terms.feeRecipient,
                    amount: overrides.amount ?? "0.0000000001",
                    instrumentId: terms.feeInstrument,
                    meta: { values: {} },
                  },
                },
              },
            },
          ],
        },
        synchronizerId: terms.synchronizerId,
        reassignmentCounter: 0,
      },
    },
  };
}

/** An active-contracts entry of an unlocked holding of the fee instrument */
function feeHoldingEntry(contractId: string, owner: string, amount: string) {
  return {
    workflowId: "",
    contractEntry: {
      JsActiveContract: {
        createdEvent: {
          contractId,
          templateId: `${"ab".repeat(32)}:Mock.Holding:Holding`,
          interfaceViews: [
            {
              interfaceId: `${"cd".repeat(32)}:Splice.Api.Token.HoldingV1:Holding`,
              viewValue: {
                owner,
                instrumentId: terms.feeInstrument,
                amount,
                lock: null,
                meta: { values: {} },
              },
            },
          ],
        },
        synchronizerId: terms.synchronizerId,
        reassignmentCounter: 0,
      },
    },
  };
}

const REGISTRY_CONTRACT = mockRegistryContract(
  {
    contractId: cid(0x71),
    templateId: `${"ef".repeat(32)}:Mock.Registry:Rules`,
    signatories: [terms.feeInstrument.admin],
  },
  terms.synchronizerId
);
const ALLOCATION_FACTORY = mockRegistryContract(
  {
    contractId: cid(0x72),
    templateId: `${"ef".repeat(32)}:Mock.Registry:AllocationFactory`,
    signatories: [terms.feeInstrument.admin],
  },
  terms.synchronizerId
);
const executeTransferContext = {
  json: {
    choiceContextData: {
      values: { rules: { tag: "AV_ContractId", value: cid(0x71) } },
    },
    disclosedContracts: [REGISTRY_CONTRACT],
  },
};

function registryWith(routes: Parameters<typeof mockFetch>[0]) {
  const { fetchFunction, requests } = mockFetch(routes);
  return {
    registry: new CantonTokenRegistry({
      baseUrl: REGISTRY_URL,
      fetch: fetchFunction,
    }),
    requests,
  };
}

function lockingAtFee(
  ledgerReplies: unknown[],
  options: { flow?: unknown; registry?: CantonTokenRegistry } = {}
) {
  const ledger = mockFetch({
    "/v2/state/ledger-end": ledgerReplies.map(() => ({
      json: { offset: 100 },
    })),
    "/v2/state/active-contracts": ledgerReplies.map((json) => ({ json })),
  });
  return {
    ntt: nttOf("locking", {
      ledgerFetch: ledger.fetchFunction,
      flowSource: flowSourceOf(
        [
          {
            flowUrl: SANDBOX.lockTransfer.flowUrl,
            flow: options.flow ?? lockFlow,
          },
        ],
        SANDBOX.managers
      ),
      ...(options.registry
        ? { nttOptions: { feeRegistry: options.registry } }
        : {}),
    }),
    ledgerRequests: ledger.requests,
  };
}

const transferOptions = (extra: Record<string, unknown> = {}) => ({
  queue: false,
  recipientManager: ETHEREUM_PEER_MANAGER,
  nonce: 7,
  ...extra,
});

function choiceArgumentOf(envelope: { commands: readonly unknown[] }) {
  return (
    envelope.commands[0] as {
      ExerciseCommand: {
        choice: string;
        contractId: string;
        choiceArgument: Record<string, unknown>;
      };
    }
  ).ExerciseCommand;
}

const givenAllocation: CantonFeeAllocation = {
  allocationContractId: cid(0x61),
  extraArgs: new ExtraArgs({ context: { values: {} }, meta: { values: {} } }),
  disclosedContracts: [REGISTRY_CONTRACT],
};

describe("Transfer at a core message fee above zero", () => {
  it("refuses without a fee registry or a fee allocation, before it reads holdings", async () => {
    const { ntt, ledgerRequests } = lockingAtFee([
      SANDBOX.lockTransfer.holdings,
    ]);
    await expect(
      collect(
        ntt.transfer(
          USER,
          15_000_000_000n,
          ETHEREUM_RECIPIENT,
          transferOptions()
        )
      )
    ).rejects.toThrow(
      /the core message fee is 1 .*set CantonNttOptions\.feeRegistry, or pass options\.feeAllocation; nothing has been submitted/
    );
    expect(ledgerRequests).toHaveLength(0);
  });

  it("puts a given allocation in the Transfer and discloses its registry contracts", async () => {
    const { ntt } = lockingAtFee([SANDBOX.lockTransfer.holdings]);
    const txs = await collect(
      ntt.transfer(
        USER,
        15_000_000_000n,
        ETHEREUM_RECIPIENT,
        transferOptions({ feeAllocation: givenAllocation })
      )
    );
    expect(txs).toHaveLength(1);
    const envelope = txs[0]!.transaction;
    expect(choiceArgumentOf(envelope).choiceArgument["feeAllocation"]).toEqual(
      feeAllocationArgument(givenAllocation)
    );
    expect(
      envelope.disclosedContracts.map((contract) => contract.contractId)
    ).toContain(REGISTRY_CONTRACT.contractId);
    // Everything but the fee allocation and its disclosure is the recorded fee-0 Transfer.
    const recorded = SANDBOX.lockTransfer.envelope;
    expect({
      ...choiceArgumentOf(envelope).choiceArgument,
      feeAllocation: null,
    }).toEqual(choiceArgumentOf(recorded).choiceArgument);
  });

  it("finds the sender's allocation through the registry: one Transfer", async () => {
    const { registry, requests } = registryWith({
      [`/registry/allocations/v1/${cid(0x61)}/choice-contexts/execute-transfer`]:
        [executeTransferContext],
    });
    const { ntt } = lockingAtFee(
      [
        [allocationEntry(cid(0x61), SETUP.user)],
        [allocationEntry(cid(0x61), SETUP.user)],
        SANDBOX.lockTransfer.holdings,
      ],
      { registry }
    );
    const txs = await collect(
      ntt.transfer(USER, 15_000_000_000n, ETHEREUM_RECIPIENT, transferOptions())
    );
    expect(txs).toHaveLength(1);
    const feeAllocation = choiceArgumentOf(txs[0]!.transaction).choiceArgument[
      "feeAllocation"
    ] as { _1: string };
    expect(feeAllocation._1).toBe(cid(0x61));
    expect(requests.map((request) => request.path)).toEqual([
      `/registry/allocations/v1/${cid(0x61)}/choice-contexts/execute-transfer`,
    ]);
  });

  it("creates the allocation first when the sender has none: allocate, then Transfer", async () => {
    const { registry, requests } = registryWith({
      "/registry/allocation-instruction/v1/allocation-factory": [
        {
          json: {
            factoryId: ALLOCATION_FACTORY.contractId,
            choiceContext: {
              choiceContextData: { values: {} },
              disclosedContracts: [ALLOCATION_FACTORY],
            },
          },
        },
      ],
      [`/registry/allocations/v1/${cid(0x62)}/choice-contexts/execute-transfer`]:
        [executeTransferContext],
    });
    const { ntt } = lockingAtFee(
      [
        [],
        [feeHoldingEntry(cid(0x51), SETUP.user, "1.0")],
        [allocationEntry(cid(0x62), SETUP.user)],
        SANDBOX.lockTransfer.holdings,
      ],
      { registry }
    );
    const txs = await collect(
      ntt.transfer(USER, 15_000_000_000n, ETHEREUM_RECIPIENT, transferOptions())
    );
    expect(txs).toHaveLength(2);
    const allocate = choiceArgumentOf(txs[0]!.transaction);
    expect(allocate.choice).toBe("AllocationFactory_Allocate");
    expect(allocate.contractId).toBe(ALLOCATION_FACTORY.contractId);
    expect(txs[0]!.transaction.actAs).toEqual([SETUP.user]);
    const transfer = choiceArgumentOf(txs[1]!.transaction);
    expect(transfer.choice).toBe("Transfer");
    expect(
      (transfer.choiceArgument["feeAllocation"] as { _1: string })._1
    ).toBe(cid(0x62));
    expect(requests.map((request) => request.path)).toEqual([
      "/registry/allocation-instruction/v1/allocation-factory",
      `/registry/allocations/v1/${cid(0x62)}/choice-contexts/execute-transfer`,
    ]);
  });

  it.each([
    ["to another receiver", { receiver: SETUP.other }],
    ["of another amount", { amount: "0.0000000002" }],
  ])(
    "skips an allocation %s and asks the registry for a new one",
    async (_case, overrides) => {
      const { registry, requests } = registryWith({
        "/registry/allocation-instruction/v1/allocation-factory": [
          { status: 503, json: {} },
        ],
      });
      const { ntt } = lockingAtFee(
        [
          [allocationEntry(cid(0x63), SETUP.user, overrides)],
          [feeHoldingEntry(cid(0x52), SETUP.user, "1.0")],
        ],
        { registry }
      );
      await expect(
        collect(
          ntt.transfer(
            USER,
            15_000_000_000n,
            ETHEREUM_RECIPIENT,
            transferOptions()
          )
        )
      ).rejects.toThrow(/allocation-factory answered HTTP 503/);
      expect(requests.map((request) => request.path)).toEqual([
        "/registry/allocation-instruction/v1/allocation-factory",
      ]);
    }
  );

  it("refuses a given allocation whose registry contracts are on another synchronizer", async () => {
    const { ntt } = lockingAtFee([SANDBOX.lockTransfer.holdings]);
    const elsewhere: CantonFeeAllocation = {
      ...givenAllocation,
      disclosedContracts: [
        { ...REGISTRY_CONTRACT, synchronizerId: "other::1220aa" },
      ],
    };
    await expect(
      collect(
        ntt.transfer(
          USER,
          15_000_000_000n,
          ETHEREUM_RECIPIENT,
          transferOptions({ feeAllocation: elsewhere })
        )
      )
    ).rejects.toThrow(/synchronizer/);
  });
});

describe("Transfer at a zero message fee", () => {
  it("refuses a given allocation, as the core does", async () => {
    const { ntt } = lockingAtFee([SANDBOX.lockTransfer.holdings], {
      flow: SANDBOX.lockTransfer.flow,
    });
    await expect(
      collect(
        ntt.transfer(
          USER,
          15_000_000_000n,
          ETHEREUM_RECIPIENT,
          transferOptions({ feeAllocation: givenAllocation })
        )
      )
    ).rejects.toThrow(/the core message fee is zero/);
  });

  it("reads no allocation and asks no registry", async () => {
    const { registry, requests } = registryWith({});
    const { ntt, ledgerRequests } = lockingAtFee(
      [SANDBOX.lockTransfer.holdings],
      {
        flow: SANDBOX.lockTransfer.flow,
        registry,
      }
    );
    const txs = await collect(
      ntt.transfer(USER, 15_000_000_000n, ETHEREUM_RECIPIENT, transferOptions())
    );
    expect(txs).toHaveLength(1);
    expect(txs[0]!.transaction).toEqual(SANDBOX.lockTransfer.envelope);
    expect(requests).toHaveLength(0);
    expect(ledgerRequests.map((request) => request.path)).toEqual([
      "/v2/state/ledger-end",
      "/v2/state/active-contracts",
    ]);
  });
});

describe("SetPeer at a core message fee above zero", () => {
  const setPeerFlow = withMessageFee(SANDBOX.setPeerFull.flow, FEE);
  const admin = SETUP.burning.admin;
  const adminAtFee = (
    activeContracts: unknown[],
    registry?: CantonTokenRegistry
  ) => {
    const ledger = mockFetch({
      "/v2/state/ledger-end": activeContracts.map(() => ({
        json: { offset: 100 },
      })),
      "/v2/state/active-contracts": activeContracts.map((json) => ({ json })),
    });
    return nttOf("burning", {
      ledgerFetch: ledger.fetchFunction,
      flowSource: flowSourceOf(
        [{ flowUrl: SANDBOX.setPeerFull.flowUrl, flow: setPeerFlow }],
        SANDBOX.setPeerFull.managers
      ),
      nttOptions: {
        adminParty: admin,
        ...(registry ? { feeRegistry: registry } : {}),
      },
    });
  };
  const sui = new UniversalAddress("5a".repeat(32));
  const suiTransceiver = new UniversalAddress("5b".repeat(32));

  it("refuses without a fee registry", async () => {
    await expect(
      collect(
        adminAtFee([SANDBOX.setPeerFull.acs]).setPeerFull(
          "Sui",
          sui,
          suiTransceiver,
          9
        )
      )
    ).rejects.toThrow(
      /the core message fee is 1 .*set CantonNttOptions\.feeRegistry/
    );
  });

  it("pays from the admin's allocation found through the registry", async () => {
    const { registry } = registryWith({
      [`/registry/allocations/v1/${cid(0x64)}/choice-contexts/execute-transfer`]:
        [executeTransferContext],
    });
    const ntt = adminAtFee(
      [
        [allocationEntry(cid(0x64), admin)],
        SANDBOX.setPeerFull.acs,
        [allocationEntry(cid(0x64), admin)],
      ],
      registry
    );
    const txs = await collect(ntt.setPeerFull("Sui", sui, suiTransceiver, 9));
    expect(txs).toHaveLength(1);
    const setPeer = choiceArgumentOf(txs[0]!.transaction);
    expect(setPeer.choice).toBe("SetPeer");
    expect(setPeer.choiceArgument["payer"]).toBe(admin);
    expect((setPeer.choiceArgument["feeAllocation"] as { _1: string })._1).toBe(
      cid(0x64)
    );
  });
});
