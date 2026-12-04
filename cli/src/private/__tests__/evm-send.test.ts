import { describe, expect, test } from "bun:test";
import { AbiCoder, Interface, id } from "ethers";

import { validateRegistry, requireDeployment } from "../config.js";
import {
  TransferBroadcastUnconfirmedError,
  evmSendWithSigner,
  readEvmInboundViews,
  evmRedeemWithSigner,
  evmReleaseWithSigner,
  type EthereumCallResult,
  type EthereumLogSummary,
  type EthereumReceiptSummary,
  type EthereumSigner,
  type EthereumTransactionRequest,
} from "../evm-send.js";
import {
  parseHex32,
  parseManagerMessageDigestHex32,
  parseRawAmount,
  type Hex32,
} from "../types.js";
import { parseTransferVaa } from "../vaa.js";
import { retiredCanburnRegistryJson } from "./fixtures/registry.js";
import { ETH_TRANSFER_VAA } from "./fixtures/vaas.js";

const registry = validateRegistry(retiredCanburnRegistryJson());
const deployment = requireDeployment(registry, "canburn");
const ethereum = deployment.chains.Ethereum!;
const CANTON_MANAGER = deployment.chains.Canton!.manager;
const SENDER = "0x000000000000000000000000000000000000dEaD";
const RECIPIENT = parseHex32("11".repeat(32));
const DELIVERY_PRICE_WEI = 12345n;

const managerAbi = new Interface([
  "function getPeer(uint16) view returns (tuple(bytes32 peerAddress, uint8 tokenDecimals))",
  "function quoteDeliveryPrice(uint16, bytes) view returns (uint256[], uint256)",
  "function transfer(uint256, uint16, bytes32) payable returns (uint64)",
]);
const tokenAbi = new Interface([
  "function allowance(address, address) view returns (uint256)",
  "function approve(address, uint256) returns (bool)",
]);
const LOG_MESSAGE_PUBLISHED_TOPIC = id(
  "LogMessagePublished(address,uint64,uint32,bytes,uint8)"
);

interface FakeOptions {
  chainId?: bigint;
  allowance?: bigint;
  peer?: Hex32;
  quoteReverts?: boolean;
  failWaitFor?: Set<"approve" | "transfer">;
  broadcastThrowsFor?: Set<"approve" | "transfer">;
  tokenDecimals?: number;
  managerToken?: string;
}

const tokenReadAbi = new Interface([
  "function decimals() view returns (uint8)",
]);
const managerTokenAbi = new Interface([
  "function token() view returns (address)",
]);

