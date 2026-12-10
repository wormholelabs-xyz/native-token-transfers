// `ntt private` Canton send and redeem on the Canton NTT SDK, over the recorded sandbox run: the
// flow service and the participant are a fake network that answers with the recorded responses.
import { afterEach, beforeEach, describe, expect, spyOn, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import * as path from "node:path";
import { AbiCoder, keccak256 } from "ethers";

import {
  attestationOf,
  cantonNttContracts,
  cantonRedeem,
  cantonSend,
  parseCantonPreapprovalFlag,
  type CantonClients,
  type CantonSendAttempt,
} from "../canton-ops.js";
import {
  CantonSendJournal,
  parseCantonSendCommandId,
  type CantonSendJournalEntry,
} from "../canton-send-journal.js";
import { CantonLedgerClient } from "@wormhole-foundation/sdk-canton";
import {
  redeemCommandId,
  vaaDigest,
} from "@wormhole-foundation/sdk-canton-ntt";
import { requireDeployment, validateRegistry } from "../config.js";
import {
  parseCantonPartyId,
  parseHex32,
  parseRawAmount,
  parseTransferNonceU32,
  type CantonPartyId,
} from "../types.js";
import { chainLegIdentity } from "../transfer-route.js";
import { parseTransferVaa } from "../vaa.js";
import {
  FLOW_SERVICE_URL,
  JSON_API_URL,
  SANDBOX,
  SETUP,
  sandboxRegistryJson,
} from "./fixtures/sandbox.js";
import {
  TEST_NTT_PACKAGE_ID,
  retiredCanburnRegistryJson,
} from "./fixtures/registry.js";
import { encoding } from "@wormhole-foundation/sdk-base";
import { toUniversal } from "@wormhole-foundation/sdk-definitions";

type Reply = { status?: number; json: unknown } | { error: Error };

interface Recorded {
  url: URL;
  method: string;
  body: any;
}

/**
 * One fetch for the participant and the flow service. Replies are keyed by path with the query
 * (the flow routes) or by path; each key has a queue whose last reply repeats.
 */
function fakeNetwork(routes: Record<string, Reply[]>) {
  const requests: Recorded[] = [];
  const queues = new Map(
    Object.entries(routes).map(([key, replies]) => [key, [...replies]])
  );
  const fetchFunction = async (url: string, init: RequestInit) => {
    const parsed = new URL(url);
    requests.push({
      url: parsed,
      method: init.method ?? "GET",
      body: typeof init.body === "string" ? JSON.parse(init.body) : undefined,
    });
    const withQuery = recordedRouteKey(parsed);
    const queue =
      queues.get(withQuery) ?? queues.get(parsed.pathname) ?? undefined;
    if (!queue || queue.length === 0)
      return new Response(JSON.stringify({ error: `no route ${withQuery}` }), {
        status: 404,
      });
    const reply = queue.length > 1 ? queue.shift()! : queue[0]!;
    if ("error" in reply) throw reply.error;
    return new Response(
      JSON.stringify(
        flowWithoutOmittedPreapproval(
          parsed,
          filteredManagersReply(parsed, reply.json)
        )
      ),
      { status: reply.status ?? 200 }
    );
  };
  return { fetchFunction, requests };
}

/** The route key of a request: a flow request without its preapproval parameters, as the flows were recorded */
function recordedRouteKey(url: URL): string {
  if (!url.pathname.startsWith("/v1/flows/"))
    return `${url.pathname}${url.search}`;
  const recordedParameters = new URLSearchParams(url.search);
  recordedParameters.delete("preapproval");
  recordedParameters.delete("omit-preapproval");
  const query = recordedParameters.toString();
  return query === "" ? url.pathname : `${url.pathname}?${query}`;
}

/** The flow service answer to omit-preapproval=true: the transfer flow without the custodian role */
function flowWithoutOmittedPreapproval(url: URL, json: unknown): unknown {
  if (url.searchParams.get("omit-preapproval") !== "true") return json;
  const flow = json as {
    disclosures?: Array<{ role: string }>;
    missing?: Array<{ role: string }>;
  };
  if (!Array.isArray(flow.disclosures) || !Array.isArray(flow.missing))
    return json;
  return {
    ...flow,
    disclosures: flow.disclosures.filter(
      (entry) => entry.role !== "custodian TransferPreapproval"
    ),
    missing: flow.missing.filter(
      (entry) => entry.role !== "custodian TransferPreapproval"
    ),
  };
}

/** The flow service filter of /v1/managers?managerAddress= over a recorded managers body */
function filteredManagersReply(url: URL, json: unknown): unknown {
  const managerAddress = url.searchParams.get("managerAddress");
  if (url.pathname !== "/v1/managers" || managerAddress === null) return json;
  const managers = (json as { managers?: Array<{ managerAddress: string }> })
    .managers;
  if (!Array.isArray(managers)) return json;
  return {
    managers: managers.filter(
      (manager) => manager.managerAddress === managerAddress
    ),
  };
}

function copy<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

const USER = parseCantonPartyId(SETUP.user);
const OTHER = parseCantonPartyId(SETUP.other);
const ETH_RECIPIENT = parseHex32(`${"00".repeat(31)}aa`);
const SUBMIT = "/v2/commands/submit-and-wait-for-transaction";
const COMPLETIONS = "/v2/commands/completions";
const LATEST_PRUNED_OFFSETS = "/v2/state/latest-pruned-offsets";
const TEST_USER_ID = "ntt-cli-test";

const journalDirectories: string[] = [];
afterEach(() => {
  for (const directory of journalDirectories.splice(0))
    rmSync(directory, { recursive: true, force: true });
});

function registryWith(edit: (json: any) => void = () => {}) {
  const json = sandboxRegistryJson();
  edit(json);
  return validateRegistry(json);
}

function setup(options: {
  deployment: "sbxburn" | "sbxlock";
  routes?: Record<string, Reply[]>;
  registry?: (json: any) => void;
  partyId?: CantonPartyId;
}) {
  const registry = registryWith(options.registry);
  const deployment = requireDeployment(registry, options.deployment);
  const recorded =
    options.deployment === "sbxburn"
      ? SANDBOX.burnTransfer
      : SANDBOX.lockTransfer;
  const network = fakeNetwork({
    "/v1/managers": [{ json: SANDBOX.managers }],
    [recorded.flowUrl]: [{ json: recorded.flow }],
    [SANDBOX.mint.flowUrl]: [{ json: SANDBOX.mint.flow }],
    [SANDBOX.release.flowUrl]: [{ json: SANDBOX.release.flow }],
    "/v2/state/ledger-end": [{ json: { offset: 100 } }],
    "/v2/state/active-contracts": [{ json: recorded.holdings }],
    [LATEST_PRUNED_OFFSETS]: [{ json: { participantPrunedUpToInclusive: 0 } }],
    [COMPLETIONS]: [{ json: [] }],
    [SUBMIT]: [{ json: { transaction: recorded.transaction } }],
    ...options.routes,
  });
  const clients: CantonClients = {
    ledger: new CantonLedgerClient({
      baseUrl: JSON_API_URL,
      fetch: network.fetchFunction,
    }),
    partyId: options.partyId ?? USER,
    fetch: network.fetchFunction,
    rebuildDelayMs: 0,
    userId: TEST_USER_ID,
  };
  const journalDirectory = mkdtempSync(
    path.join(tmpdir(), "canton-send-journal-")
  );
  journalDirectories.push(journalDirectory);
  const journal = new CantonSendJournal(journalDirectory);
  const submits = () =>
    network.requests.filter((request) => request.url.pathname === SUBMIT);
  const flowRequests = () =>
    network.requests.filter((request) =>
      request.url.pathname.startsWith("/v1/flows/")
    );
  const completionRequests = () =>
    network.requests.filter((request) => request.url.pathname === COMPLETIONS);
  return {
    registry,
    deployment,
    clients,
    network,
    journal,
    submits,
    flowRequests,
    completionRequests,
  };
}

const FIRST_SUBMISSION: CantonSendAttempt = { kind: "first-submission" };
const JOURNALED_RETRY: CantonSendAttempt = {
  kind: "retry",
  allowUnjournaledRetry: false,
};

function sendOptions(
  context: ReturnType<typeof setup>,
  attempt: CantonSendAttempt = FIRST_SUBMISSION,
  dryRun = false
) {
  return { dryRun, attempt, journal: context.journal };
}

function sendInput(
  context: ReturnType<typeof setup>,
  rawAmount = 100_000_000n
) {
  return {
    registry: context.registry,
    deployment: context.deployment,
    destinationChain: "Ethereum" as const,
    rawAmount: parseRawAmount(rawAmount),
    tokenDecimals: context.deployment.chains.Canton!.decimals,
    recipient: ETH_RECIPIENT,
    destinationManager: chainLegIdentity(context.deployment, "Ethereum")
      .manager,
    transferNonce: parseTransferNonceU32(7),
  };
}

/** Independent command id oracle (ethers' ABI encoder) */
function oldTransferCommandId(fields: {
  user: string;
  manager: string;
  rawAmount: bigint;
  recipientChainId: number;
  recipient: string;
  transferNonce: number;
}): string {
  const encoded = AbiCoder.defaultAbiCoder().encode(
    ["string", "bytes32", "uint256", "uint16", "bytes32", "uint32"],
    [
      fields.user,
      `0x${fields.manager}`,
      fields.rawAmount,
      fields.recipientChainId,
      `0x${fields.recipient}`,
      fields.transferNonce,
    ]
  );
  return `ntt-private-send-${keccak256(encoded).slice(2)}`;
}

function exerciseOf(request: Recorded) {
  return request.body.commands.commands[0].ExerciseCommand;
}

let logs: string[];
let logSpy: ReturnType<typeof spyOn>;
beforeEach(() => {
  logs = [];
  logSpy = spyOn(console, "log").mockImplementation((...args: unknown[]) => {
    logs.push(args.join(" "));
  });
});
afterEach(() => logSpy.mockRestore());

describe("registry -> SDK config", () => {
  test("maps every Canton leg field, guardianGovernance included", () => {
    const registry = registryWith();
    const contracts = cantonNttContracts(
      registry,
      requireDeployment(registry, "sbxburn")
    );
    expect(contracts).toEqual({
      coreBridge: SETUP.guardianGovernance,
      ntt: {
        manager: SETUP.burning.managerAddress,
        token: `${SETUP.burning.instrumentAdmin}/${SETUP.burning.instrumentId}`,
        tokenDecimals: 8,
        transceiver: { wormhole: SETUP.burning.transceiverAddress },
        canton: {
          reserveCustodian: SETUP.burning.reserveCustodian,
          flowServiceUrl: `${FLOW_SERVICE_URL}/`,
          nttPackageIds: { current: TEST_NTT_PACKAGE_ID },
          corePackageIds: {
            current: registry.deployments.get("sbxburn" as never)!.chains
              .Canton!.vettedPackageIds.core,
          },
          mode: "burning",
        },
      },
    });
  });
});

describe("destination manager", () => {
  test.each(["Ethereum", "Solana"] as const)(
    "the registry's %s manager is the universal address the SDK computes from the native one",
    (chain) => {
      const registryJson = retiredCanburnRegistryJson();
      const deployment = requireDeployment(
        validateRegistry(registryJson),
        "canburn"
      );
      const nativeManager: string =
        registryJson.deployments.canburn.chains[chain].manager;
      expect(chainLegIdentity(deployment, chain).manager as string).toBe(
        encoding.hex.encode(toUniversal(chain, nativeManager).toUint8Array())
      );
    }
  );

  test("cantonSend refuses a registry destination manager that is not the Canton peer, before submitting", async () => {
    const context = setup({ deployment: "sbxburn" });
    await expect(
      cantonSend(
        context.clients,
        {
          ...sendInput(context),
          destinationManager: parseHex32("ab".repeat(32)),
        },
        sendOptions(context)
      )
    ).rejects.toThrow(/not the selected destination manager abab/);
    expect(context.submits()).toHaveLength(0);
  });
});

describe("cantonSend", () => {
  test("body: actAs == [user], no readAs, disclosures in flow order, holding of the instrument, the CLI's command id", async () => {
    const context = setup({ deployment: "sbxburn" });
    const result = await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context)
    );
    const submits = context.submits();
    expect(submits).toHaveLength(1);
    const commands = submits[0]!.body.commands;
    expect(commands.actAs).toEqual([USER]);
    expect("readAs" in commands).toBe(false);
    expect(
      commands.disclosedContracts.map((contract: any) => contract.contractId)
    ).toEqual(
      SANDBOX.burnTransfer.flow.disclosures.map(
        (disclosure: any) => disclosure.contractId
      )
    );
    const exercise = exerciseOf(submits[0]!);
    expect(exercise.choice).toBe("Transfer");
    expect(exercise.contractId).toBe(
      SANDBOX.burnTransfer.flow.disclosures[0]!.contractId
    );
    const argument = exercise.choiceArgument;
    expect(argument.user).toBe(USER);
    expect(argument.ledgerCid).toBeNull();
    expect(argument.nonce).toBe("7");
    expect(argument.rawAmount).toBe("100000000");
    expect(argument.recipientChain).toBe("2");
    expect(argument.recipientAddress).toEqual({
      tag: "UniversalAddress",
      value: ETH_RECIPIENT,
    });
    expect(argument.expectedManagerAddress).toEqual({
      tag: "NttManagerAddress",
      value: SETUP.burning.managerAddress,
    });
    expect(argument.expectedRecipientManagerAddress).toEqual({
      tag: "NttManagerAddress",
      value: chainLegIdentity(context.deployment, "Ethereum").manager,
    });
    expect(argument.feeAllocation).toBeNull();
    expect(argument.inputHoldingCids).toHaveLength(1);
    expect(commands.commandId).toBe(
      oldTransferCommandId({
        user: USER,
        manager: SETUP.burning.managerAddress,
        rawAmount: 100_000_000n,
        recipientChainId: 2,
        recipient: ETH_RECIPIENT,
        transferNonce: 7,
      })
    );
    expect(result).toEqual({
      commandId: commands.commandId,
      updateId: SANDBOX.burnTransfer.transaction.updateId,
      sequence: expect.stringMatching(/^[0-9]+$/),
    });
    // The flow is read for the registry manager from the registry's flow service URL: once to
    // select the input holdings the journal records, once to build the command that spends them.
    const flows = context.flowRequests();
    expect(flows.map((request) => request.url.origin)).toEqual([
      FLOW_SERVICE_URL,
      FLOW_SERVICE_URL,
    ]);
    // The selection uses only the NttManager role, so it asks for no preapproval list.
    expect(
      flows.map((flow) => Object.fromEntries(flow.url.searchParams))
    ).toEqual([
      { manager: SETUP.burning.managerAddress, "omit-preapproval": "true" },
      { manager: SETUP.burning.managerAddress },
    ]);
  });

  test("locking: the custodian's TransferPreapproval goes into extraArgs (the CoinFactory lock needs it)", async () => {
    const context = setup({ deployment: "sbxlock" });
    await cantonSend(
      context.clients,
      sendInput(context, 15_000_000_000n),
      sendOptions(context)
    );
    const argument = exerciseOf(context.submits()[0]!).choiceArgument;
    const preapproval = SANDBOX.lockTransfer.flow.disclosures.find(
      (disclosure: any) => disclosure.role === "custodian TransferPreapproval"
    )!;
    expect(JSON.stringify(argument.extraArgs)).toContain(
      preapproval.contractId
    );
    expect(argument.ledgerCid).toBe(
      SANDBOX.lockTransfer.flow.disclosures.find(
        (disclosure: any) => disclosure.role === "LockedLedger"
      )!.contractId
    );
  });

  test.each([["NttManager"], ["transceiver Emitter"], ["CoreState"]])(
    "role %s missing: 0 submits",
    async (absentRole) => {
      const flow: any = copy(SANDBOX.burnTransfer.flow);
      flow.disclosures = flow.disclosures.filter(
        (disclosure: any) => disclosure.role !== absentRole
      );
      const context = setup({
        deployment: "sbxburn",
        routes: { [SANDBOX.burnTransfer.flowUrl]: [{ json: flow }] },
      });
      await expect(
        cantonSend(context.clients, sendInput(context), sendOptions(context))
      ).rejects.toThrow(
        new RegExp(`${absentRole}.*nothing has been submitted`)
      );
      expect(context.submits()).toHaveLength(0);
    }
  );

  test("locking mode without LockedLedger: 0 submits", async () => {
    const flow: any = copy(SANDBOX.lockTransfer.flow);
    flow.disclosures = flow.disclosures.filter(
      (disclosure: any) => disclosure.role !== "LockedLedger"
    );
    const context = setup({
      deployment: "sbxlock",
      routes: { [SANDBOX.lockTransfer.flowUrl]: [{ json: flow }] },
    });
    await expect(
      cantonSend(
        context.clients,
        sendInput(context, 15_000_000_000n),
        sendOptions(context)
      )
    ).rejects.toThrow(/LockedLedger/);
    expect(context.submits()).toHaveLength(0);
  });

  test("missing not empty: throw naming the role, 0 submits", async () => {
    const flow: any = copy(SANDBOX.burnTransfer.flow);
    flow.missing = [
      { role: "transceiver Emitter", reason: "not visible to any reader" },
    ];
    const context = setup({
      deployment: "sbxburn",
      routes: { [SANDBOX.burnTransfer.flowUrl]: [{ json: flow }] },
    });
    await expect(
      cantonSend(context.clients, sendInput(context), sendOptions(context))
    ).rejects.toThrow(/cannot supply: transceiver Emitter/);
    expect(context.submits()).toHaveLength(0);
  });

  test("NttManager role differs from /v1/managers: 0 submits", async () => {
    const managers = copy(SANDBOX.managers);
    const entry = managers.managers.find(
      (manager: any) => manager.managerAddress === SETUP.burning.managerAddress
    )!;
    entry.contractId = `00${"77".repeat(32)}`;
    const context = setup({
      deployment: "sbxburn",
      routes: { "/v1/managers": [{ json: managers }] },
    });
    await expect(
      cantonSend(context.clients, sendInput(context), sendOptions(context))
    ).rejects.toThrow(/NttManager contract id of the flow differs/);
    expect(context.submits()).toHaveLength(0);
  });

  test.each([
    [
      "reserveCustodian",
      (json: any) => {
        json.deployments.sbxburn.chains.Canton.reserveCustodian = SETUP.other;
      },
      // The configured custodian must sign the manager (anchor layer 3).
      /NttManager .* is not signed by SdkOther/,
    ],
    [
      "mode",
      (json: any) => {
        json.deployments.sbxburn.chains.Canton.mode = "locking";
      },
      /tokenConfig BurnMint does not match the configured LockUnlock/,
    ],
    [
      "instrument",
      (json: any) => {
        json.deployments.sbxburn.chains.Canton.instrument.id = "other";
      },
      /instrument differs/,
    ],
    [
      "guardianGovernance",
      (json: any) => {
        json.deployments.sbxburn.chains.Canton.guardianGovernance = SETUP.other;
      },
      /is not signed by SdkOther/,
    ],
    [
      "vetted ntt package",
      (json: any) => {
        json.deployments.sbxburn.chains.Canton.vettedPackageIds.ntt =
          "ab".repeat(32);
      },
      /layer 1/,
    ],
    [
      "decimals",
      (json: any) => {
        json.deployments.sbxburn.chains.Canton.decimals = 10;
      },
      /the NttManager has tokenDecimals 8, the config 10/,
    ],
  ])(
    "registry %s differs from the deployment: 0 submits",
    async (_field, edit, expected) => {
      const context = setup({ deployment: "sbxburn", registry: edit });
      await expect(
        cantonSend(context.clients, sendInput(context), sendOptions(context))
      ).rejects.toThrow(expected);
      expect(context.submits()).toHaveLength(0);
    }
  );

  test("dust the peer cannot represent: 0 submits, the sendable amount named", async () => {
    const context = setup({ deployment: "sbxlock" });
    await expect(
      cantonSend(
        context.clients,
        sendInput(context, 12_345_678_901n),
        sendOptions(context)
      )
    ).rejects.toThrow(/send 12345678900 instead/);
    expect(context.submits()).toHaveLength(0);
  });

  test("dry run: built, 0 submits, the command id printed", async () => {
    const context = setup({ deployment: "sbxburn" });
    expect(
      await cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context, FIRST_SUBMISSION, true)
      )
    ).toBeUndefined();
    expect(context.submits()).toHaveLength(0);
    expect(logs).toEqual([
      `  [dry-run] would submit command ${oldTransferCommandId({
        user: USER,
        manager: SETUP.burning.managerAddress,
        rawAmount: 100_000_000n,
        recipientChainId: 2,
        recipient: ETH_RECIPIENT,
        transferNonce: 7,
      })} with ${SANDBOX.burnTransfer.flow.disclosures.length} disclosed contracts`,
    ]);
  });
});

