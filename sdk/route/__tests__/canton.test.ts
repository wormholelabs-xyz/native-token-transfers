// The NTT routes with a Canton leg, in both directions. The Canton Ntt, the signer, Wormholescan
// and the participant are mocks; the Canton platform, its addresses and decimals are the real ones.
import { jest } from "@jest/globals";
import {
  Network,
  TransferState,
  UniversalAddress,
  Wormhole,
  amount,
  toUniversal,
} from "@wormhole-foundation/sdk-connect";
import * as routes from "@wormhole-foundation/sdk-connect/routes";
import type { ChainsConfig, Signer } from "@wormhole-foundation/sdk-connect";

import { register as registerDefinitionsNtt } from "@wormhole-foundation/sdk-definitions-ntt";
import { register as registerEvmNtt } from "@wormhole-foundation/sdk-evm-ntt";

registerDefinitionsNtt();
registerEvmNtt();

import { EvmPlatform } from "@wormhole-foundation/sdk-evm";
import { CantonPlatform } from "@wormhole-foundation/sdk-canton";
import { nttManualRoute } from "../src/manual.js";
import { nttExecutorRoute } from "../src/executor/executor.js";
import { NttRoute } from "../src/types.js";

const NAMESPACE = `1220${"ab".repeat(32)}`;
const GG = `guardianGovernance::${NAMESPACE}`;
const CUSTODIAN = `custodian::${NAMESPACE}`;
const ALICE = `alice::${NAMESPACE}`;
const BOB = `bob::${NAMESPACE}`;
const CANTON_TOKEN = `${GG}/wormhole-ntt:${"cd".repeat(32)}`;
const CANTON_MANAGER = "aa".repeat(32);
const CANTON_TRANSCEIVER = "bb".repeat(32);
const SEPOLIA_TOKEN = "0x738141EFf659625F2eAD4feECDfCD94155C67f18";
const SEPOLIA_MANAGER = "0x649fF7B32C2DE771043ea105c4aAb2D724497238";
const SEPOLIA_TRANSCEIVER = "0x06413c42e913327Bc9a08B7C1E362BAE7C0b9598";
const SEPOLIA_RECIPIENT = "0x9b2A3B92b1D86938D3Ed37B0519952C227bA6D09";
const CANTON_SETTINGS: NttRoute.CantonSettings = {
  reserveCustodian: CUSTODIAN,
  flowServiceUrl: "http://flows.test",
  nttPackageIds: { current: "43".repeat(32) },
  corePackageIds: { current: "32".repeat(32) },
  mode: "burning",
};

function config(cantonDecimals?: number): NttRoute.Config {
  return {
    tokens: {
      TestToken: [
        {
          chain: "Canton",
          token: CANTON_TOKEN,
          manager: CANTON_MANAGER,
          transceiver: [{ type: "wormhole", address: CANTON_TRANSCEIVER }],
          ...(cantonDecimals !== undefined
            ? { tokenDecimals: cantonDecimals }
            : {}),
          canton: CANTON_SETTINGS,
        },
        {
          chain: "Sepolia",
          token: SEPOLIA_TOKEN,
          manager: SEPOLIA_MANAGER,
          transceiver: [{ type: "wormhole", address: SEPOLIA_TRANSCEIVER }],
          tokenDecimals: 18,
        },
      ],
    },
  };
}

/** The Canton platform with the NTT token's decimals, as a route user configures it */
class CantonWithDecimals<N extends Network> extends CantonPlatform<N> {
  constructor(network: N, chains?: ChainsConfig<N, "Canton">) {
    super(network, chains, { instrumentDecimals: { [CANTON_TOKEN]: 8 } });
  }
}

const CHAINS = {
  chains: {
    Canton: {
      rpc: "http://participant.test",
      contracts: { coreBridge: GG },
    },
  },
};

function wormholeWith(cantonPlatform: typeof CantonPlatform) {
  return new Wormhole("Testnet", [EvmPlatform, cantonPlatform], CHAINS);
}

interface FakeNtt {
  calls: { method: string; args: unknown[] }[];
  getProtocol: (name: string, contracts: unknown) => Promise<unknown>;
  contracts: unknown[];
}

