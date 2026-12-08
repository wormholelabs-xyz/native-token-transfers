// The SDK reads its own manager only (/v1/managers?managerAddress=), and names the preapproval
// contract when the caller knows it, so a flood of other contracts cannot stop it.
import {
  UniversalAddress,
  deserialize,
} from "@wormhole-foundation/sdk-definitions";
import { encoding } from "@wormhole-foundation/sdk-base";
import type { Ntt } from "@wormhole-foundation/sdk-definitions-ntt";
import { CantonAddress } from "@wormhole-foundation/sdk-canton";
import type { NttFlowName, NttFlowSource } from "../src/index.js";
import {
  HttpNttFlowSource,
  NttAnchorError,
  parseFlowResponse,
  NttFlowServiceError,
  StaticNttFlowSource,
  register,
} from "../src/index.js";
import { SANDBOX } from "./fixtures/sandbox.js";
import {
  MANAGERS,
  SETUP,
  collect,
  copy,
  floodedCustodianPreapprovalListSource,
  flowSourceOf,
  mockFetch,
  nttOf,
  recordedFlowSource,
} from "./helpers.js";

register();

const USER = new CantonAddress(SETUP.user) as never;

type ManagersBody = { managers: Array<Record<string, unknown>> };

/** The recorded /v1/managers body plus count other managers */
function managersBodyWithOthers(count: number): ManagersBody {
  const recorded = copy(SANDBOX.managers) as ManagersBody;
  const template = recorded.managers[0]!;
  const others = Array.from({ length: count }, (_, index) => ({
    ...template,
    managerAddress: (index + 1).toString(16).padStart(64, "0"),
  }));
  return { managers: [...others, ...recorded.managers] };
}

/** The recorded /v1/managers entry of one deployment, as the filtered route serves it */
function filteredManagersBody(managerAddress: string): ManagersBody {
  const recorded = copy(SANDBOX.managers) as ManagersBody;
  return {
    managers: recorded.managers.filter(
      (entry) => entry["managerAddress"] === managerAddress
    ),
  };
}

function attestation(vaaHex: string): Ntt.Attestation {
  return deserialize(
    "Ntt:WormholeTransfer",
    encoding.hex.decode(vaaHex)
  ) as Ntt.Attestation;
}

type FlowBody = { disclosures: Array<{ role: string; contractId: string }> };

function recordedRoleContractId(flow: unknown, role: string): string {
  const entry = (flow as FlowBody).disclosures.find(
    (disclosure) => disclosure.role === role
  );
  if (!entry) throw new Error(`the recorded flow has no ${role}`);
  return entry.contractId;
}

/** A flow source that records each flow request and answers it without the preapproval parameter */
function parameterRecordingSource(inner: NttFlowSource): {
  source: NttFlowSource;
  requested: Array<{ flow: NttFlowName; parameters: Record<string, string> }>;
} {
  const requested: Array<{
    flow: NttFlowName;
    parameters: Record<string, string>;
  }> = [];
  return {
    requested,
    source: {
      flow: async (flow, parameters) => {
        requested.push({ flow, parameters: { ...parameters } });
        const { preapproval: _preapproval, ...recordedParameters } = parameters;
        return inner.flow(flow, recordedParameters);
      },
      managers: () => inner.managers(),
      manager: (managerAddress) => inner.manager(managerAddress),
    },
  };
}

