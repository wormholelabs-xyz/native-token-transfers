// Shared test helpers: a routed fetch mock, and CantonNtt instances over the recorded sandbox run.
import { Buffer } from "node:buffer";
import type { Network } from "@wormhole-foundation/sdk-base";
import type { FetchFunction, LfType } from "@wormhole-foundation/sdk-canton";
import {
  CantonLedgerClient,
  readCreatedEventBlob,
} from "@wormhole-foundation/sdk-canton";
import { CORE_STATE_LAYOUT } from "@wormhole-foundation/sdk-canton-core";
import type {
  CantonNttContracts,
  CantonNttOptions,
  NttFlowSource,
} from "../src/index.js";
import type { NttFlowName } from "../src/index.js";
import {
  CantonNtt,
  NttFlowServiceError,
  StaticNttFlowSource,
  parseFlowResponse,
  parseManagersResponse,
} from "../src/index.js";
import { withNttManagerPendingAdmin } from "./fixtures/blobRewrite.js";
import { SANDBOX } from "./fixtures/sandbox.js";

export interface MockReply {
  status?: number;
  json: unknown;
}

export interface MockRequest {
  path: string;
  method: string;
  body: unknown;
}

/**
 * A fetch that answers by URL path (with the query for the flow routes). Each path has a queue of
 * replies; the last one repeats.
 */
export function mockFetch(routes: Record<string, MockReply[]>): {
  fetchFunction: FetchFunction;
  requests: MockRequest[];
} {
  const requests: MockRequest[] = [];
  const queues = new Map(
    Object.entries(routes).map(([path, replies]) => [path, [...replies]])
  );
  const fetchFunction: FetchFunction = async (url, init) => {
    const parsed = new URL(url);
    const pathWithQuery = `${parsed.pathname}${parsed.search}`;
    const key = queues.has(pathWithQuery) ? pathWithQuery : parsed.pathname;
    requests.push({
      path: pathWithQuery,
      method: init.method ?? "GET",
      body: typeof init.body === "string" ? JSON.parse(init.body) : undefined,
    });
    const queue = queues.get(key);
    if (!queue || queue.length === 0)
      throw new Error(`unexpected request ${init.method} ${pathWithQuery}`);
    const reply = queue.length > 1 ? queue.shift()! : queue[0]!;
    return new Response(JSON.stringify(reply.json), {
      status: reply.status ?? 200,
    });
  };
  return { fetchFunction, requests };
}

export const SETUP = SANDBOX.setup;
export const MANAGERS = parseManagersResponse(SANDBOX.managers);

export type DeploymentName = "burning" | "locking" | "owned";

export function contractsOf(
  deployment: DeploymentName,
  canton: CantonNttContracts["canton"] = {},
  overrides: Partial<CantonNttContracts> = {}
) {
  const setup = SETUP[deployment];
  return {
    coreBridge: SETUP.guardianGovernance,
    ntt: {
      manager: setup.managerAddress,
      token: `${setup.instrumentAdmin}/${setup.instrumentId}`,
      tokenDecimals: setup.tokenDecimals,
      transceiver: { wormhole: setup.transceiverAddress },
      canton: { reserveCustodian: setup.reserveCustodian, ...canton },
      ...overrides,
    },
  };
}

/** The recorded flows, as a static source keyed by their recorded parameters */
export function recordedFlowSource(
  managersResponse: unknown = SANDBOX.managers
): NttFlowSource {
  const entries = [
    SANDBOX.burnTransfer,
    SANDBOX.lockTransfer,
    SANDBOX.mint,
    SANDBOX.release,
  ].map((recorded) => {
    const url = new URL(recorded.flowUrl, "http://flows.test");
    const flow = url.pathname.split("/").at(-1) as
      | "transfer"
      | "mint"
      | "release";
    return {
      flow,
      parameters: recordedFlowParameters(url),
      response: parseFlowResponse(recorded.flow, flow),
    };
  });
  return withServiceFlowParameters(
    new StaticNttFlowSource({
      flows: entries,
      managers: parseManagersResponse(managersResponse),
    })
  );
}