describe("cantonSend result handling", () => {
  test("submit error: result unknown, names the command id and the nonce", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [SUBMIT]: [{ error: new Error("POST timed out after 120000 ms") }],
      },
    });
    const error = await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context)
    ).catch((err: Error) => err);
    expect(error).toBeInstanceOf(Error);
    const { message } = error as Error;
    expect(message).toContain("result unknown");
    expect(message).toContain("--transfer-nonce 7");
    expect(message).toContain(context.submits()[0]!.body.commands.commandId);
    // The CLI reports the cause it saw at the ledger client, not the signer's advice text, so no
    // unbounded deduplication claim reaches the user.
    expect(message).toContain("(POST timed out after 120000 ms)");
    expect(message).not.toMatch(/deduplicat/i);
    expect(message).not.toContain("Submitting the same command id");
    expect(message).not.toContain("Check the ledger for command id");
    expect(message).toContain(context.journal.entryPath(sendCommandId()));
  });

  test("token provider failure at the submit: not submitted, not result unknown", async () => {
    // A first send counts the token requests, so the second can fail exactly at the submit.
    const counting = setup({ deployment: "sbxburn" });
    let tokenRequests = 0;
    counting.clients.ledger = new CantonLedgerClient({
      baseUrl: JSON_API_URL,
      fetch: counting.network.fetchFunction,
      tokenProvider: async () => `token-${++tokenRequests}`,
    });
    await cantonSend(
      counting.clients,
      sendInput(counting),
      sendOptions(counting)
    );
    expect(tokenRequests).toBeGreaterThan(1);

    const context = setup({ deployment: "sbxburn" });
    let requested = 0;
    context.clients.ledger = new CantonLedgerClient({
      baseUrl: JSON_API_URL,
      fetch: context.network.fetchFunction,
      tokenProvider: async () => {
        if (++requested === tokenRequests)
          throw new Error("token endpoint answered HTTP 500");
        return "token";
      },
    });
    const error = await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context)
    ).catch((err: Error) => err);
    const { message } = error as Error;
    expect(message).toMatch(
      /^Canton command ntt-private-send-[0-9a-f]{64} was not submitted \(POST .* was not sent: the token provider failed \(token endpoint answered HTTP 500\)\)\. Run the same send with --transfer-nonce 7/
    );
    expect(message).not.toContain("result unknown");
    expect(context.submits()).toHaveLength(0);
  });

  test("ledger rejection: says rejected, names the command id and the nonce", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [SUBMIT]: [{ status: 400, json: JSON.parse(SANDBOX.mintReplayError) }],
      },
    });
    const error = await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context)
    ).catch((err: Error) => err);
    expect((error as Error).message).toMatch(
      /^Canton submit of command ntt-private-send-[0-9a-f]{64} was rejected \(.*DAML_FAILURE.*\)\. Run the same send with --transfer-nonce 7/
    );
    expect(context.submits()).toHaveLength(1);
  });

  test.each([
    [504, { error: "upstream request timeout" }],
    [503, { code: "SERVICE_NOT_RUNNING", cause: "participant is passive" }],
    [500, { code: "LEDGER_API_INTERNAL_ERROR", cause: "internal" }],
    [408, { code: "REQUEST_TIME_OUT", cause: "timeout" }],
    [429, { code: "PARTICIPANT_BACKPRESSURE", cause: "overloaded" }],
    [400, "bad gateway page with no ledger error code"],
  ])(
    "HTTP %i that is not a definite ledger refusal: result unknown, not rejected",
    async (status, json) => {
      // A 504 from submit-and-wait can arrive while the command commits. "Rejected" would invite
      // a send with a new nonce, which is a second transfer.
      const context = setup({
        deployment: "sbxburn",
        routes: { [SUBMIT]: [{ status, json }] },
      });
      const error = await cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context)
      ).catch((err: Error) => err);
      const { message } = error as Error;
      expect(message).toContain("result unknown");
      expect(message).not.toContain("was rejected");
      expect(message).toContain(`HTTP ${status}`);
      // The cause is the participant's answer, not the signer's advice text around it.
      expect(message).not.toMatch(/deduplicat/i);
      expect(message).not.toContain("Check the ledger for command id");
      expect(message.match(/result unknown/g)).toHaveLength(1);
      expect(message).toContain("--transfer-nonce 7");
      expect(message).toContain(context.submits()[0]!.body.commands.commandId);
    }
  );

  test("amount in other decimals than the NttManager's: 0 submits", async () => {
    const context = setup({ deployment: "sbxburn" });
    await expect(
      cantonSend(
        context.clients,
        { ...sendInput(context), tokenDecimals: 10 },
        sendOptions(context)
      )
    ).rejects.toThrow(
      /the NttManager has tokenDecimals 8, the amount was scaled with 10/
    );
    expect(context.submits()).toHaveLength(0);
  });

  test("committed with an unreadable result: returns the command id without a sequence", async () => {
    const transaction = {
      ...copy(SANDBOX.burnTransfer.transaction),
      events: [],
    };
    const context = setup({
      deployment: "sbxburn",
      routes: { [SUBMIT]: [{ json: { transaction } }] },
    });
    const result = await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context)
    );
    expect(result?.commandId).toMatch(/^ntt-private-send-/);
    expect(result?.sequence).toBeUndefined();
    expect(logs.join("\n")).toContain("the sequence is not readable");
  });
});