function fakeSigner(options: FakeOptions) {
  const broadcasts: { kind: string; request: EthereumTransactionRequest }[] =
    [];
  const signedKinds = new Map<string, string>();
  let signCount = 0;
  const signer: EthereumSigner = {
    async getAddress() {
      return SENDER;
    },
    async getChainId() {
      return options.chainId ?? 1n;
    },
    async call(request) {
      const selector = request.data.slice(0, 10);
      if (selector === managerAbi.getFunction("getPeer")!.selector) {
        return managerAbi.encodeFunctionResult("getPeer", [
          [`0x${options.peer ?? CANTON_MANAGER}`, 10],
        ]);
      }
      if (selector === managerAbi.getFunction("quoteDeliveryPrice")!.selector) {
        if (options.quoteReverts) throw new Error("execution reverted");
        return managerAbi.encodeFunctionResult("quoteDeliveryPrice", [
          [DELIVERY_PRICE_WEI],
          DELIVERY_PRICE_WEI,
        ]);
      }
      if (selector === tokenAbi.getFunction("allowance")!.selector) {
        return tokenAbi.encodeFunctionResult("allowance", [
          options.allowance ?? 0n,
        ]);
      }
      if (selector === tokenReadAbi.getFunction("decimals")!.selector) {
        return tokenReadAbi.encodeFunctionResult("decimals", [
          options.tokenDecimals ?? ethereum.decimals,
        ]);
      }
      if (selector === managerTokenAbi.getFunction("token")!.selector) {
        return managerTokenAbi.encodeFunctionResult("token", [
          options.managerToken ?? ethereum.token,
        ]);
      }
      return "0x";
    },
    async estimateGas() {
      return 21000n;
    },
    async callAtBlock() {
      throw new Error("callAtBlock is not used by a send");
    },
    async readBlock() {
      throw new Error("readBlock is not used by a send");
    },
    async signTransaction(request) {
      signCount++;
      const kind = request.data.startsWith(
        tokenAbi.getFunction("approve")!.selector
      )
        ? "approve"
        : "transfer";
      const hash = `0x${String(signCount).padStart(64, "0")}`;
      signedKinds.set(hash, kind);
      broadcasts.push({ kind, request });
      return { signedTransactionHex: `0xsigned${signCount}`, hash };
    },
    async broadcastSignedTransaction(signed) {
      const kind = signedKinds.get(signed.hash) as "approve" | "transfer";
      if (options.broadcastThrowsFor?.has(kind))
        throw new Error("proxy timeout after the node accepted it");
    },
    async waitForReceipt(hash): Promise<EthereumReceiptSummary> {
      const kind = signedKinds.get(hash) as "approve" | "transfer";
      if (options.failWaitFor?.has(kind)) throw new Error("timeout");
      const logs =
        kind === "transfer"
          ? [
              {
                address: "0x98f3c9e6E3fAce36bAAd05FE09d375Ef1464288B",
                topics: [
                  LOG_MESSAGE_PUBLISHED_TOPIC,
                  AbiCoder.defaultAbiCoder().encode(
                    ["address"],
                    [ethereum.transceiver]
                  ),
                ],
                data: AbiCoder.defaultAbiCoder().encode(
                  ["uint64", "uint32", "bytes", "uint8"],
                  [42n, 0, "0x", 1]
                ),
              },
            ]
          : [];
      return { hash, blockNumber: 1n, status: 1, logs };
    },
  };
  return { signer, broadcasts };
}

const sendParameters = {
  registry,
  deployment,
  destinationChain: "Canton" as const,
  rawAmount: parseRawAmount(10n ** 18n),
  recipient: RECIPIENT,
};