describe("HttpNttFlowSource.manager", () => {
  const address = SETUP.burning.managerAddress;

  it("asks for one manager by address", async () => {
    const { fetchFunction, requests } = mockFetch({
      [`/v1/managers?managerAddress=${address}`]: [
        { json: filteredManagersBody(address) },
      ],
    });
    const source = new HttpNttFlowSource({
      baseUrl: "http://flows.test",
      fetch: fetchFunction,
    });
    const manager = await source.manager(address);
    expect(manager?.managerAddress).toBe(address);
    expect(requests.map((request) => request.path)).toEqual([
      `/v1/managers?managerAddress=${address}`,
    ]);
  });

  it.each([
    ["no manager", { managers: [] }, undefined],
    [
      "another address",
      filteredManagersBody(SETUP.locking.managerAddress),
      /another manager/,
    ],
    [
      "two entries",
      {
        managers: [
          ...filteredManagersBody(address).managers,
          ...filteredManagersBody(SETUP.locking.managerAddress).managers,
        ],
      },
      /more than one manager/,
    ],
    ["no managers array", {}, /no managers array/],
  ])("handles a response with %s", async (_name, body, expected) => {
    const { fetchFunction } = mockFetch({
      [`/v1/managers?managerAddress=${address}`]: [{ json: body }],
    });
    const source = new HttpNttFlowSource({
      baseUrl: "http://flows.test",
      fetch: fetchFunction,
    });
    if (expected === undefined) {
      expect(await source.manager(address)).toBeUndefined();
      return;
    }
    await expect(source.manager(address)).rejects.toThrow(expected);
  });

  it("refuses an address that is not 64 lowercase hex characters", async () => {
    const source = new HttpNttFlowSource({ baseUrl: "http://flows.test" });
    await expect(source.manager("AB".repeat(32))).rejects.toThrow(
      /64 lowercase hex/
    );
    await expect(source.manager("ab")).rejects.toThrow(/64 lowercase hex/);
  });

  it("reports over_capacity as not retryable", async () => {
    const { fetchFunction } = mockFetch({
      [`/v1/managers?managerAddress=${address}`]: [
        { status: 503, json: { error: "over_capacity", requestId: "r-2" } },
      ],
    });
    const source = new HttpNttFlowSource({
      baseUrl: "http://flows.test",
      fetch: fetchFunction,
    });
    const error = await source.manager(address).catch((err) => err);
    expect(error).toBeInstanceOf(NttFlowServiceError);
    expect(error.overCapacity).toBe(true);
    expect(error.retryable).toBe(false);
  });
});

describe("StaticNttFlowSource.manager", () => {
  it("answers the manager with that address, or undefined", async () => {
    const source = new StaticNttFlowSource({ flows: [], managers: MANAGERS });
    expect(
      (await source.manager(SETUP.locking.managerAddress))?.managerAddress
    ).toBe(SETUP.locking.managerAddress);
    expect(await source.manager("ee".repeat(32))).toBeUndefined();
  });
});

describe("a flow service that lists more managers than the client cap", () => {
  it.each([513, 1025])(
    "the getters and the flows read only the configured manager with %i other managers",
    async (otherManagerCount) => {
      const address = SETUP.burning.managerAddress;
      const transferQuery = `manager=${address}&omit-preapproval=true`;
      const { fetchFunction, requests } = mockFetch({
        "/v1/managers": [{ json: managersBodyWithOthers(otherManagerCount) }],
        [`/v1/managers?managerAddress=${address}`]: [
          { json: filteredManagersBody(address) },
        ],
        [`/v1/flows/transfer?${transferQuery}`]: [
          { json: SANDBOX.burnTransfer.flow },
        ],
      });
      const ntt = nttOf("burning", {
        flowSource: new HttpNttFlowSource({
          baseUrl: "http://flows.test",
          fetch: fetchFunction,
        }),
      });
      expect(await ntt.getMode()).toBe("burning");
      expect(await ntt.isPaused()).toBe(false);
      expect((await ntt.verifiedManager()).managerAddress).toBe(address);
      expect(requests.map((request) => request.path)).not.toContain(
        "/v1/managers"
      );
    }
  );
});