/** A Canton or EVM Ntt that records its calls; the generators yield one marker transaction */
function fakeNtt(
  options: {
    tokenDecimals?: number;
    approved?: boolean;
    executed?: boolean;
    /** What getMessageId (the Canton Ntt has it) answers */
    messageId?: unknown;
    /** The rejections that redeemRejectionProvesDigestConsumed (the Canton Ntt has it) accepts */
    rejectionsProvingConsumed?: unknown[];
  } = {}
): FakeNtt {
  const calls: FakeNtt["calls"] = [];
  const contracts: unknown[] = [];
  const ntt = {
    ...(options.messageId !== undefined
      ? {
          getMessageId: async (...args: unknown[]) => {
            calls.push({ method: "getMessageId", args });
            return options.messageId;
          },
        }
      : {}),
    ...(options.rejectionsProvingConsumed !== undefined
      ? {
          redeemRejectionProvesDigestConsumed: (...args: unknown[]) => {
            calls.push({ method: "redeemRejectionProvesDigestConsumed", args });
            return options.rejectionsProvingConsumed!.includes(args[0]);
          },
        }
      : {}),
    getTokenDecimals: async () => options.tokenDecimals ?? 8,
    getRateLimitDuration: async () => 0n,
    getCurrentInboundCapacity: async () => 0n,
    getIsApproved: async () => {
      calls.push({ method: "getIsApproved", args: [] });
      return options.approved ?? false;
    },
    getIsExecuted: async () => {
      calls.push({ method: "getIsExecuted", args: [] });
      return options.executed ?? false;
    },
    getInboundQueuedTransfer: async () => null,
    async *transfer(...args: unknown[]) {
      calls.push({ method: "transfer", args });
      yield { description: "transfer" };
    },
    async *redeem(...args: unknown[]) {
      calls.push({ method: "redeem", args });
      yield { description: "redeem" };
    },
  };
  return {
    calls,
    contracts,
    getProtocol: async (name: string, given: unknown) => {
      if (name !== "Ntt") throw new Error(`unexpected protocol ${name}`);
      contracts.push(given);
      return ntt;
    },
  };
}

/** A signer that returns one transaction id per transaction */
function fakeSigner(chain: string, address: string) {
  const signed: unknown[] = [];
  const signer = {
    chain: () => chain,
    address: () => address,
    signAndSend: async (txs: unknown[]) => {
      signed.push(...txs);
      return txs.map((_, index) => `${chain.toLowerCase()}-tx-${index}`);
    },
  } as unknown as Signer;
  return { signer, signed };
}

/** A signer whose submission the ledger rejects */
function rejectingSigner(chain: string, address: string, rejection: Error) {
  return {
    chain: () => chain,
    address: () => address,
    signAndSend: async () => {
      throw rejection;
    },
  } as unknown as Signer;
}

/** A VAA from Sepolia to the Canton party `recipient` (the VAA holds the hash of the party) */
function vaaToCanton(recipient: string) {
  return {
    emitterChain: "Sepolia",
    emitterAddress: toUniversal("Sepolia", SEPOLIA_TRANSCEIVER),
    sequence: 7n,
    payload: {
      sourceNttManager: toUniversal("Sepolia", SEPOLIA_MANAGER),
      nttManagerPayload: {
        payload: {
          recipientChain: "Canton",
          recipientAddress: Wormhole.parseAddress(
            "Canton",
            recipient
          ).toUniversalAddress(),
          trimmedAmount: { amount: 100_000_000n, decimals: 8 },
          sourceToken: toUniversal("Sepolia", SEPOLIA_TOKEN),
        },
      },
    },
  } as never;
}

/** An attested VAA, as the route reads it */
function attestedVaa(from: "Canton" | "Sepolia") {
  return {
    emitterChain: from,
    emitterAddress: { toString: () => "emitter" },
    sequence: 7n,
    payload: { nttManagerPayload: { payload: {} } },
  } as never;
}