describe("cantonRedeem", () => {
  const mintVaa = parseTransferVaa(SANDBOX.mint.vaa);
  const releaseVaa = parseTransferVaa(SANDBOX.release.vaa);

  function redeemInput(
    context: ReturnType<typeof setup>,
    parsedVaa = mintVaa,
    recipient = USER
  ) {
    return {
      registry: context.registry,
      deployment: context.deployment,
      parsedVaa,
      recipient,
    };
  }

  test("mint: replayNodeCid from the covering GuardianGovernanceReplayNode role, digest in the request, id from the digest", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [SUBMIT]: [{ json: { transaction: SANDBOX.mint.transaction } }],
      },
    });
    const result = await cantonRedeem(context.clients, redeemInput(context), {
      dryRun: false,
    });
    // The CLI's VAA digest and the SDK's agree, so the redeem command id is the CLI's.
    expect(vaaDigest(attestationOf(mintVaa).hash)).toBe(mintVaa.digest);
    expect(
      Object.fromEntries(context.flowRequests()[0]!.url.searchParams)
    ).toEqual({
      manager: SETUP.burning.managerAddress,
      digest: mintVaa.digest,
      recipient: USER,
    });
    const submits = context.submits();
    expect(submits).toHaveLength(1);
    const commands = submits[0]!.body.commands;
    expect(commands.commandId).toBe(`ntt-private-redeem-${mintVaa.digest}`);
    expect(commands.commandId).toBe(redeemCommandId(mintVaa.digest));
    expect(commands.actAs).toEqual([USER]);
    const exercise = exerciseOf(submits[0]!);
    expect(exercise.choice).toBe("Mint");
    const argument = exercise.choiceArgument;
    expect(argument.replayNodeCid).toBe(
      SANDBOX.mint.flow.disclosures.find(
        (disclosure: any) =>
          disclosure.role === "covering GuardianGovernanceReplayNode"
      )!.contractId
    );
    expect(argument.executor).toBe(USER);
    expect(argument.recipient).toBe(USER);
    expect(argument.vaaBytes).toEqual({
      tag: "EncodedVaa",
      value: Buffer.from(mintVaa.bytes).toString("hex"),
    });
    expect("pubKeys" in argument).toBe(false);
    expect(result).toEqual({
      commandId: commands.commandId,
      updateId: SANDBOX.mint.transaction.updateId,
      eventCount: SANDBOX.mint.transaction.events.length,
    });
  });

  test("release: the recipient's TransferPreapproval goes into extraArgs", async () => {
    const context = setup({
      deployment: "sbxlock",
      routes: {
        [SUBMIT]: [{ json: { transaction: SANDBOX.release.transaction } }],
      },
    });
    await cantonRedeem(context.clients, redeemInput(context, releaseVaa), {
      dryRun: false,
    });
    const exercise = exerciseOf(context.submits()[0]!);
    expect(exercise.choice).toBe("Release");
    const preapproval = SANDBOX.release.flow.disclosures.find(
      (disclosure: any) => disclosure.role === "recipient TransferPreapproval"
    )!;
    expect(JSON.stringify(exercise.choiceArgument.extraArgs)).toContain(
      preapproval.contractId
    );
  });

  test("another executor names the recipient; actAs is the executor", async () => {
    const context = setup({ deployment: "sbxburn", partyId: OTHER });
    await cantonRedeem(context.clients, redeemInput(context), {
      dryRun: true,
    });
    // The flow is read for the recipient, not for the executor.
    expect(context.flowRequests()[0]!.url.searchParams.get("recipient")).toBe(
      USER
    );
    await expect(
      cantonRedeem(context.clients, redeemInput(context, mintVaa, OTHER), {
        dryRun: true,
      })
    ).rejects.toThrow(/is not the hash of SdkOther/);
  });

  test("flow without the covering GuardianGovernanceReplayNode: 0 submits", async () => {
    const flow: any = copy(SANDBOX.mint.flow);
    flow.disclosures = flow.disclosures.filter(
      (disclosure: any) =>
        disclosure.role !== "covering GuardianGovernanceReplayNode"
    );
    const context = setup({
      deployment: "sbxburn",
      routes: { [SANDBOX.mint.flowUrl]: [{ json: flow }] },
    });
    await expect(
      cantonRedeem(context.clients, redeemInput(context), { dryRun: false })
    ).rejects.toThrow(/covering GuardianGovernanceReplayNode/);
    expect(context.submits()).toHaveLength(0);
  });

  test("404 for mint: nothing is submitted, and an unread GuardianGovernanceReplayNode leaves the digest state open", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [SANDBOX.mint.flowUrl]: [{ status: 404, json: SANDBOX.mintNotFound }],
      },
    });
    await expect(
      cantonRedeem(context.clients, redeemInput(context), { dryRun: false })
    ).rejects.toThrow(
      /nothing has been submitted; the flow service did not answer whether the digest is consumed$/
    );
    expect(context.submits()).toHaveLength(0);
  });

  test("retry after contract not active stops at 3 attempts with one command id", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [SUBMIT]: [
          {
            status: SANDBOX.staleRejection.status,
            json: SANDBOX.staleRejection.body,
          },
        ],
      },
    });
    await expect(
      cantonRedeem(context.clients, redeemInput(context), { dryRun: false })
    ).rejects.toThrow(/INACTIVE_CONTRACTS|CONTRACT_NOT_FOUND/);
    const submits = context.submits();
    expect(submits).toHaveLength(3);
    expect(
      new Set(submits.map((request) => request.body.commands.commandId)).size
    ).toBe(1);
    expect(context.flowRequests()).toHaveLength(3);
    expect(logs.filter((line) => line.includes("new flow, attempt"))).toEqual([
      "  a disclosed contract changed; new flow, attempt 2",
      "  a disclosed contract changed; new flow, attempt 3",
    ]);
  });

  test("dry run: 0 submits", async () => {
    const context = setup({ deployment: "sbxburn" });
    expect(
      await cantonRedeem(context.clients, redeemInput(context), {
        dryRun: true,
      })
    ).toBeUndefined();
    expect(context.submits()).toHaveLength(0);
    expect(logs[0]).toMatch(
      /^ {2}\[dry-run\] would submit command ntt-private-redeem-[0-9a-f]{64} with \d+ disclosed contracts$/
    );
  });

  test("a VAA whose encoding is not its own bytes is refused", () => {
    // Extra bytes after the payload are dropped by the decoder; the re-encoding differs.
    const padded = parseTransferVaa(SANDBOX.mint.vaa);
    const bytes = new Uint8Array(padded.bytes.length + 1);
    bytes.set(padded.bytes);
    expect(() => attestationOf({ ...padded, bytes })).toThrow();
  });
});