describe("evmSendWithSigner", () => {
  test("allowance sufficient: 0 approve, 1 transfer with value == quote, sequence from the core log", async () => {
    const { signer, broadcasts } = fakeSigner({ allowance: 10n ** 30n });
    const result = await evmSendWithSigner(signer, sendParameters, {
      dryRun: false,
    });
    expect(broadcasts.map((broadcast) => broadcast.kind)).toEqual(["transfer"]);
    expect(broadcasts[0].request.value).toBe(DELIVERY_PRICE_WEI);
    expect(result?.sequence).toBe("42");
  });

  test.each([
    [
      "transfer wait fails",
      new Set<"approve" | "transfer">(["transfer"]),
      ["approve", "transfer"],
    ],
  ])(
    "%s after broadcast: no second send, error carries the hash",
    async (_caseName, failWaitFor, expectedKinds) => {
      const { signer, broadcasts } = fakeSigner({ allowance: 0n, failWaitFor });
      const sendPromise = evmSendWithSigner(signer, sendParameters, {
        dryRun: false,
      });
      await expect(sendPromise).rejects.toBeInstanceOf(
        TransferBroadcastUnconfirmedError
      );
      await sendPromise.catch((err: TransferBroadcastUnconfirmedError) => {
        expect(err.txHash).toBe(`0x${"2".padStart(64, "0")}`);
        expect(err.message).toMatch(/do not re-run/);
      });
      expect(broadcasts.map((broadcast) => broadcast.kind)).toEqual(
        expectedKinds
      );
    }
  );

  test.each([
    ["transfer", 10n ** 30n, ["transfer"], `0x${"1".padStart(64, "0")}`],
    ["approve", 0n, ["approve"], `0x${"1".padStart(64, "0")}`],
  ] as const)(
    "%s broadcast call throws after signing: unconfirmed error with the hash, no further send",
    async (failingKind, allowance, expectedKinds, expectedHash) => {
      const { signer, broadcasts } = fakeSigner({
        allowance,
        broadcastThrowsFor: new Set([failingKind]),
      });
      const sendPromise = evmSendWithSigner(signer, sendParameters, {
        dryRun: false,
      });
      await expect(sendPromise).rejects.toBeInstanceOf(
        TransferBroadcastUnconfirmedError
      );
      await sendPromise.catch((err: TransferBroadcastUnconfirmedError) => {
        expect(err.txHash).toBe(expectedHash);
        expect(err.message).toMatch(/do not re-run; check the hash/);
      });
      expect(broadcasts.map((broadcast) => broadcast.kind)).toEqual([
        ...expectedKinds,
      ]);
    }
  );

  test("approve wait fails: stop after the approve, no transfer", async () => {
    const { signer, broadcasts } = fakeSigner({
      allowance: 0n,
      failWaitFor: new Set(["approve"]),
    });
    await expect(
      evmSendWithSigner(signer, sendParameters, { dryRun: false })
    ).rejects.toThrow(/approve/);
    expect(broadcasts.map((broadcast) => broadcast.kind)).toEqual(["approve"]);
  });

  test.each([
    ["quote reverts", { quoteReverts: true }, /quoteDeliveryPrice/],
    ["wrong chain id for Mainnet", { chainId: 11155111n }, /chain id/],
    [
      "peer differs by 1 byte",
      { peer: parseHex32("00" + CANTON_MANAGER.slice(2)) },
      /peer/,
    ],
    [
      "token decimals differ from the registry",
      { tokenDecimals: 6 },
      /decimals/,
    ],
    [
      "manager token differs from the registry",
      { managerToken: "0x000000000000000000000000000000000000bEEF" },
      /token/,
    ],
  ])("%s: 0 broadcasts", async (_caseName, options, expectedError) => {
    const { signer, broadcasts } = fakeSigner({
      allowance: 10n ** 30n,
      ...options,
    });
    await expect(
      evmSendWithSigner(signer, sendParameters, { dryRun: false })
    ).rejects.toThrow(expectedError);
    expect(broadcasts.length).toBe(0);
  });

  test("the hash is printed before the broadcast call", async () => {
    const { signer } = fakeSigner({ allowance: 10n ** 30n });
    const events: string[] = [];
    const originalBroadcast = signer.broadcastSignedTransaction;
    signer.broadcastSignedTransaction = async (signed) => {
      events.push(`broadcast ${signed.hash}`);
      return originalBroadcast(signed);
    };
    const originalLog = console.log;
    console.log = (...parts: unknown[]) => {
      const line = parts.join(" ");
      if (line.includes("tx 0x"))
        events.push(`print ${line.trim().split("tx ")[1]}`);
    };
    try {
      await evmSendWithSigner(signer, sendParameters, { dryRun: false });
    } finally {
      console.log = originalLog;
    }
    const hash = `0x${"1".padStart(64, "0")}`;
    expect(events).toEqual([`print ${hash}`, `broadcast ${hash}`]);
  });

  test("dry run: 0 broadcasts", async () => {
    const { signer, broadcasts } = fakeSigner({ allowance: 0n });
    expect(
      await evmSendWithSigner(signer, sendParameters, { dryRun: true })
    ).toBeUndefined();
    expect(broadcasts.length).toBe(0);
  });
});