/** A recorded flow URL's parameters without the service parameters that withServiceFlowParameters strips */
function recordedFlowParameters(url: URL): Record<string, string> {
  const {
    preapproval: _preapproval,
    "omit-preapproval": _omitPreapproval,
    ...recordedParameters
  } = Object.fromEntries(url.searchParams.entries());
  return recordedParameters;
}

/**
 * Answers the flow service parameters over recorded flows: a request with `preapproval` gets the recorded flow,
 * and a transfer request with `omit-preapproval=true` gets it without the custodian TransferPreapproval role.
 */
export function withServiceFlowParameters(inner: NttFlowSource): NttFlowSource {
  return {
    flow: async (flow, parameters) => {
      const {
        preapproval: _preapproval,
        "omit-preapproval": omitPreapproval,
        ...recordedParameters
      } = parameters;
      const served = await inner.flow(flow, recordedParameters);
      if (omitPreapproval !== "true") return served;
      return {
        ...served,
        disclosures: served.disclosures.filter(
          (entry) => entry.role !== "custodian TransferPreapproval"
        ),
        missingRoles: served.missingRoles.filter(
          (role) => role !== "custodian TransferPreapproval"
        ),
      };
    },
    managers: () => inner.managers(),
    manager: (managerAddress) => inner.manager(managerAddress),
  };
}

export function nttOf(
  deployment: DeploymentName,
  options: {
    flowSource?: NttFlowSource;
    ledgerFetch?: FetchFunction;
    canton?: CantonNttContracts["canton"];
    overrides?: Partial<CantonNttContracts>;
    nttOptions?: CantonNttOptions;
  } = {}
): CantonNtt<Network, "Canton"> {
  const ledger = new CantonLedgerClient({
    baseUrl: "http://participant.test",
    ...(options.ledgerFetch ? { fetch: options.ledgerFetch } : {}),
  });
  return CantonNtt.withOptions<Network, "Canton">(
    "Devnet",
    "Canton",
    ledger,
    contractsOf(deployment, options.canton, options.overrides),
    {
      flowSource: options.flowSource ?? recordedFlowSource(),
      rebuildDelayMs: 0,
      ...options.nttOptions,
    }
  );
}

export async function collect<T>(generator: AsyncGenerator<T>): Promise<T[]> {
  const items: T[] = [];
  for await (const item of generator) items.push(item);
  return items;
}

/** A deep copy of recorded JSON, to alter in a test */
export function copy<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/** A static source of recorded flows (URL and response body) and a recorded /v1/managers body */
export function flowSourceOf(
  flows: ReadonlyArray<{ flowUrl: string; flow: unknown }>,
  managersResponse: unknown
): NttFlowSource {
  return withServiceFlowParameters(
    new StaticNttFlowSource({
      flows: flows.map((recorded) => {
        const url = new URL(recorded.flowUrl, "http://flows.test");
        const flow = url.pathname.split("/").at(-1) as NttFlowName;
        return {
          flow,
          parameters: recordedFlowParameters(url),
          response: parseFlowResponse(recorded.flow, flow),
        };
      }),
      managers: parseManagersResponse(managersResponse),
    })
  );
}

/** A participant that answers ledger-end and one active-contracts response */
export function acsLedger(activeContracts: unknown) {
  return mockFetch({
    "/v2/state/ledger-end": [{ json: { offset: 100 } }],
    "/v2/state/active-contracts": [{ json: activeContracts }],
  });
}

/** An active-contracts response holding served flow entries, as the JSON Ledger API writes it */
export function activeContractsOf(
  entries: ReadonlyArray<{
    contractId: string;
    templateId: string;
    createdEventBlob: string;
    synchronizerId: string;
    createArgument?: unknown;
  }>
): unknown[] {
  return entries.map((entry) => ({
    workflowId: "",
    contractEntry: {
      JsActiveContract: {
        createdEvent: {
          contractId: entry.contractId,
          templateId: entry.templateId,
          createdEventBlob: entry.createdEventBlob,
          createArgument: entry.createArgument ?? null,
        },
        synchronizerId: entry.synchronizerId,
        reassignmentCounter: 0,
      },
    },
  }));
}