describe("named preapprovals (flow service list floods)", () => {
  const custodianPreapproval = SANDBOX.lockTransfer.flow.disclosures.find(
    (disclosure: any) => disclosure.role === "custodian TransferPreapproval"
  )!.contractId as string;
  const recipientPreapproval = `00${"5e".repeat(33)}`;

  test("send names the custodian preapproval in the transfer flow request", async () => {
    const context = setup({ deployment: "sbxlock" });
    await cantonSend(
      context.clients,
      {
        ...sendInput(context),
        custodianPreapprovalContractId: parseCantonPreapprovalFlag(
          custodianPreapproval,
          "--custodian-preapproval",
          true
        ),
      },
      sendOptions(context, FIRST_SUBMISSION, true)
    );
    const transferRequests = context
      .flowRequests()
      .filter((request) => request.url.pathname === "/v1/flows/transfer");
    expect(transferRequests.at(-1)!.url.searchParams.get("preapproval")).toBe(
      custodianPreapproval
    );
  });

  test("redeem names the recipient preapproval in the mint flow request", async () => {
    const context = setup({ deployment: "sbxburn" });
    await cantonRedeem(
      context.clients,
      {
        registry: context.registry,
        deployment: context.deployment,
        parsedVaa: parseTransferVaa(SANDBOX.mint.vaa),
        recipient: USER,
        recipientPreapprovalContractId: parseCantonPreapprovalFlag(
          recipientPreapproval,
          "--recipient-preapproval",
          true
        ),
      },
      { dryRun: true }
    ).catch(() => undefined);
    expect(context.flowRequests()[0]!.url.searchParams.get("preapproval")).toBe(
      recipientPreapproval
    );
  });

  test.each([
    ["absent", undefined, true, undefined],
    ["a contract id", recipientPreapproval, true, recipientPreapproval],
    ["not a contract id", "not-a-cid", true, /--recipient-preapproval/],
    ["empty", "", true, /--recipient-preapproval/],
    [
      "the Canton leg is not the one it names",
      recipientPreapproval,
      false,
      /--recipient-preapproval applies only/,
    ],
  ])("parses --recipient-preapproval: %s", (_name, raw, applies, expected) => {
    if (expected instanceof RegExp) {
      expect(() =>
        parseCantonPreapprovalFlag(raw, "--recipient-preapproval", applies)
      ).toThrow(expected);
      return;
    }
    expect<string | undefined>(
      parseCantonPreapprovalFlag(raw, "--recipient-preapproval", applies)
    ).toBe(expected);
  });
});