describe("readEvmInboundViews", () => {
  const inboundManagerAbi = new Interface([
    "function messageAttestations(bytes32) view returns (uint8)",
    "function isMessageApproved(bytes32) view returns (bool)",
    "function isMessageExecuted(bytes32) view returns (bool)",
    "function getInboundQueuedTransfer(bytes32) view returns (tuple(uint72 amount, uint64 txTimestamp, address recipient))",
    "function rateLimitDuration() view returns (uint64)",
  ]);
  const NOT_IMPLEMENTED_REVERT_DATA = id("NotImplemented()").slice(0, 10);
  const DIGEST = parseManagerMessageDigestHex32("ab".repeat(32));
  const READ_BLOCK = 1234n;

  function fakeViewSigner(script: {
    approved: boolean;
    executed: boolean;
    queue:
      | { kind: "revert"; revertData: string }
      | { kind: "entry"; txTimestampSeconds: bigint };
    rateLimitDurationSeconds: bigint;
  }) {
    const calls: { selector: string; blockNumber: bigint }[] = [];
    const signer = {
      async callAtBlock(
        request: EthereumTransactionRequest,
        blockNumber: bigint
      ): Promise<EthereumCallResult> {
        const selector = request.data.slice(0, 10);
        calls.push({ selector, blockNumber });
        expect(request.to).toBe(ethereum.manager);
        const fn = inboundManagerAbi.getFunction(selector)!;
        if (fn.name === "messageAttestations")
          return {
            kind: "returned",
            returnData: inboundManagerAbi.encodeFunctionResult(fn, [1]),
          };
        if (fn.name === "isMessageApproved")
          return {
            kind: "returned",
            returnData: inboundManagerAbi.encodeFunctionResult(fn, [
              script.approved,
            ]),
          };
        if (fn.name === "isMessageExecuted")
          return {
            kind: "returned",
            returnData: inboundManagerAbi.encodeFunctionResult(fn, [
              script.executed,
            ]),
          };
        if (fn.name === "rateLimitDuration")
          return {
            kind: "returned",
            returnData: inboundManagerAbi.encodeFunctionResult(fn, [
              script.rateLimitDurationSeconds,
            ]),
          };
        if (script.queue.kind === "revert")
          return { kind: "reverted", revertData: script.queue.revertData };
        return {
          kind: "returned",
          returnData: inboundManagerAbi.encodeFunctionResult(fn, [
            [5n, script.queue.txTimestampSeconds, SENDER],
          ]),
        };
      },
    } as unknown as EthereumSigner;
    return { signer, calls };
  }

  test.each([
    [
      "NotImplemented revert: no queue",
      { kind: "revert", revertData: NOT_IMPLEMENTED_REVERT_DATA },
      { kind: "NoQueue" },
    ],
    [
      "zero txTimestamp: empty queue",
      { kind: "entry", txTimestampSeconds: 0n },
      { kind: "Empty" },
    ],
    [
      "queued entry",
      { kind: "entry", txTimestampSeconds: 1_700_000_000n },
      {
        kind: "Queued",
        txTimestampSeconds: 1_700_000_000n,
        rateLimitDurationSeconds: 86_400n,
      },
    ],
  ] as const)("%s", async (_caseName, queue, expectedQueue) => {
    const { signer, calls } = fakeViewSigner({
      approved: true,
      executed: true,
      queue,
      rateLimitDurationSeconds: 86_400n,
    });
    expect(
      await readEvmInboundViews(signer, ethereum.manager, DIGEST, READ_BLOCK)
    ).toEqual({
      attestationCount: 1,
      approved: true,
      executed: true,
      queue: expectedQueue,
    });
    for (const call of calls) expect(call.blockNumber).toBe(READ_BLOCK);
  });

  test.each([
    ["another revert", "0x08c379a0"],
    ["an empty revert", "0x"],
  ])("%s on the queue view throws", async (_caseName, revertData) => {
    const { signer } = fakeViewSigner({
      approved: true,
      executed: true,
      queue: { kind: "revert", revertData },
      rateLimitDurationSeconds: 86_400n,
    });
    await expect(
      readEvmInboundViews(signer, ethereum.manager, DIGEST, READ_BLOCK)
    ).rejects.toThrow(/getInboundQueuedTransfer reverted/);
  });
});