describe("a named preapproval", () => {
  it("passes the recipient's preapproval contract id to the mint and release flows", async () => {
    const depositPreapproval = recordedRoleContractId(
      SANDBOX.mint.flow,
      "DepositPreapproval"
    );
    const mintSource = parameterRecordingSource(recordedFlowSource());
    const [mint] = await collect(
      nttOf("burning", { flowSource: mintSource.source }).redeem(
        [attestation(SANDBOX.mint.vaa)],
        USER,
        { recipientPreapprovalContractId: depositPreapproval }
      )
    );
    expect(mint!.transaction).toEqual(SANDBOX.mint.envelope);
    expect(
      mintSource.requested.find((request) => request.flow === "mint")
        ?.parameters["preapproval"]
    ).toBe(depositPreapproval);

    const releaseSource = parameterRecordingSource(recordedFlowSource());
    const transferPreapproval = recordedRoleContractId(
      SANDBOX.release.flow,
      "recipient TransferPreapproval"
    );
    await collect(
      nttOf("locking", { flowSource: releaseSource.source }).redeem(
        [attestation(SANDBOX.release.vaa)],
        USER,
        { recipientPreapprovalContractId: transferPreapproval }
      )
    );
    expect(
      releaseSource.requested.find((request) => request.flow === "release")
        ?.parameters["preapproval"]
    ).toBe(transferPreapproval);
  });

  it("passes the custodian's preapproval contract id to the transfer flow", async () => {
    const custodianPreapproval = recordedRoleContractId(
      SANDBOX.lockTransfer.flow,
      "custodian TransferPreapproval"
    );
    const recording = parameterRecordingSource(recordedFlowSource());
    const { fetchFunction } = mockFetch({
      "/v2/state/ledger-end": [{ json: { offset: 100 } }],
      "/v2/state/active-contracts": [{ json: SANDBOX.lockTransfer.holdings }],
    });
    const [transfer] = await collect(
      nttOf("locking", {
        flowSource: recording.source,
        ledgerFetch: fetchFunction,
      }).transfer(
        USER,
        15_000_000_000n,
        {
          chain: "Ethereum",
          address: new UniversalAddress("00".repeat(31) + "aa"),
        },
        {
          queue: false,
          recipientManager: new UniversalAddress(
            "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f"
          ),
          nonce: 7,
          custodianPreapprovalContractId: custodianPreapproval,
        }
      )
    );
    expect(transfer!.transaction).toEqual(SANDBOX.lockTransfer.envelope);
    expect(
      recording.requested
        .filter((request) => request.flow === "transfer")
        .at(-1)?.parameters["preapproval"]
    ).toBe(custodianPreapproval);
  });

  it("sends no preapproval parameter when the caller names none", async () => {
    const recording = parameterRecordingSource(recordedFlowSource());
    await collect(
      nttOf("burning", { flowSource: recording.source }).redeem(
        [attestation(SANDBOX.mint.vaa)],
        USER
      )
    );
    for (const request of recording.requested)
      expect(request.parameters).not.toHaveProperty("preapproval");
  });

  it("refuses a preapproval that is not a contract id", async () => {
    await expect(
      collect(
        nttOf("burning").redeem([attestation(SANDBOX.mint.vaa)], USER, {
          recipientPreapprovalContractId: "not a contract id",
        })
      )
    ).rejects.toThrow(/contract id/i);
  });
});

describe("a flooded custodian TransferPreapproval list (lock/unlock)", () => {
  const ETHEREUM_RECIPIENT = {
    chain: "Ethereum" as const,
    address: new UniversalAddress("00".repeat(31) + "aa"),
  };
  const ETHEREUM_PEER_MANAGER = new UniversalAddress(
    "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f"
  );
  const custodianPreapproval = recordedRoleContractId(
    SANDBOX.lockTransfer.flow,
    "custodian TransferPreapproval"
  );
  const holdings = () =>
    mockFetch({
      "/v2/state/ledger-end": [{ json: { offset: 100 } }],
      "/v2/state/active-contracts": [{ json: SANDBOX.lockTransfer.holdings }],
    }).fetchFunction;

  it("verifyAddresses, verifiedManager and quoteDeliveryPrice omit the preapproval role", async () => {
    const flooded = floodedCustodianPreapprovalListSource(recordedFlowSource());
    const ntt = nttOf("locking", { flowSource: flooded });
    expect(await ntt.verifyAddresses()).toBeNull();
    expect((await ntt.verifiedManager()).managerAddress).toBe(
      SETUP.locking.managerAddress
    );
    expect(
      await ntt.quoteDeliveryPrice("Ethereum", { queue: false })
    ).toBeGreaterThanOrEqual(0n);
    expect(
      flooded.requested.map((parameters) => parameters["omit-preapproval"])
    ).toEqual(["true", "true", "true"]);
  });

  it("transfer names the custodian preapproval of the CantonNtt setting", async () => {
    const flooded = floodedCustodianPreapprovalListSource(recordedFlowSource());
    const [transfer] = await collect(
      nttOf("locking", {
        flowSource: flooded,
        ledgerFetch: holdings(),
        canton: { custodianPreapprovalContractId: custodianPreapproval },
      }).transfer(USER, 15_000_000_000n, ETHEREUM_RECIPIENT, {
        queue: false,
        recipientManager: ETHEREUM_PEER_MANAGER,
        nonce: 7,
      })
    );
    expect(transfer!.transaction).toEqual(SANDBOX.lockTransfer.envelope);
    expect(flooded.requested.at(-1)?.["preapproval"]).toBe(
      custodianPreapproval
    );
  });

  it("transfer without a named custodian preapproval reports over_capacity", async () => {
    const flooded = floodedCustodianPreapprovalListSource(recordedFlowSource());
    const error = await collect(
      nttOf("locking", {
        flowSource: flooded,
        ledgerFetch: holdings(),
      }).transfer(USER, 15_000_000_000n, ETHEREUM_RECIPIENT, {
        queue: false,
        recipientManager: ETHEREUM_PEER_MANAGER,
        nonce: 7,
      })
    ).catch((err) => err);
    expect(error).toBeInstanceOf(NttFlowServiceError);
    expect(error.overCapacity).toBe(true);
  });

  it("refuses a served preapproval other than the named one", async () => {
    await expect(
      collect(
        nttOf("locking", {
          ledgerFetch: holdings(),
          canton: { custodianPreapprovalContractId: `00${"77".repeat(33)}` },
          flowSource: parameterRecordingSource(recordedFlowSource()).source,
        }).transfer(USER, 15_000_000_000n, ETHEREUM_RECIPIENT, {
          queue: false,
          recipientManager: ETHEREUM_PEER_MANAGER,
          nonce: 7,
        })
      )
    ).rejects.toThrow(/serves .* not the named preapproval/);
  });

  it("refuses a custodian preapproval setting that is not a contract id, or on a burning deployment", () => {
    expect(() =>
      nttOf("locking", {
        canton: { custodianPreapprovalContractId: "not a contract id" },
      })
    ).toThrow(/contract id/i);
    expect(() =>
      nttOf("burning", {
        canton: {
          custodianPreapprovalContractId: custodianPreapproval,
          mode: "burning",
        },
      })
    ).toThrow(/burning/);
  });
});