/**
 * A recorded flow body whose NttManager has pendingAdmin = Some(pendingAdmin), in its blob and in the served
 * createArgument; the flow must have been recorded with pendingAdmin None.
 */
export function withPendingAdmin(flow: unknown, pendingAdmin: string): unknown {
  const changed = copy(flow) as {
    disclosures: Array<{
      role: string;
      createdEventBlob: string;
      createArgument?: Record<string, unknown>;
    }>;
  };
  const manager = changed.disclosures.find(
    (entry) => entry.role === "NttManager"
  );
  if (!manager) throw new Error("no NttManager in the recorded flow");
  manager.createdEventBlob = withNttManagerPendingAdmin(
    manager.createdEventBlob,
    pendingAdmin
  );
  if (manager.createArgument !== undefined)
    manager.createArgument = { ...manager.createArgument, pendingAdmin };
  return changed;
}

/**
 * A flow service whose custodian TransferPreapproval list is flooded: a transfer flow that reads that list
 * answers 503 over_capacity. A transfer flow with `omit-preapproval=true` is served without the custodian role,
 * and one with `preapproval` is served by the inner source; both reach it with their recorded parameters.
 */
export function floodedCustodianPreapprovalListSource(
  inner: NttFlowSource
): NttFlowSource & { requested: Array<Record<string, string>> } {
  const requested: Array<Record<string, string>> = [];
  const served = withServiceFlowParameters(inner);
  return {
    requested,
    flow: async (flow, parameters) => {
      requested.push({ ...parameters });
      if (
        flow === "transfer" &&
        parameters["preapproval"] === undefined &&
        parameters["omit-preapproval"] !== "true"
      )
        throw new NttFlowServiceError(
          "/v1/flows/transfer",
          503,
          "over_capacity",
          "flooded"
        );
      return served.flow(flow, parameters);
    },
    managers: () => inner.managers(),
    manager: (managerAddress) => inner.manager(managerAddress),
  };
}

function readVarint(bytes: Uint8Array, at: number): [number, number] {
  let value = 0;
  let shift = 0;
  for (let position = at; ; position++) {
    const byte = bytes[position]!;
    value += (byte & 0x7f) * 2 ** shift;
    shift += 7;
    if ((byte & 0x80) === 0) return [value, position + 1];
  }
}

/**
 * A flow body whose `role` blob carries another value of the Int field `fieldName`. A small value
 * (below 64) keeps every length, so only that varint changes.
 */
type FlowBody = { disclosures: Array<Record<string, unknown>> };

export function withSmallIntField(
  flow: unknown,
  role: string,
  layout: LfType,
  fieldName: string,
  recorded: number,
  replacement: number
): unknown {
  const changed = copy(flow) as FlowBody;
  const entry = changed.disclosures.find(
    (disclosure) => disclosure["role"] === role
  )!;
  const blob = Buffer.from(entry["createdEventBlob"] as string, "base64");
  const argument = readCreatedEventBlob(blob).createArgument;
  let position = blob.indexOf(Buffer.from(argument));
  expect(blob[position]).toBe(0x6a); // Value.record
  [, position] = readVarint(blob, position + 1);
  const index = (
    layout as Extract<LfType, { kind: "record" }>
  ).fields.findIndex(([name]) => name === fieldName);
  for (let field = 0; ; field++) {
    expect(blob[position]).toBe(0x0a); // Record.fields
    const [length, start] = readVarint(blob, position + 1);
    if (field === index) {
      // Field { value: Value { int64: recorded } }
      expect([...blob.subarray(start, start + 4)]).toEqual([
        0x0a,
        0x02,
        0x18,
        recorded * 2,
      ]);
      blob[start + 3] = replacement * 2; // zigzag
      break;
    }
    position = start + length;
  }
  entry["createdEventBlob"] = blob.toString("base64");
  return changed;
}

/** A flow body whose CoreState blob carries another message fee */
export function withMessageFee(flow: unknown, fee: number): unknown {
  return withSmallIntField(
    flow,
    "CoreState",
    CORE_STATE_LAYOUT,
    "messageFee",
    0,
    fee
  );
}