describe("evmRedeemWithSigner and evmReleaseWithSigner inbound state", () => {
  const flowManagerAbi = new Interface([
    "function messageAttestations(bytes32) view returns (uint8)",
    "function isMessageApproved(bytes32) view returns (bool)",
    "function isMessageExecuted(bytes32) view returns (bool)",
    "function getInboundQueuedTransfer(bytes32) view returns (tuple(uint72 amount, uint64 txTimestamp, address recipient))",
    "function rateLimitDuration() view returns (uint64)",
    "function isPaused() view returns (bool)",
    "function executeMsg(uint16, bytes32, tuple(bytes32 id, bytes32 sender, bytes payload))",
    "function completeInboundQueuedTransfer(bytes32)",
  ]);
  const TRANSFER_REDEEMED_TOPIC = id("TransferRedeemed(bytes32)");
  const MESSAGE_ALREADY_EXECUTED_TOPIC = id(
    "MessageAlreadyExecuted(bytes32,bytes32)"
  );
  const parsedVaa = parseTransferVaa(ETH_TRANSFER_VAA);
  const noSleepBounds = {
    attempts: 3,
    intervalMs: 1,
    sleep: async () => {},
  };

  interface ScriptedViews {
    attestationCount: number;
    approved: boolean;
    executed: boolean;
    queuedTxTimestampSeconds?: bigint;
  }

  function fakeInboundSigner(script: {
    latestBlockNumbers: bigint[];
    viewsAtBlock: (blockNumber: bigint) => ScriptedViews;
    receipt:
      | { status: number; blockNumber: bigint; logs: EthereumLogSummary[] }
      | "throws";
  }) {
    let latestReadCount = 0;
    const viewBlockNumbers: bigint[] = [];
    const signedRequests: EthereumTransactionRequest[] = [];
    const signer: EthereumSigner = {
      getAddress: async () => SENDER,
      getChainId: async () => 1n,
      call: async () => "0x",
      estimateGas: async () => 21000n,
      async callAtBlock(request, blockNumber): Promise<EthereumCallResult> {
        viewBlockNumbers.push(blockNumber);
        expect(request.to).toBe(ethereum.manager);
        const fn = flowManagerAbi.getFunction(request.data.slice(0, 10))!;
        const views = script.viewsAtBlock(blockNumber);
        const values: Record<string, unknown[]> = {
          messageAttestations: [views.attestationCount],
          isMessageApproved: [views.approved],
          isMessageExecuted: [views.executed],
          getInboundQueuedTransfer: [
            [0n, views.queuedTxTimestampSeconds ?? 0n, SENDER],
          ],
          rateLimitDuration: [86_400n],
          isPaused: [false],
        };
        return {
          kind: "returned",
          returnData: flowManagerAbi.encodeFunctionResult(fn, values[fn.name]),
        };
      },
      async readBlock(blockTag) {
        if (blockTag !== "latest")
          return { number: blockTag, timestampSeconds: 1_800_000_000n };
        const number =
          script.latestBlockNumbers[
            Math.min(latestReadCount, script.latestBlockNumbers.length - 1)
          ];
        latestReadCount++;
        return { number, timestampSeconds: 1_800_000_000n };
      },
      async signTransaction(request) {
        signedRequests.push(request);
        return {
          signedTransactionHex: "0xsigned",
          hash: `0x${"7".repeat(64)}`,
        };
      },
      async broadcastSignedTransaction() {},
      async waitForReceipt(hash) {
        if (script.receipt === "throws") throw new Error("timeout");
        return { hash, ...script.receipt };
      },
    };
    return { signer, viewBlockNumbers, signedRequests };
  }

  const nothingYet: ScriptedViews = {
    attestationCount: 0,
    approved: false,
    executed: false,
  };
  const executedViews: ScriptedViews = {
    attestationCount: 2,
    approved: true,
    executed: true,
  };
  const redeemParameters = {
    network: registry.network,
    manager: ethereum.manager,
    transceiver: ethereum.transceiver,
    parsedVaa,
  };

  test("threshold 2, one transceiver attests: the confirmed redeem reports not approved", async () => {
    const { signer } = fakeInboundSigner({
      latestBlockNumbers: [100n],
      viewsAtBlock: (blockNumber) =>
        blockNumber >= 101n
          ? { attestationCount: 1, approved: false, executed: false }
          : nothingYet,
      receipt: { status: 1, blockNumber: 101n, logs: [] },
    });
    expect(
      await evmRedeemWithSigner(
        signer,
        redeemParameters,
        { dryRun: false },
        noSleepBounds
      )
    ).toEqual({
      kind: "submitted",
      transactionId: `0x${"7".repeat(64)}`,
      state: { kind: "NotApproved" },
    });
  });

  test("a reverted redeem reads the state at or after the revert block, past a lagging backend", async () => {
    const { signer, viewBlockNumbers } = fakeInboundSigner({
      latestBlockNumbers: [100n, 103n, 106n],
      viewsAtBlock: (blockNumber) =>
        blockNumber >= 105n ? executedViews : nothingYet,
      receipt: { status: 0, blockNumber: 105n, logs: [] },
    });
    const result = await evmRedeemWithSigner(
      signer,
      redeemParameters,
      { dryRun: false },
      noSleepBounds
    );
    expect(result.kind).toBe("submitError");
    expect(result.state).toEqual({ kind: "Released" });
    const viewBlocksAfterSubmit = viewBlockNumbers.filter(
      (blockNumber) => blockNumber !== 100n
    );
    expect(viewBlocksAfterSubmit.length).toBeGreaterThan(0);
    for (const blockNumber of viewBlocksAfterSubmit)
      expect(blockNumber >= 105n).toBe(true);
  });

  test("an unconfirmed redeem reads the state at or after the block of the read before it", async () => {
    const { signer, viewBlockNumbers } = fakeInboundSigner({
      latestBlockNumbers: [100n, 99n, 101n],
      viewsAtBlock: (blockNumber) =>
        blockNumber >= 101n ? executedViews : nothingYet,
      receipt: "throws",
    });
    const result = await evmRedeemWithSigner(
      signer,
      redeemParameters,
      { dryRun: false },
      noSleepBounds
    );
    expect(result).toMatchObject({
      kind: "submitError",
      state: { kind: "Released" },
    });
    expect(viewBlockNumbers.includes(99n)).toBe(false);
  });

  test("a reverted redeem with a backend behind the revert block in every attempt throws the revert", async () => {
    const { signer } = fakeInboundSigner({
      latestBlockNumbers: [100n, 103n],
      viewsAtBlock: (blockNumber) =>
        blockNumber >= 105n ? executedViews : nothingYet,
      receipt: { status: 0, blockNumber: 105n, logs: [] },
    });
    await expect(
      evmRedeemWithSigner(
        signer,
        redeemParameters,
        { dryRun: false },
        noSleepBounds
      )
    ).rejects.toThrow(/reverted on chain/);
  });

  test("release of an approved, not executed message calls executeMsg with the VAA message", async () => {
    const { signer, signedRequests } = fakeInboundSigner({
      latestBlockNumbers: [100n],
      viewsAtBlock: (blockNumber) =>
        blockNumber >= 101n
          ? executedViews
          : { attestationCount: 1, approved: true, executed: false },
      receipt: {
        status: 1,
        blockNumber: 101n,
        logs: [
          {
            address: ethereum.manager,
            topics: [
              TRANSFER_REDEEMED_TOPIC,
              `0x${parsedVaa.managerMessageDigest}`,
            ],
            data: "0x",
          },
        ],
      },
    });
    const result = await evmReleaseWithSigner(
      signer,
      { network: registry.network, manager: ethereum.manager, parsedVaa },
      { dryRun: false },
      noSleepBounds
    );
    expect(result).toMatchObject({
      kind: "submitted",
      state: { kind: "Released" },
    });
    expect(signedRequests.length).toBe(1);
    expect(signedRequests[0].to).toBe(ethereum.manager);
    const decoded = flowManagerAbi.decodeFunctionData(
      "executeMsg",
      signedRequests[0].data
    );
    expect(Number(decoded[0])).toBe(parsedVaa.emitterChainId);
    expect(String(decoded[1]).slice(2)).toBe(parsedVaa.sourceManager);
    expect(String(decoded[2].id).slice(2)).toBe(parsedVaa.managerMessage.id);
    expect(String(decoded[2].sender).slice(2)).toBe(
      parsedVaa.managerMessage.sender
    );
  });

  const approvedNotExecuted: ScriptedViews = {
    attestationCount: 1,
    approved: true,
    executed: false,
  };

  test("executeMsg release that lost the race: MessageAlreadyExecuted, state from the views", async () => {
    const { signer, signedRequests } = fakeInboundSigner({
      latestBlockNumbers: [100n],
      viewsAtBlock: (blockNumber) =>
        blockNumber >= 101n ? executedViews : approvedNotExecuted,
      receipt: {
        status: 1,
        blockNumber: 101n,
        logs: [
          {
            address: ethereum.manager,
            topics: [
              MESSAGE_ALREADY_EXECUTED_TOPIC,
              `0x${parsedVaa.sourceManager}`,
              `0x${parsedVaa.managerMessageDigest}`,
            ],
            data: "0x",
          },
        ],
      },
    });
    expect(
      await evmReleaseWithSigner(
        signer,
        { network: registry.network, manager: ethereum.manager, parsedVaa },
        { dryRun: false },
        noSleepBounds
      )
    ).toMatchObject({ kind: "submitted", state: { kind: "Released" } });
    expect(signedRequests.length).toBe(1);
  });

  test("executeMsg release skips the send when the message is executed just before it", async () => {
    const { signer, signedRequests } = fakeInboundSigner({
      latestBlockNumbers: [100n, 100n, 101n],
      viewsAtBlock: (blockNumber) =>
        blockNumber >= 101n ? executedViews : approvedNotExecuted,
      receipt: { status: 1, blockNumber: 102n, logs: [] },
    });
    const result = await evmReleaseWithSigner(
      signer,
      { network: registry.network, manager: ethereum.manager, parsedVaa },
      { dryRun: false },
      noSleepBounds
    );
    expect(signedRequests.length).toBe(0);
    expect(result).toMatchObject({
      kind: "submitError",
      state: { kind: "Released" },
    });
    if (result.kind === "submitError")
      expect(result.submitErrorText).toMatch(
        /already executed.*nothing submitted/
      );
  });

  test("executeMsg release that the inbound rate limit queues reports the queued state", async () => {
    const queuedTimestampSeconds = 1_800_000_000n;
    const { signer } = fakeInboundSigner({
      latestBlockNumbers: [100n],
      viewsAtBlock: (blockNumber) =>
        blockNumber >= 101n
          ? {
              ...executedViews,
              queuedTxTimestampSeconds: queuedTimestampSeconds,
            }
          : approvedNotExecuted,
      receipt: {
        status: 1,
        blockNumber: 101n,
        logs: [
          {
            address: ethereum.manager,
            topics: [id("InboundTransferQueued(bytes32)")],
            data: AbiCoder.defaultAbiCoder().encode(
              ["bytes32"],
              [`0x${parsedVaa.managerMessageDigest}`]
            ),
          },
        ],
      },
    });
    expect(
      await evmReleaseWithSigner(
        signer,
        { network: registry.network, manager: ethereum.manager, parsedVaa },
        { dryRun: false },
        noSleepBounds
      )
    ).toMatchObject({
      kind: "submitted",
      state: {
        kind: "QueuedUntil",
        releaseTimestampSeconds: queuedTimestampSeconds + 86_400n,
      },
    });
  });
});