/** The command id of sendInput: nonce 7 to the Ethereum recipient on the burning deployment */
function sendCommandId() {
  return parseCantonSendCommandId(
    oldTransferCommandId({
      user: USER,
      manager: SETUP.burning.managerAddress,
      rawAmount: 100_000_000n,
      recipientChainId: 2,
      recipient: ETH_RECIPIENT,
      transferNonce: 7,
    })
  );
}

const BURN_HOLDING_CID: string = (
  SANDBOX.burnTransfer.envelope.commands[0] as any
).ExerciseCommand.choiceArgument.inputHoldingCids[0];

const FIRST_ATTEMPT_ID = "00000000-0000-4000-8000-000000000001";

function journalEntry(
  edit: Partial<CantonSendJournalEntry> = {}
): CantonSendJournalEntry {
  return {
    version: 1,
    commandId: sendCommandId(),
    transferNonce: parseTransferNonceU32(7),
    userId: TEST_USER_ID,
    partyId: USER,
    participantUrl: `${JSON_API_URL}/`,
    inputHoldingCids: [BURN_HOLDING_CID],
    ledgerEndBeforeSubmit: 90,
    createdAt: "2026-12-08T00:00:00.000Z",
    outcome: { kind: "pending", attemptId: FIRST_ATTEMPT_ID },
    ...edit,
  };
}

function completionOf(fields: {
  commandId: string;
  offset: number;
  statusCode: number;
  updateId?: string;
}) {
  return {
    completionResponse: {
      Completion: {
        value: {
          commandId: fields.commandId,
          status: { code: fields.statusCode, message: "", details: [] },
          ...(fields.updateId !== undefined
            ? { updateId: fields.updateId }
            : {}),
          userId: TEST_USER_ID,
          actAs: [USER],
          submissionId: "submission",
          offset: fields.offset,
          synchronizerTime: {
            synchronizerId: "synchronizer-1",
            recordTime: "2026-12-08T00:00:00Z",
          },
        },
      },
    },
  };
}

/** A full page of completions of other commands, offsets firstOffset .. firstOffset + 99 */
function unrelatedCompletionsPage(firstOffset: number) {
  return Array.from({ length: 100 }, (_, index) =>
    completionOf({
      commandId: `other-command-${firstOffset + index}`,
      offset: firstOffset + index,
      statusCode: 0,
      updateId: `other-update-${firstOffset + index}`,
    })
  );
}

function duplicateRejectionBody(edit: (context: any) => void) {
  const body = JSON.parse(SANDBOX.mintDuplicateError);
  body.context.changeId = `ChangeId(${TEST_USER_ID},${sendCommandId()},Set(${USER}))`;
  edit(body.context);
  return body;
}

function checkpointAt(offset: number) {
  return {
    completionResponse: {
      OffsetCheckpoint: { value: { offset, synchronizerTimes: [] } },
    },
  };
}