describe("Manual route with a Canton leg", () => {
  const wh = wormholeWith(CantonWithDecimals);
  const route = nttManualRoute(config(8));
  const canton = wh.getChain("Canton");
  const sepolia = wh.getChain("Sepolia");

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("offers Canton as a chain and the instrument as a token", async () => {
    expect(route.supportedChains("Testnet")).toEqual(["Canton", "Sepolia"]);
    const tokens = await route.supportedSourceTokens(canton);
    expect(tokens.map((token) => token.address.toString())).toEqual([
      CANTON_TOKEN,
    ]);
    const destinations = await route.supportedDestinationTokens(
      Wormhole.tokenId("Sepolia", SEPOLIA_TOKEN),
      sepolia,
      canton
    );
    expect(destinations.map((token) => token.address.toString())).toEqual([
      CANTON_TOKEN,
    ]);
  });

  async function request(from: "Canton" | "Sepolia", w = wh) {
    const cantonToken = Wormhole.tokenId("Canton", CANTON_TOKEN);
    const sepoliaToken = Wormhole.tokenId("Sepolia", SEPOLIA_TOKEN);
    return routes.RouteTransferRequest.create(w, {
      source: from === "Canton" ? cantonToken : sepoliaToken,
      destination: from === "Canton" ? sepoliaToken : cantonToken,
      ...(from === "Sepolia" ? { sourceDecimals: 18 } : {}),
      ...(from === "Canton" ? { destinationDecimals: 18 } : {}),
    });
  }

  it("Canton -> Sepolia: validates, quotes, and transfers the amount at the manager's decimals with the Canton settings", async () => {
    const req = await request("Canton");
    expect(req.source.decimals).toBe(8);
    const rt = new route(wh);
    const validated = await rt.validate(req, { amount: "1.5" });
    if (!validated.valid) throw validated.error;
    const params = validated.params as NttRoute.ValidatedParams;
    expect(params.normalizedParams.sourceContracts).toMatchObject({
      token: CANTON_TOKEN,
      manager: CANTON_MANAGER,
      tokenDecimals: 8,
      transceiver: { wormhole: CANTON_TRANSCEIVER },
      canton: CANTON_SETTINGS,
    });
    expect(params.normalizedParams.destinationContracts.canton).toBeUndefined();

    const source = fakeNtt();
    const destination = fakeNtt();
    jest
      .spyOn(req.fromChain, "getProtocol")
      .mockImplementation(source.getProtocol as never);
    jest
      .spyOn(req.toChain, "getProtocol")
      .mockImplementation(destination.getProtocol as never);
    const quote = await rt.quote(req, params);
    if (!quote.success) throw quote.error;
    expect(amount.units(quote.sourceToken.amount)).toBe(150_000_000n);
    expect(quote.eta).toBeGreaterThan(0);

    const { signer, signed } = fakeSigner("Canton", ALICE);
    const to = Wormhole.chainAddress("Sepolia", SEPOLIA_RECIPIENT);
    const receipt = await rt.initiate(req, signer, quote, to);
    expect(receipt.state).toBe(TransferState.SourceInitiated);
    expect(receipt.originTxs).toEqual([
      { chain: "Canton", txid: "canton-tx-0" },
    ]);
    expect(signed).toHaveLength(1);
    const [transfer] = source.calls;
    expect(transfer!.method).toBe("transfer");
    const [sender, units, destinationAddress, options] = transfer!.args as [
      { toString(): string },
      bigint,
      unknown,
      unknown,
    ];
    expect(sender.toString()).toBe(ALICE);
    expect(units).toBe(150_000_000n);
    expect(destinationAddress).toBe(to);
    // tokenDecimals: the decimals the route scaled the amount with, which the Canton transfer
    // compares with the NttManager it submits against.
    expect(options).toMatchObject({
      queue: false,
      automatic: false,
      wrapNative: false,
      tokenDecimals: 8,
    });
    // recipientManager: the destination manager the route selected, which the Canton transfer pins.
    const { recipientManager } = options as {
      recipientManager: UniversalAddress;
    };
    expect(recipientManager).toBeInstanceOf(UniversalAddress);
    expect(
      recipientManager.equals(toUniversal("Sepolia", SEPOLIA_MANAGER))
    ).toBe(true);
    // The Canton Ntt got the Canton settings with its contracts.
    expect(source.contracts.at(-1)).toMatchObject({
      ntt: { canton: CANTON_SETTINGS },
    });
    // A transfer out of Canton records no recipient, and the sender party for tracking.
    expect(receipt.params.normalizedParams.recipient).toBeUndefined();
    expect(receipt.params.normalizedParams.sender).toBe(ALICE);
  });

  it("Sepolia -> Canton: records the recipient party, and the redeem names it when the signer is another party", async () => {
    const req = await request("Sepolia");
    expect(req.destination.decimals).toBe(8);
    const rt = new route(wh);
    const validated = await rt.validate(req, { amount: "2" });
    if (!validated.valid) throw validated.error;
    const params = validated.params as NttRoute.ValidatedParams;
    expect(params.normalizedParams.destinationContracts.canton).toEqual(
      CANTON_SETTINGS
    );

    const source = fakeNtt();
    const destination = fakeNtt();
    jest
      .spyOn(req.fromChain, "getProtocol")
      .mockImplementation(source.getProtocol as never);
    jest
      .spyOn(req.toChain, "getProtocol")
      .mockImplementation(destination.getProtocol as never);
    const quote = await rt.quote(req, params);
    if (!quote.success) throw quote.error;
    expect(amount.units(quote.destinationToken.amount)).toBe(200_000_000n);

    const { signer } = fakeSigner("Sepolia", SEPOLIA_RECIPIENT);
    const receipt = await rt.initiate(
      req,
      signer,
      quote,
      Wormhole.chainAddress("Canton", ALICE)
    );
    expect(receipt.params.normalizedParams.recipient).toBe(ALICE);
    expect(receipt.params.normalizedParams.sender).toBeUndefined();

    // The redeem by another party (an executor) carries the recipient.
    const attested = {
      ...receipt,
      state: TransferState.Attested,
      attestation: { id: {} as never, attestation: attestedVaa("Sepolia") },
    } as NttRoute.ManualTransferReceipt;
    const { signer: bobSigner } = fakeSigner("Canton", BOB);
    const completed = await rt.complete(bobSigner, attested);
    expect(completed.state).toBe(TransferState.DestinationInitiated);
    expect(completed.destinationTxs).toEqual([
      { chain: "Canton", txid: "canton-tx-0" },
    ]);
    const [redeem] = destination.calls;
    expect(redeem!.method).toBe("redeem");
    expect((redeem!.args[1] as { toString(): string }).toString()).toBe(BOB);
    expect(redeem!.args[2]).toEqual({ recipient: ALICE });
    expect(destination.contracts.at(-1)).toMatchObject({
      ntt: { manager: CANTON_MANAGER, canton: CANTON_SETTINGS },
    });
  });

  it("an EVM redeem gets no recipient option", async () => {
    const req = await request("Canton");
    const rt = new route(wh);
    const validated = await rt.validate(req, { amount: "1" });
    if (!validated.valid) throw validated.error;
    const destination = fakeNtt();
    jest
      .spyOn(sepolia, "getProtocol")
      .mockImplementation(destination.getProtocol as never);
    const receipt = {
      from: "Canton",
      to: "Sepolia",
      state: TransferState.Attested,
      originTxs: [],
      params: validated.params,
      attestation: { id: {} as never, attestation: attestedVaa("Canton") },
    } as unknown as NttRoute.ManualTransferReceipt;
    await rt.complete(fakeSigner("Sepolia", SEPOLIA_RECIPIENT).signer, receipt);
    expect(destination.calls[0]!.args[2]).toBeUndefined();
  });

  /** A receipt of a transfer from Sepolia into Canton, to ALICE */
  async function receiptIntoCanton(
    state: TransferState,
    extra: Record<string, unknown> = {}
  ) {
    const req = await request("Sepolia");
    const validated = await new route(wh).validate(req, { amount: "1" });
    if (!validated.valid) throw validated.error;
    return {
      from: "Sepolia",
      to: "Canton",
      state,
      originTxs: [{ chain: "Sepolia", txid: "0x01" }],
      params: validated.params,
      attestation: { id: {} as never, attestation: vaaToCanton(ALICE) },
      ...extra,
    } as unknown as NttRoute.ManualTransferReceipt;
  }

  async function trackedStates(receipt: NttRoute.ManualTransferReceipt) {
    const states: TransferState[] = [];
    for await (const update of new route(wh).track(receipt))
      states.push(update.state);
    return states;
  }

  const LEDGER_TX = { chain: "Canton", txid: "1220" + "cd".repeat(32) };

  it.each([
    [
      "an attested transfer",
      TransferState.Attested,
      {},
      [TransferState.Attested],
    ],
    [
      "a redeemed receipt with no destination transaction",
      TransferState.DestinationInitiated,
      {},
      [TransferState.DestinationInitiated],
    ],
    [
      "a redeemed receipt with the committed redeem",
      TransferState.DestinationInitiated,
      { destinationTxs: [LEDGER_TX] },
      [TransferState.DestinationFinalized],
    ],
  ] as const)(
    "tracks %s into Canton on ledger evidence only, not on a forged getIsApproved or getIsExecuted",
    async (_caseName, state, extra, expectedStates) => {
      const destination = fakeNtt({ approved: true, executed: true });
      jest
        .spyOn(canton, "getProtocol")
        .mockImplementation(destination.getProtocol as never);
      expect(
        await trackedStates(await receiptIntoCanton(state, extra))
      ).toEqual(expectedStates);
      expect(
        destination.calls.filter((call) =>
          ["getIsApproved", "getIsExecuted"].includes(call.method)
        )
      ).toEqual([]);
    }
  );

  it.each([
    [
      "an attested transfer that getIsApproved calls approved",
      TransferState.Attested,
    ],
    [
      "a redeemed receipt with no destination transaction",
      TransferState.DestinationInitiated,
    ],
  ] as const)(
    "complete submits the Canton redeem of %s",
    async (_caseName, state) => {
      const destination = fakeNtt({ approved: true, executed: true });
      jest
        .spyOn(canton, "getProtocol")
        .mockImplementation(destination.getProtocol as never);
      const completed = await new route(wh).complete(
        fakeSigner("Canton", ALICE).signer,
        await receiptIntoCanton(state)
      );
      expect(destination.calls.map((call) => call.method)).toEqual(["redeem"]);
      expect(completed.state).toBe(TransferState.DestinationInitiated);
      expect(completed.finalizedBy).toBeUndefined();
      expect(completed.destinationTxs).toEqual([
        { chain: "Canton", txid: "canton-tx-0" },
      ]);
    }
  );

  it("complete returns a receipt with the committed Canton redeem as it is", async () => {
    const destination = fakeNtt();
    jest
      .spyOn(canton, "getProtocol")
      .mockImplementation(destination.getProtocol as never);
    const redeemed = await receiptIntoCanton(
      TransferState.DestinationInitiated,
      {
        destinationTxs: [LEDGER_TX],
      }
    );
    expect(
      await new route(wh).complete(fakeSigner("Canton", ALICE).signer, redeemed)
    ).toBe(redeemed);
    expect(destination.calls).toEqual([]);
  });

  const REPLAY_REJECTION = Object.assign(new Error("digest already consumed"), {
    code: "DAML_FAILURE",
  });
  const DUPLICATE_REJECTION = Object.assign(
    new Error("Command submission already exists."),
    { code: "DUPLICATE_COMMAND" }
  );
  const FORGED_BLOB_REJECTION = Object.assign(
    new Error("digest already consumed"),
    { code: "DISCLOSED_CONTRACT_AUTHENTICATION_FAILED" }
  );

  it.each([
    ["the replay rejection", REPLAY_REJECTION],
    ["the duplicate-command rejection", DUPLICATE_REJECTION],
  ] as const)(
    "%s of the signer's participant completes the transfer",
    async (_caseName, rejection) => {
      const destination = fakeNtt({
        rejectionsProvingConsumed: [REPLAY_REJECTION, DUPLICATE_REJECTION],
      });
      jest
        .spyOn(canton, "getProtocol")
        .mockImplementation(destination.getProtocol as never);
      const receipt = await receiptIntoCanton(TransferState.Attested);
      const completed = await new route(wh).complete(
        rejectingSigner("Canton", ALICE, rejection),
        receipt
      );
      expect(completed.state).toBe(TransferState.DestinationFinalized);
      expect(completed.finalizedBy).toBe("ledgerRejection");
      expect(completed.destinationTxs).toBeUndefined();
      const check = destination.calls.find(
        (call) => call.method === "redeemRejectionProvesDigestConsumed"
      )!;
      expect(check.args[0]).toBe(rejection);
      expect(check.args[1]).toBe(
        (receipt as { attestation: { attestation: unknown } }).attestation
          .attestation
      );
    }
  );

  it("any other rejection stays an error and leaves the receipt attested", async () => {
    const destination = fakeNtt({
      rejectionsProvingConsumed: [REPLAY_REJECTION, DUPLICATE_REJECTION],
    });
    jest
      .spyOn(canton, "getProtocol")
      .mockImplementation(destination.getProtocol as never);
    const receipt = await receiptIntoCanton(TransferState.Attested);
    await expect(
      new route(wh).complete(
        rejectingSigner("Canton", ALICE, FORGED_BLOB_REJECTION),
        receipt
      )
    ).rejects.toBe(FORGED_BLOB_REJECTION);
    expect(receipt.state).toBe(TransferState.Attested);
  });

  it("a rejection is an error for a Canton Ntt without the rejection check", async () => {
    const destination = fakeNtt();
    jest
      .spyOn(canton, "getProtocol")
      .mockImplementation(destination.getProtocol as never);
    await expect(
      new route(wh).complete(
        rejectingSigner("Canton", ALICE, REPLAY_REJECTION),
        await receiptIntoCanton(TransferState.Attested)
      )
    ).rejects.toBe(REPLAY_REJECTION);
  });

  async function resumedIntoCanton() {
    jest.spyOn(wh, "getVaa").mockResolvedValue(vaaToCanton(ALICE));
    const receipt = await new route(wh).resume({
      chain: "Sepolia",
      txid: "0x01",
    });
    expect(receipt.params.normalizedParams.recipient).toBeUndefined();
    return receipt;
  }

  it("a resumed receipt with withCantonRecipient redeems for the recipient when another party pays", async () => {
    const destination = fakeNtt();
    jest
      .spyOn(canton, "getProtocol")
      .mockImplementation(destination.getProtocol as never);
    const resumed = await resumedIntoCanton();
    const withRecipient = NttRoute.withCantonRecipient(resumed, ALICE);
    expect(withRecipient.params.normalizedParams.recipient).toBe(ALICE);
    expect(resumed.params.normalizedParams.recipient).toBeUndefined();
    await new route(wh).complete(
      fakeSigner("Canton", BOB).signer,
      withRecipient
    );
    const [redeem] = destination.calls;
    expect(redeem!.method).toBe("redeem");
    expect((redeem!.args[1] as { toString(): string }).toString()).toBe(BOB);
    expect(redeem!.args[2]).toEqual({ recipient: ALICE });
  });

  it("a resumed receipt without the recipient party: complete refuses a payer that is not the recipient", async () => {
    const destination = fakeNtt();
    jest
      .spyOn(canton, "getProtocol")
      .mockImplementation(destination.getProtocol as never);
    const resumed = await resumedIntoCanton();
    await expect(
      new route(wh).complete(fakeSigner("Canton", BOB).signer, resumed)
    ).rejects.toThrow(
      "the receipt has no Canton recipient party; set it with NttRoute.withCantonRecipient"
    );
    expect(destination.calls).toEqual([]);
    // The recipient itself pays: the redeem needs no recipient option.
    await new route(wh).complete(fakeSigner("Canton", ALICE).signer, resumed);
    expect(destination.calls[0]!.method).toBe("redeem");
    expect(destination.calls[0]!.args[2]).toBeUndefined();
  });

  it.each([
    ["another party", BOB, /is not the VAA recipient/],
    ["a 32-byte hex address", "ab".repeat(32), /is not a Canton party/],
    ["an instrument", CANTON_TOKEN, /is not a Canton party/],
  ])("withCantonRecipient refuses %s", async (_caseName, party, expected) => {
    const resumed = await resumedIntoCanton();
    expect(() => NttRoute.withCantonRecipient(resumed, party)).toThrow(
      expected
    );
  });

  it("withCantonRecipient refuses a receipt that is not into Canton or has no attestation", async () => {
    const resumed = await resumedIntoCanton();
    expect(() =>
      NttRoute.withCantonRecipient(
        { ...resumed, to: "Sepolia" } as never,
        ALICE
      )
    ).toThrow(/is not into Canton/);
    expect(() =>
      NttRoute.withCantonRecipient(
        {
          ...resumed,
          state: TransferState.SourceInitiated,
          attestation: undefined,
        } as never,
        ALICE
      )
    ).toThrow(/has no attestation/);
  });

  it("tracks a transfer out of Canton by reading its update as the sender party of the receipt", async () => {
    const req = await request("Canton");
    const rt = new route(wh);
    const validated = await rt.validate(req, { amount: "1" });
    if (!validated.valid) throw validated.error;
    const params = validated.params as NttRoute.ValidatedParams;
    const messageId = {
      chain: "Canton",
      emitter: { toString: () => CANTON_TRANSCEIVER },
      sequence: 7n,
    };
    const txid = "1220" + "ef".repeat(32);
    const source = fakeNtt({ messageId });
    const getProtocol = jest
      .spyOn(canton, "getProtocol")
      .mockImplementation(source.getProtocol as never);
    // The generic read has no reading party: it needs a token that reads as any party.
    const parse = jest.spyOn(canton, "parseTransaction");
    const getVaa = jest
      .spyOn(wh, "getVaa")
      .mockResolvedValue(attestedVaa("Canton"));
    jest
      .spyOn(sepolia, "getProtocol")
      .mockImplementation(fakeNtt().getProtocol as never);
    const receipt = {
      from: "Canton",
      to: "Sepolia",
      state: TransferState.SourceInitiated,
      originTxs: [{ chain: "Canton", txid }],
      params: {
        ...params,
        normalizedParams: { ...params.normalizedParams, sender: ALICE },
      },
    } as unknown as NttRoute.ManualTransferReceipt;
    const first = await rt.track(receipt).next();
    expect(first.value?.state).toBe(TransferState.Attested);
    expect(source.calls).toEqual([
      { method: "getMessageId", args: [txid, ALICE] },
    ]);
    expect(getProtocol).toHaveBeenCalledWith("Ntt", {
      ntt: params.normalizedParams.sourceContracts,
    });
    expect(parse).not.toHaveBeenCalled();
    expect(getVaa).toHaveBeenCalledWith(
      messageId,
      "Ntt:WormholeTransfer",
      undefined
    );
  });

  it("resume keeps the Canton settings and the decimals of a Canton destination", async () => {
    const rt = new route(wh);
    const vaa = {
      emitterChain: "Sepolia",
      emitterAddress: toUniversal("Sepolia", SEPOLIA_TRANSCEIVER),
      sequence: 7n,
      payload: {
        sourceNttManager: toUniversal("Sepolia", SEPOLIA_MANAGER),
        nttManagerPayload: {
          payload: {
            recipientChain: "Canton",
            trimmedAmount: { amount: 100_000_000n, decimals: 8 },
            sourceToken: toUniversal("Sepolia", SEPOLIA_TOKEN),
          },
        },
      },
    };
    jest.spyOn(wh, "getVaa").mockResolvedValue(vaa as never);
    const receipt = await rt.resume({ chain: "Sepolia", txid: "0x01" });
    expect(receipt.to).toBe("Canton");
    expect(receipt.state).toBe(TransferState.Attested);
    // Without the Canton settings the destination Ntt cannot be built, so the transfer could
    // be neither tracked nor redeemed.
    expect(receipt.params.normalizedParams.destinationContracts).toMatchObject({
      token: CANTON_TOKEN,
      manager: CANTON_MANAGER,
      tokenDecimals: 8,
      transceiver: { wormhole: CANTON_TRANSCEIVER },
      canton: CANTON_SETTINGS,
    });
  });

  it("without a sender in the receipt, tracks a transfer out of Canton through the core's parseTransaction", async () => {
    const req = await request("Canton");
    const rt = new route(wh);
    const validated = await rt.validate(req, { amount: "1" });
    if (!validated.valid) throw validated.error;
    const messageId = {
      chain: "Canton",
      emitter: { toString: () => CANTON_TRANSCEIVER },
      sequence: 7n,
    };
    const parse = jest
      .spyOn(canton, "parseTransaction")
      .mockResolvedValue([messageId] as never);
    const vaa = attestedVaa("Canton");
    const getVaa = jest.spyOn(wh, "getVaa").mockResolvedValue(vaa);
    jest
      .spyOn(sepolia, "getProtocol")
      .mockImplementation(fakeNtt().getProtocol as never);
    const receipt = {
      from: "Canton",
      to: "Sepolia",
      state: TransferState.SourceInitiated,
      originTxs: [{ chain: "Canton", txid: "1220" + "ef".repeat(32) }],
      params: validated.params,
    } as unknown as NttRoute.ManualTransferReceipt;
    const tracker = rt.track(receipt);
    const first = await tracker.next();
    expect(first.value?.state).toBe(TransferState.Attested);
    expect(parse).toHaveBeenCalledWith("1220" + "ef".repeat(32));
    expect(getVaa).toHaveBeenCalledWith(
      messageId,
      "Ntt:WormholeTransfer",
      undefined
    );
  });

  it("refuses a request built with the platform's default 10 decimals for the 8-decimal token", async () => {
    const plain = wormholeWith(CantonPlatform);
    const req = await request("Canton", plain);
    expect(req.source.decimals).toBe(10);
    const validated = await new route(plain).validate(req, { amount: "1" });
    expect(validated.valid).toBe(false);
    expect((validated as { error: Error }).error.message).toMatch(
      /The Canton source token .* has 8 decimals, the transfer request 10\. Set CantonPlatformOptions\.instrumentDecimals/
    );
  });

  it("refuses a config whose Canton leg has no tokenDecimals, before any network read", async () => {
    const unconfigured = nttManualRoute(config());
    const req = await request("Canton");
    const rt = new unconfigured(wh);
    const source = fakeNtt();
    jest
      .spyOn(req.fromChain, "getProtocol")
      .mockImplementation(source.getProtocol as never);
    const validated = await rt.validate(req, { amount: "1" });
    expect(validated.valid).toBe(false);
    expect((validated as { error: Error }).error.message).toMatch(
      /The Canton source NTT config has no tokenDecimals; set it to the NttManager's tokenDecimals/
    );
    expect(source.contracts).toHaveLength(0);
  });

  it("accepts a config whose Canton leg has tokenDecimals", async () => {
    const req = await request("Canton");
    const validated = await new route(wh).validate(req, { amount: "1" });
    expect(validated.valid).toBe(true);
  });
});

describe("Executor route with a Canton leg", () => {
  const wh = wormholeWith(CantonWithDecimals);
  const route = nttExecutorRoute({ ntt: config(8) });

  it("does not offer Canton, and refuses a Canton request clearly", async () => {
    expect(route.supportedChains("Testnet")).toEqual(["Sepolia"]);
    const req = await routes.RouteTransferRequest.create(wh, {
      source: Wormhole.tokenId("Canton", CANTON_TOKEN),
      destination: Wormhole.tokenId("Sepolia", SEPOLIA_TOKEN),
      destinationDecimals: 18,
    });
    const validated = await new route(wh).validate(req, { amount: "1" });
    expect(validated.valid).toBe(false);
    expect((validated as { error: Error }).error.message).toMatch(
      /The NTT executor route does not serve Canton: no executor relays to or from Canton\. Use the manual route/
    );
  });
});