describe("review round 3", () => {
  it("refuses a custodian preapproval setting on a burn/mint manager before the transfer flow, when no mode is configured", async () => {
    const recording = parameterRecordingSource(recordedFlowSource());
    const error = await collect(
      nttOf("burning", {
        flowSource: recording.source,
        canton: { custodianPreapprovalContractId: `00${"66".repeat(33)}` },
      }).transfer(
        USER,
        1_000_000n,
        {
          chain: "Ethereum",
          address: new UniversalAddress("00".repeat(31) + "aa"),
        },
        {
          queue: false,
          recipientManager: new UniversalAddress(
            "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f"
          ),
          nonce: 7,
        }
      )
    ).catch((err) => err);
    expect(error).toBeInstanceOf(NttAnchorError);
    expect(error.message).toMatch(/custodian preapproval .* BurnMint/);
    expect(
      recording.requested.some(
        (request) => request.parameters["preapproval"] !== undefined
      )
    ).toBe(false);
  });

  it("reports a named DepositPreapproval the service cannot see, with what the replay node says of the digest", async () => {
    const named = `00${"44".repeat(33)}`;
    const mintFlow = parseFlowResponse(SANDBOX.mint.flow, "mint");
    const mintWithoutDeposit = {
      ...mintFlow,
      disclosures: mintFlow.disclosures.filter(
        (entry) => entry.role !== "DepositPreapproval"
      ),
      missingRoles: ["DepositPreapproval"],
    };
    const setPeerFlows = flowSourceOf(
      [SANDBOX.executed.before],
      SANDBOX.managers
    );
    const source: NttFlowSource = {
      flow: async (flow, parameters) =>
        flow === "mint"
          ? mintWithoutDeposit
          : setPeerFlows.flow(flow, parameters),
      managers: () => setPeerFlows.managers(),
      manager: (managerAddress) => setPeerFlows.manager(managerAddress),
    };
    const refusal = await collect(
      nttOf("burning", { flowSource: source }).redeem(
        [attestation(SANDBOX.executed.vaa)],
        USER,
        { recipientPreapprovalContractId: named }
      )
    ).catch((err: Error) => err);
    expect(refusal).toBeInstanceOf(Error);
    expect((refusal as Error).message).toMatch(
      new RegExp(
        `^the named DepositPreapproval ${named} is not visible to the flow service \\(archived, a wrong contract id, or not disclosed to guardianGovernance\\); nothing has been submitted; the flow service reports the digest not consumed \\(unverified; the ledger decides on submit\\)$`
      )
    );
  });
});