describe("cantonSend retry safety", () => {
  test("an accepted duplicate of this command is already submitted: original result reported, journal marked, never a new nonce", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [SUBMIT]: [{ status: 409, json: duplicateRejectionBody(() => {}) }],
        "/v2/state/ledger-end": [{ json: { offset: 2_000 } }],
        [COMPLETIONS]: [
          {
            json: [
              completionOf({
                commandId: sendCommandId(),
                offset: 402,
                statusCode: 0,
                updateId: "original-update",
              }),
            ],
          },
          { json: [] },
        ],
      },
    });
    const error = (await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context)
    ).catch((err: Error) => err)) as Error;
    expect(error).toBeInstanceOf(Error);
    expect(error.message).toContain(
      `Canton command ${sendCommandId()} was already accepted by the participant`
    );
    expect(error.message).toContain("completion offset 402");
    expect(error.message).toContain("update original-update");
    expect(error.message).not.toMatch(/rejected|result unknown|new nonce/);
    expect(context.completionRequests()[0]!.body.beginExclusive).toBe(401);
    expect(context.journal.readEntry(sendCommandId())!.outcome).toEqual({
      kind: "committed",
      updateId: "original-update",
    });
  });

  test.each([
    [
      "SUBMISSION_ALREADY_IN_FLIGHT",
      {
        code: "SUBMISSION_ALREADY_IN_FLIGHT",
        cause: "The submission is already in flight",
        context: {},
      },
    ],
    [
      "DUPLICATE_COMMAND without accepted true",
      duplicateRejectionBody((context) => {
        context.accepted = "false";
      }),
    ],
    [
      "DUPLICATE_COMMAND of another command id",
      duplicateRejectionBody((context) => {
        context.changeId = `ChangeId(${TEST_USER_ID},ntt-private-send-${"cd".repeat(32)},Set(${USER}))`;
      }),
    ],
  ])("HTTP 409 %s: result unknown, not rejected", async (_caseName, body) => {
    const context = setup({
      deployment: "sbxburn",
      routes: { [SUBMIT]: [{ status: 409, json: body }] },
    });
    const error = (await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context)
    ).catch((err: Error) => err)) as Error;
    expect(error.message).toContain("result unknown");
    expect(error.message).not.toContain("was rejected");
    expect(error.message).toContain("--transfer-nonce 7");
  });

  test("the journal entry is written before the submit, then marked committed", async () => {
    const context = setup({ deployment: "sbxburn" });
    const fakeFetch = context.network.fetchFunction;
    let journalAtSubmit: CantonSendJournalEntry | undefined;
    const observingFetch = async (url: string, init: RequestInit) => {
      if (new URL(url).pathname === SUBMIT)
        journalAtSubmit = context.journal.readEntry(sendCommandId());
      return fakeFetch(url, init);
    };
    context.clients.ledger = new CantonLedgerClient({
      baseUrl: JSON_API_URL,
      fetch: observingFetch,
    });
    await cantonSend(context.clients, sendInput(context), sendOptions(context));
    expect(journalAtSubmit).toEqual({
      ...journalEntry({ ledgerEndBeforeSubmit: 100 }),
      createdAt: expect.any(String),
      outcome: {
        kind: "pending",
        attemptId: expect.stringMatching(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
        ),
      },
    });
    expect(context.journal.readEntry(sendCommandId())!.outcome).toEqual({
      kind: "committed",
      updateId: SANDBOX.burnTransfer.transaction.updateId,
    });
    expect(logs.join("\n")).toContain(
      `journal ${context.journal.entryPath(sendCommandId())}, ledger end 100`
    );
  });

  test("a first submission whose journal entry exists is refused", async () => {
    const context = setup({ deployment: "sbxburn" });
    context.journal.createEntry(journalEntry());
    await expect(
      cantonSend(context.clients, sendInput(context), sendOptions(context))
    ).rejects.toThrow(/already has a journal entry/);
    expect(context.submits()).toHaveLength(0);
  });

  test("a dry run writes no journal entry", async () => {
    const context = setup({ deployment: "sbxburn" });
    await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context, FIRST_SUBMISSION, true)
    );
    expect(context.journal.readEntry(sendCommandId())).toBeUndefined();
  });

  test("a retry rebuilds with the journal's pinned holdings and the same command id", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [COMPLETIONS]: [
          {
            json: [
              completionOf({
                commandId: sendCommandId(),
                offset: 95,
                statusCode: 10,
              }),
              checkpointAt(100),
            ],
          },
        ],
      },
    });
    context.journal.createEntry(journalEntry());
    await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context, JOURNALED_RETRY)
    );
    const submits = context.submits();
    expect(submits).toHaveLength(1);
    expect(submits[0]!.body.commands.commandId).toBe(sendCommandId());
    expect(exerciseOf(submits[0]!).choiceArgument.inputHoldingCids).toEqual([
      BURN_HOLDING_CID,
    ]);
    const completionRequest = context.completionRequests()[0]!;
    expect(completionRequest.body).toEqual({
      userId: TEST_USER_ID,
      parties: [USER],
      beginExclusive: 90,
    });
    expect(completionRequest.url.searchParams.get("limit")).toBe("100");
  });

  test("a retry after a commit fails on the pinned holdings, which the commit archived", async () => {
    const replacement = copy((SANDBOX.burnTransfer.holdings as any[])[1]);
    replacement.contractEntry.JsActiveContract.createdEvent.contractId = `00${"ef".repeat(33)}`;
    const context = setup({
      deployment: "sbxburn",
      routes: {
        "/v2/state/active-contracts": [{ json: [replacement] }],
        [COMPLETIONS]: [{ json: [checkpointAt(100)] }],
      },
    });
    context.journal.createEntry(journalEntry());
    await expect(
      cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context, JOURNALED_RETRY)
      )
    ).rejects.toThrow(/pinned input holding \S+ is not an active holding/);
    expect(context.submits()).toHaveLength(0);
  });

  test.each([
    [
      "a successful completion on the second page",
      [
        unrelatedCompletionsPage(91),
        [
          completionOf({
            commandId: "ntt-private-send-ours",
            offset: 191,
            statusCode: 0,
            updateId: "unused",
          }),
          completionOf({
            commandId: "OURS",
            offset: 192,
            statusCode: 0,
            updateId: "first-update",
          }),
        ],
        [],
      ],
    ],
    [
      "a failed, then a successful completion of this command id",
      [
        [
          completionOf({ commandId: "OURS", offset: 91, statusCode: 10 }),
          completionOf({
            commandId: "OURS",
            offset: 92,
            statusCode: 0,
            updateId: "first-update",
          }),
        ],
        [],
      ],
    ],
  ])(
    "a retry finds %s: already committed, nothing submitted",
    async (_caseName, pages) => {
      const resolved = (pages as any[][]).map((page) =>
        page.map((element) => {
          const value = element.completionResponse.Completion.value;
          if (value.commandId === "OURS") value.commandId = sendCommandId();
          return element;
        })
      );
      const context = setup({
        deployment: "sbxburn",
        routes: {
          "/v2/state/ledger-end": [{ json: { offset: 10_000 } }],
          [COMPLETIONS]: resolved.map((page) => ({ json: page })),
        },
      });
      context.journal.createEntry(journalEntry());
      await expect(
        cantonSend(
          context.clients,
          sendInput(context),
          sendOptions(context, JOURNALED_RETRY)
        )
      ).rejects.toThrow(
        new RegExp(
          `Canton command ${sendCommandId()} committed earlier \\(update first-update`
        )
      );
      expect(context.submits()).toHaveLength(0);
      expect(context.journal.readEntry(sendCommandId())!.outcome).toEqual({
        kind: "committed",
        updateId: "first-update",
      });
    }
  );

  test("paging: each page starts after the last offset of the one before", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        "/v2/state/ledger-end": [{ json: { offset: 10_000 } }],
        [COMPLETIONS]: [
          { json: unrelatedCompletionsPage(91) },
          { json: unrelatedCompletionsPage(191) },
          { json: [checkpointAt(10_000)] },
        ],
      },
    });
    context.journal.createEntry(journalEntry());
    await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context, JOURNALED_RETRY)
    );
    expect(
      context.completionRequests().map((request) => request.body.beginExclusive)
    ).toEqual([90, 190, 290]);
    expect(context.submits()).toHaveLength(1);
  });

  test("truncated completions (50 full pages short of the ledger end) refuse the retry", async () => {
    const pages = Array.from({ length: 51 }, (_, index) => ({
      json: unrelatedCompletionsPage(91 + index * 100),
    }));
    const context = setup({
      deployment: "sbxburn",
      routes: {
        "/v2/state/ledger-end": [{ json: { offset: 1_000_000 } }],
        [COMPLETIONS]: pages,
      },
    });
    context.journal.createEntry(journalEntry());
    await expect(
      cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context, JOURNALED_RETRY)
      )
    ).rejects.toThrow(/more than 50 pages of completions/);
    expect(context.completionRequests()).toHaveLength(50);
    expect(context.submits()).toHaveLength(0);
  });

  test.each([
    [
      "a pruned journal offset",
      {
        [LATEST_PRUNED_OFFSETS]: [
          { json: { participantPrunedUpToInclusive: 91 } },
        ],
      },
      /pruned up to offset 91, at or after the search start 90/,
    ],
    [
      "a ledger end before the journal's",
      { "/v2/state/ledger-end": [{ json: { offset: 80 } }] },
      /ledger end 80 is before the journal's 90/,
    ],
    [
      "an empty page before the ledger end (the idle timeout fired while the participant read forward)",
      {
        [COMPLETIONS]: [
          {
            json: [
              completionOf({
                commandId: "x",
                offset: 95,
                statusCode: 0,
                updateId: "u",
              }),
            ],
          },
          { json: [] },
        ],
      },
      /completions of command ntt-private-send-[0-9a-f]{64} read to offset 95 of ledger end 100: not proven/,
    ],
    [
      "a completion page that does not move past its start",
      {
        [COMPLETIONS]: [
          {
            json: [
              completionOf({
                commandId: "x",
                offset: 90,
                statusCode: 0,
                updateId: "u",
              }),
            ],
          },
        ],
      },
      /completion offset 90 is not after 90/,
    ],
  ])("%s refuses the retry", async (_caseName, routes, expected) => {
    const context = setup({ deployment: "sbxburn", routes });
    context.journal.createEntry(journalEntry());
    await expect(
      cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context, JOURNALED_RETRY)
      )
    ).rejects.toThrow(expected);
    expect(context.submits()).toHaveLength(0);
  });

  test.each([
    ["another user id", { userId: "someone-else" }, /user id someone-else/],
    [
      "another participant",
      { participantUrl: "https://other.example.test/" },
      /participant https:\/\/other\.example\.test\//,
    ],
    [
      "a committed entry",
      { outcome: { kind: "committed", updateId: "first-update" } },
      /committed earlier \(update first-update/,
    ],
  ] as const)(
    "a journal entry with %s refuses the retry before any ledger read",
    async (_caseName, edit, expected) => {
      const context = setup({ deployment: "sbxburn" });
      context.journal.createEntry(journalEntry(edit));
      await expect(
        cantonSend(
          context.clients,
          sendInput(context),
          sendOptions(context, JOURNALED_RETRY)
        )
      ).rejects.toThrow(expected);
      expect(context.submits()).toHaveLength(0);
      expect(context.completionRequests()).toHaveLength(0);
    }
  );

  test("an explicit nonce without a journal entry is refused", async () => {
    const context = setup({ deployment: "sbxburn" });
    await expect(
      cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context, JOURNALED_RETRY)
      )
    ).rejects.toThrow(
      /no journal entry for command ntt-private-send-[0-9a-f]{64} .*--force-unjournaled-retry/
    );
    expect(context.submits()).toHaveLength(0);
  });

  test("--force-unjournaled-retry: submits with fresh holdings and journals them first", async () => {
    const context = setup({ deployment: "sbxburn" });
    await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context, { kind: "retry", allowUnjournaledRetry: true })
    );
    expect(context.submits()).toHaveLength(1);
    const entry = context.journal.readEntry(sendCommandId())!;
    expect(entry.inputHoldingCids).toEqual([BURN_HOLDING_CID]);
    expect(entry.outcome).toEqual({
      kind: "committed",
      updateId: SANDBOX.burnTransfer.transaction.updateId,
    });
    expect(logs.join("\n")).toContain("no journal entry");
    expect(
      JSON.parse(
        readFileSync(context.journal.entryPath(sendCommandId()), "utf8")
      ).commandId
    ).toBe(sendCommandId());
  });

  test("pruned exactly up to the journal's ledger end: the API needs a start after the pruning offset, the retry is refused before any completions read", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [LATEST_PRUNED_OFFSETS]: [
          { json: { participantPrunedUpToInclusive: 90 } },
        ],
      },
    });
    context.journal.createEntry(journalEntry());
    await expect(
      cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context, JOURNALED_RETRY)
      )
    ).rejects.toThrow(
      /pruned up to offset 90, at or after the search start 90/
    );
    expect(context.completionRequests()).toHaveLength(0);
    expect(context.submits()).toHaveLength(0);
  });

  test("pruned up to the offset before the journal's ledger end: the retry proceeds", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [LATEST_PRUNED_OFFSETS]: [
          { json: { participantPrunedUpToInclusive: 89 } },
        ],
        [COMPLETIONS]: [{ json: [checkpointAt(100)] }],
      },
    });
    context.journal.createEntry(journalEntry());
    await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context, JOURNALED_RETRY)
    );
    expect(context.submits()).toHaveLength(1);
  });

  test("the no-commit line names the offset actually read, which reaches the ledger end", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: { [COMPLETIONS]: [{ json: [checkpointAt(100)] }] },
    });
    context.journal.createEntry(journalEntry());
    await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context, JOURNALED_RETRY)
    );
    expect(logs.join("\n")).toContain(
      `no successful completion of command ${sendCommandId()} from offset 90 to 100`
    );
  });

  test.each([
    [400, "DAML_FAILURE"],
    [404, "CONTRACT_NOT_FOUND"],
    [409, "LOCAL_VERDICT_INACTIVE_CONTRACTS"],
    [409, "LOCAL_VERDICT_LOCKED_CONTRACTS"],
    [400, "INVALID_ARGUMENT"],
    [403, "PERMISSION_DENIED"],
  ])(
    "HTTP %i %s is on the definite-refusal allow-list: rejected",
    async (status, code) => {
      const context = setup({
        deployment: "sbxburn",
        routes: {
          [SUBMIT]: [{ status, json: { code, cause: "refused", context: {} } }],
        },
      });
      const error = (await cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context)
      ).catch((err: Error) => err)) as Error;
      expect(error.message).toContain("was rejected");
      expect(error.message).not.toContain("result unknown");
    }
  );

  test.each([
    [400, "SOME_FUTURE_CODE"],
    [409, "SUBMISSION_ALREADY_IN_FLIGHT"],
    [500, "DAML_FAILURE"],
    [408, "DAML_FAILURE"],
  ])(
    "HTTP %i %s is not on the allow-list for that status: result unknown",
    async (status, code) => {
      const context = setup({
        deployment: "sbxburn",
        routes: {
          [SUBMIT]: [{ status, json: { code, cause: "c", context: {} } }],
        },
      });
      const error = (await cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context)
      ).catch((err: Error) => err)) as Error;
      expect(error.message).toContain("result unknown");
      expect(error.message).not.toContain("was rejected");
    }
  );

  test("a definitely rejected first submission makes its journal entry terminal (rejected)", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [SUBMIT]: [{ status: 400, json: JSON.parse(SANDBOX.mintReplayError) }],
      },
    });
    await expect(
      cantonSend(context.clients, sendInput(context), sendOptions(context))
    ).rejects.toThrow(/was rejected/);
    expect(context.journal.readEntry(sendCommandId())!.outcome).toEqual({
      kind: "rejected",
      ledgerErrorCode: "DAML_FAILURE",
    });
  });

  test("a rejected retry stays pending: the first submission's result is still unproven", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: {
        [COMPLETIONS]: [{ json: [checkpointAt(100)] }],
        [SUBMIT]: [{ status: 400, json: JSON.parse(SANDBOX.mintReplayError) }],
      },
    });
    context.journal.createEntry(journalEntry());
    await expect(
      cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context, JOURNALED_RETRY)
      )
    ).rejects.toThrow(/was rejected/);
    expect(context.journal.readEntry(sendCommandId())!.outcome).toEqual({
      kind: "pending",
      attemptId: expect.not.stringMatching(FIRST_ATTEMPT_ID),
    });
  });

  test("a retry whose rejected entry another send replaced during the completions search submits nothing", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: { [COMPLETIONS]: [{ json: [checkpointAt(100)] }] },
    });
    context.journal.createEntry(journalEntry());
    context.journal.recordRejected(
      sendCommandId(),
      FIRST_ATTEMPT_ID,
      "DAML_FAILURE"
    );
    const replacementEntry = {
      ...journalEntry(),
      inputHoldingCids: [`00${"cd".repeat(33)}`],
    };
    const fakeFetch = context.network.fetchFunction;
    let entryReplaced = false;
    context.clients.ledger = new CantonLedgerClient({
      baseUrl: JSON_API_URL,
      fetch: async (url: string, init: RequestInit) => {
        if (new URL(url).pathname === COMPLETIONS && !entryReplaced) {
          entryReplaced = true;
          rmSync(context.journal.entryPath(sendCommandId()));
          context.journal.createEntry(replacementEntry);
        }
        return fakeFetch(url, init);
      },
    });
    await expect(
      cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context, JOURNALED_RETRY)
      )
    ).rejects.toThrow(
      /is not the entry the retry read: its inputHoldingCids differs/
    );
    expect(context.submits()).toHaveLength(0);
    expect(context.journal.readEntry(sendCommandId())).toEqual(
      replacementEntry
    );
  });

  test("a retry of a rejected entry is pending while it is submitted", async () => {
    const context = setup({
      deployment: "sbxburn",
      routes: { [COMPLETIONS]: [{ json: [checkpointAt(100)] }] },
    });
    context.journal.createEntry(journalEntry());
    context.journal.recordRejected(
      sendCommandId(),
      FIRST_ATTEMPT_ID,
      "DAML_FAILURE"
    );
    const fakeFetch = context.network.fetchFunction;
    let outcomeAtSubmit: unknown;
    context.clients.ledger = new CantonLedgerClient({
      baseUrl: JSON_API_URL,
      fetch: async (url: string, init: RequestInit) => {
        if (new URL(url).pathname === SUBMIT)
          outcomeAtSubmit = context.journal.readEntry(sendCommandId())!.outcome;
        return fakeFetch(url, init);
      },
    });
    await cantonSend(
      context.clients,
      sendInput(context),
      sendOptions(context, JOURNALED_RETRY)
    );
    expect(outcomeAtSubmit).toEqual({
      kind: "pending",
      attemptId: expect.not.stringMatching(FIRST_ATTEMPT_ID),
    });
  });

  test.each([
    [
      "finds a commit",
      [
        completionOf({
          commandId: "OURS",
          offset: 92,
          statusCode: 0,
          updateId: "first-update",
        }),
      ],
      /committed earlier/,
    ],
    ["finds none", [checkpointAt(100)], undefined],
  ])(
    "a dry-run retry that %s writes nothing to the journal",
    async (_caseName, page, expected) => {
      for (const element of page as any[])
        if (element.completionResponse.Completion?.value.commandId === "OURS")
          element.completionResponse.Completion.value.commandId =
            sendCommandId();
      const context = setup({
        deployment: "sbxburn",
        routes: { [COMPLETIONS]: [{ json: page }] },
      });
      context.journal.createEntry(journalEntry());
      const before = readFileSync(
        context.journal.entryPath(sendCommandId()),
        "utf8"
      );
      const sent = cantonSend(
        context.clients,
        sendInput(context),
        sendOptions(context, JOURNALED_RETRY, true)
      );
      if (expected === undefined) expect(await sent).toBeUndefined();
      else await expect(sent).rejects.toThrow(expected);
      expect(
        readFileSync(context.journal.entryPath(sendCommandId()), "utf8")
      ).toBe(before);
      expect(context.submits()).toHaveLength(0);
    }
  );
});

describe("cantonSend retry safety, lock/unlock", () => {
  const LOCK_HOLDING_CID: string = (
    SANDBOX.lockTransfer.envelope.commands[0] as any
  ).ExerciseCommand.choiceArgument.inputHoldingCids[0];
  const LOCK_AMOUNT = 15_000_000_000n;

  function lockCommandId() {
    return parseCantonSendCommandId(
      oldTransferCommandId({
        user: USER,
        manager: SETUP.locking.managerAddress,
        rawAmount: LOCK_AMOUNT,
        recipientChainId: 2,
        recipient: ETH_RECIPIENT,
        transferNonce: 7,
      })
    );
  }

  test("a retry spends the journal's pinned holding through the CIP-0056 factory", async () => {
    const context = setup({
      deployment: "sbxlock",
      routes: { [COMPLETIONS]: [{ json: [checkpointAt(100)] }] },
    });
    context.journal.createEntry(
      journalEntry({
        commandId: lockCommandId(),
        inputHoldingCids: [LOCK_HOLDING_CID],
      })
    );
    await cantonSend(
      context.clients,
      sendInput(context, LOCK_AMOUNT),
      sendOptions(context, JOURNALED_RETRY)
    );
    const submits = context.submits();
    expect(submits).toHaveLength(1);
    expect(submits[0]!.body.commands.commandId).toBe(lockCommandId());
    expect(exerciseOf(submits[0]!).choiceArgument.inputHoldingCids).toEqual([
      LOCK_HOLDING_CID,
    ]);
  });

  test("a retry after a commit fails: the registry archived the pinned holding", async () => {
    const remaining = (SANDBOX.lockTransfer.holdings as any[]).filter(
      (entry) =>
        entry.contractEntry.JsActiveContract.createdEvent.contractId !==
        LOCK_HOLDING_CID
    );
    const context = setup({
      deployment: "sbxlock",
      routes: {
        [COMPLETIONS]: [{ json: [checkpointAt(100)] }],
        "/v2/state/active-contracts": [{ json: remaining }],
      },
    });
    context.journal.createEntry(
      journalEntry({
        commandId: lockCommandId(),
        inputHoldingCids: [LOCK_HOLDING_CID],
      })
    );
    await expect(
      cantonSend(
        context.clients,
        sendInput(context, LOCK_AMOUNT),
        sendOptions(context, JOURNALED_RETRY)
      )
    ).rejects.toThrow(
      /pinned input holding \S+ is not an active holding of \S+: the first command committed, or the holding was spent elsewhere; the first command can no longer commit/
    );
    expect(context.submits()).toHaveLength(0);
  });
});
