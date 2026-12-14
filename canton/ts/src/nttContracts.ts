// Daml-facing definitions of the ntt package (Wormhole.Ntt.*): template names, flow roles, record layouts,
// payload decoders and choice arguments. Everything that depends on the Daml source lives here.
import type {
  DamlJson,
  LfType,
  LfValue,
} from "@wormhole-foundation/sdk-canton";
import {
  DAML_DECIMAL_SCALE,
  decodeBytesHex,
  decodeContractId,
  decodeDecimal,
  holdingAmountRaw,
  decodeInt,
  decodeParty,
  decodeText,
  encodeBytes,
  encodeContractId,
  encodeDecimal,
  encodeInt,
  encodeParty,
  lfType,
  readValue,
} from "@wormhole-foundation/sdk-canton";
import type {
  CantonFeeAllocation,
  WormholeMessageView,
} from "@wormhole-foundation/sdk-canton-core";
import {
  decodePublishMessageResult,
  feeAllocationArgument,
} from "@wormhole-foundation/sdk-canton-core";

/** "<module>:<entity>" of the ntt templates */
export const NTT_TEMPLATES = {
  NttManager: "Wormhole.Ntt.Manager:NttManager",
  LockedLedger: "Wormhole.Ntt.Ledger:LockedLedger",
  DepositPreapproval: "Wormhole.Ntt.Deposit:DepositPreapproval",
} as const;

/** "<module>:<entity>" of the token-cip0056 templates the flows serve */
export const TOKEN_CIP0056_TEMPLATES = {
  CoinFactory: "Token.CIP0056.CoinFactory:CoinFactory",
  TransferPreapproval: "Token.CIP0056.CoinTransfer:TransferPreapproval",
} as const;

/** "<module>:<entity>" of the core templates the flows serve */
export const FLOW_CORE_TEMPLATES = {
  CoreState: "Wormhole.Core.State:CoreState",
  Emitter: "Wormhole.Core.State:Emitter",
  GuardianGovernanceReplayNode:
    "Wormhole.Core.Replay:GuardianGovernanceReplayNode",
} as const;

/** NttManager choices this client exercises */
export const NTT_CHOICES = {
  Transfer: "Transfer",
  Release: "Release",
  Mint: "Mint",
  SetPaused: "SetPaused",
  SetPeer: "SetPeer",
  ProposeAdminTransfer: "ProposeAdminTransfer",
  RetractAdminTransfer: "RetractAdminTransfer",
  AcceptAdminTransfer: "AcceptAdminTransfer",
} as const;

/** Role labels of the flow service (canton/disclosure/service/flows.go) */
export const FLOW_ROLES = {
  NttManager: "NttManager",
  CoreState: "CoreState",
  transceiverEmitter: "transceiver Emitter",
  coveringGuardianGovernanceReplayNode: "covering GuardianGovernanceReplayNode",
  LockedLedger: "LockedLedger",
  committedTransferFactory: "committed TransferFactory",
  committedCanonicalCoinFactory: "committed canonical CoinFactory",
  recipientTransferPreapproval: "recipient TransferPreapproval",
  custodianTransferPreapproval: "custodian TransferPreapproval",
  DepositPreapproval: "DepositPreapproval",
} as const;

/** Bound on the holdings a LockedLedger tracks (Wormhole.Ntt.Ledger.maxTrackedCustodyHoldings) */
export const MAX_TRACKED_CUSTODY_HOLDINGS = 8;

/** Flow role of the index-th holding a LockedLedger tracks */
export function trackedCustodyHoldingRole(index: number): string {
  return `tracked custody Holding ${index}`;
}

/** The token-cip0056 context key of a receiver's TransferPreapproval (CoinTransfer.daml) */
export const TRANSFER_PREAPPROVAL_CONTEXT_KEY =
  "token-cip0056.transferPreapprovalCid";

// Record layouts, in the field order of the Daml source. A create argument read from a created event blob
// has no field labels; these layouts are the only place that knows the order.

/** Splice.Api.Token.HoldingV1.InstrumentId */
const INSTRUMENT_ID: LfType = lfType.record("InstrumentId", [
  ["admin", lfType.party],
  ["id", lfType.text],
]);

/** Wormhole.Ntt.Manager.Peer */
const PEER: LfType = lfType.record("Peer", [
  ["managerAddress", lfType.bytes("NttManagerAddress")],
  ["transceiverAddress", lfType.bytes("EmitterAddress")],
  ["decimals", lfType.int64],
]);

/** Wormhole.Ntt.Manager.NttManager */
export const NTT_MANAGER_LAYOUT: LfType = lfType.record("NttManager", [
  ["namespace", lfType.text],
  ["admin", lfType.party],
  ["guardianGovernance", lfType.party],
  ["nttCustody", lfType.party],
  ["reserveCustodian", lfType.party],
  ["chainId", lfType.int64],
  ["managerId", lfType.int64],
  ["managerAddress", lfType.bytes("NttManagerAddress")],
  ["transceiverEmitterId", lfType.int64],
  ["instrumentId", INSTRUMENT_ID],
  ["tokenConfig", lfType.enum("NttTokenConfig", ["LockUnlock", "BurnMint"])],
  ["tokenDecimals", lfType.int64],
  ["tokenAddress", lfType.bytes("UniversalAddress")],
  ["peers", lfType.map(lfType.int64, PEER)],
  [
    "factory",
    lfType.variant("NttFactory", {
      TransferFactoryCid: lfType.contractId,
      BurnMintFactoryCid: lfType.contractId,
    }),
  ],
  ["paused", lfType.bool],
  ["configEpoch", lfType.int64],
  ["pendingAdmin", lfType.optional(lfType.party)],
]);

/** Wormhole.Ntt.Ledger.LockedLedger */
export const LOCKED_LEDGER_LAYOUT: LfType = lfType.record("LockedLedger", [
  ["guardianGovernance", lfType.party],
  ["admin", lfType.party],
  ["managerAddress", lfType.bytes("NttManagerAddress")],
  ["balance", lfType.numeric],
  ["custodyHoldingCids", lfType.list(lfType.contractId)],
  ["lastConsolidatedAt", lfType.optional(lfType.timestamp)],
]);

// Payload decoders. Each accepts the JSON Ledger API form, whether a source served it or
// createArgumentToJson read it from a blob.

function describeForError(value: unknown): string {
  const text = JSON.stringify(value);
  return text === undefined ? String(value) : text.slice(0, 80);
}

function objectOf(json: unknown, what: string): Record<string, unknown> {
  if (typeof json !== "object" || json === null || Array.isArray(json))
    throw new Error(
      `${what}: expected an object, got ${describeForError(json)}`
    );
  return json as Record<string, unknown>;
}

function intInRange(
  json: unknown,
  what: string,
  min: bigint,
  max: bigint
): bigint {
  let value: bigint;
  try {
    value = decodeInt(json);
  } catch (err) {
    throw new Error(`${what}: ${(err as Error).message}`);
  }
  if (value < min || value > max)
    throw new Error(`${what}: expected ${min} to ${max}, got ${value}`);
  return value;
}

function hex32(json: unknown, type: string, what: string): string {
  let hex: string;
  try {
    hex = decodeBytesHex(json, type);
  } catch (err) {
    throw new Error(`${what}: ${(err as Error).message}`);
  }
  if (hex.length !== 64)
    throw new Error(`${what}: expected 32 bytes, got ${hex.length / 2}`);
  return hex;
}

export type NttTokenConfig = "LockUnlock" | "BurnMint";

/** A peer deployment as the manager stores it */
export interface NttPeerView {
  /** 32-byte manager address, lowercase hex */
  managerAddress: string;
  /** 32-byte transceiver (emitter) address, lowercase hex */
  transceiverAddress: string;
  decimals: number;
}

/** The NttManager fields this client reads */
export interface NttManagerView {
  namespace: string;
  admin: string;
  guardianGovernance: string;
  nttCustody: string;
  reserveCustodian: string;
  chainId: number;
  managerId: bigint;
  /** Lowercase hex */
  managerAddress: string;
  transceiverEmitterId: bigint;
  instrumentId: { admin: string; id: string };
  tokenConfig: NttTokenConfig;
  tokenDecimals: number;
  /** Lowercase hex */
  tokenAddress: string;
  /** By Wormhole chain id */
  peers: Map<number, NttPeerView>;
  factory: {
    tag: "TransferFactoryCid" | "BurnMintFactoryCid";
    contractId: string;
  };
  paused: boolean;
  /** Bumped by every configuration change (peer, factory, admin, pause); standing authorizations pin it */
  configEpoch: bigint;
  /** The party a proposed admin transfer names; cleared by accept, retract and every configEpoch bump */
  pendingAdmin: string | undefined;
}

/**
 * The entries of a Daml Map. The JSON Ledger API writes a Map as an array of [key, value] pairs;
 * an object keyed by the encoded key is accepted too (the flow service's own decoder accepts both).
 */
function mapEntries(json: unknown, what: string): Array<[unknown, unknown]> {
  if (Array.isArray(json))
    return json.map((pair, index) => {
      if (!Array.isArray(pair) || pair.length !== 2)
        throw new Error(
          `${what}[${index}]: expected a [key, value] pair, got ${describeForError(pair)}`
        );
      return [pair[0], pair[1]];
    });
  return Object.entries(objectOf(json, what));
}

function decodePeers(json: unknown): Map<number, NttPeerView> {
  const peers = new Map<number, NttPeerView>();
  for (const [key, value] of mapEntries(json, "NttManager.peers")) {
    const chainId = Number(
      intInRange(
        typeof key === "number" ? String(key) : key,
        "NttManager.peers key",
        1n,
        65535n
      )
    );
    if (peers.has(chainId))
      throw new Error(`NttManager.peers: chain ${chainId} appears twice`);
    const what = `NttManager.peers[${chainId}]`;
    const peer = objectOf(value, what);
    peers.set(chainId, {
      managerAddress: hex32(
        peer["managerAddress"],
        "NttManagerAddress",
        `${what}.managerAddress`
      ),
      transceiverAddress: hex32(
        peer["transceiverAddress"],
        "EmitterAddress",
        `${what}.transceiverAddress`
      ),
      decimals: Number(
        intInRange(peer["decimals"], `${what}.decimals`, 1n, 255n)
      ),
    });
  }
  return peers;
}

/** Decodes an NttManager create argument (JSON Ledger API form) */
export function decodeNttManager(json: unknown): NttManagerView {
  const manager = objectOf(json, "NttManager");
  const tokenConfig = manager["tokenConfig"];
  if (tokenConfig !== "LockUnlock" && tokenConfig !== "BurnMint")
    throw new Error(
      `NttManager.tokenConfig: unknown value ${describeForError(tokenConfig)}`
    );
  const instrument = objectOf(
    manager["instrumentId"],
    "NttManager.instrumentId"
  );
  const factory = objectOf(manager["factory"], "NttManager.factory");
  const factoryTag = factory["tag"];
  if (
    factoryTag !== "TransferFactoryCid" &&
    factoryTag !== "BurnMintFactoryCid"
  )
    throw new Error(
      `NttManager.factory: unknown constructor ${describeForError(factoryTag)}`
    );
  if (typeof manager["paused"] !== "boolean")
    throw new Error("NttManager.paused is not a Bool");
  return {
    namespace: decodeText(manager["namespace"]),
    admin: decodeParty(manager["admin"]),
    guardianGovernance: decodeParty(manager["guardianGovernance"]),
    nttCustody: decodeParty(manager["nttCustody"]),
    reserveCustodian: decodeParty(manager["reserveCustodian"]),
    chainId: Number(
      intInRange(manager["chainId"], "NttManager.chainId", 1n, 65535n)
    ),
    managerId: intInRange(
      manager["managerId"],
      "NttManager.managerId",
      0n,
      2n ** 63n - 1n
    ),
    managerAddress: hex32(
      manager["managerAddress"],
      "NttManagerAddress",
      "NttManager.managerAddress"
    ),
    transceiverEmitterId: intInRange(
      manager["transceiverEmitterId"],
      "NttManager.transceiverEmitterId",
      0n,
      2n ** 53n - 1n
    ),
    instrumentId: {
      admin: decodeParty(instrument["admin"]),
      id: decodeText(instrument["id"]),
    },
    tokenConfig,
    tokenDecimals: Number(
      intInRange(manager["tokenDecimals"], "NttManager.tokenDecimals", 0n, 10n)
    ),
    tokenAddress: hex32(
      manager["tokenAddress"],
      "UniversalAddress",
      "NttManager.tokenAddress"
    ),
    peers: decodePeers(manager["peers"]),
    factory: {
      tag: factoryTag,
      contractId: decodeContractId(factory["value"]),
    },
    paused: manager["paused"],
    configEpoch: intInRange(
      manager["configEpoch"],
      "NttManager.configEpoch",
      0n,
      2n ** 63n - 1n
    ),
    pendingAdmin: decodePendingAdmin(manager["pendingAdmin"]),
  };
}

/**
 * NttManager.pendingAdmin (Optional Party): null is None. An absent field is None too, as for a blob, where
 * normalization drops a trailing None.
 */
function decodePendingAdmin(json: unknown): string | undefined {
  if (json === null || json === undefined) return undefined;
  try {
    return decodeParty(json);
  } catch (err) {
    throw new Error(`NttManager.pendingAdmin: ${(err as Error).message}`);
  }
}

/** The LockedLedger fields this client reads */
export interface LockedLedgerView {
  guardianGovernance: string;
  /** Lowercase hex */
  managerAddress: string;
  /** The locked balance in units of 10^-10 (a Daml Decimal) */
  balance: bigint;
  /** The custody holdings the ledger tracks, at most MAX_TRACKED_CUSTODY_HOLDINGS */
  custodyHoldingCids: string[];
}

/** Decodes a LockedLedger create argument (JSON Ledger API form) */
export function decodeLockedLedger(json: unknown): LockedLedgerView {
  const ledger = objectOf(json, "LockedLedger");
  const balance = decodeDecimal(ledger["balance"]);
  if (balance.startsWith("-"))
    throw new Error(`LockedLedger.balance is negative: ${balance}`);
  const trackedJson = ledger["custodyHoldingCids"];
  if (!Array.isArray(trackedJson))
    throw new Error("LockedLedger.custodyHoldingCids is not a list");
  if (trackedJson.length > MAX_TRACKED_CUSTODY_HOLDINGS)
    throw new Error(
      `LockedLedger.custodyHoldingCids has ${trackedJson.length} entries, at most ${MAX_TRACKED_CUSTODY_HOLDINGS}`
    );
  return {
    guardianGovernance: decodeParty(ledger["guardianGovernance"]),
    managerAddress: hex32(
      ledger["managerAddress"],
      "NttManagerAddress",
      "LockedLedger.managerAddress"
    ),
    balance: holdingAmountRaw(balance, DAML_DECIMAL_SCALE),
    custodyHoldingCids: trackedJson.map((cid) => decodeContractId(cid)),
  };
}

// The core's guardianGovernance replay trie (Wormhole.Core.Replay:GuardianGovernanceReplayNode). NTT consumes every
// inbound VAA digest into the gg trie of namespace NttManager.namespace. A node holds the hex nibble prefix it covers
// and the consumed digest suffixes below it: a digest is consumed when the covering node's prefix starts it and its
// remaining nibbles are in the set.

/** The GuardianGovernanceReplayNode fields */
export interface GuardianGovernanceReplayNodeView {
  guardianGovernance: string;
  namespace: string;
  /** Lowercase hex nibbles, 0 to 63 of them ("" at the root) */
  prefix: string;
  /** Consumed digest suffixes, lowercase hex, each 64 - prefix.length nibbles */
  consumed: ReadonlySet<string>;
}

const NIBBLES = /^[0-9a-f]*$/;

function replayLayoutError(
  path: string,
  expected: string,
  value: LfValue
): never {
  throw new Error(
    `GuardianGovernanceReplayNode layout: ${path} is ${value.kind}, expected ${expected}`
  );
}

/** A Wormhole.Core.Bytes nibble type: a single-constructor variant of Text */
function nibbleText(value: LfValue, typeName: string, path: string): string {
  if (value.kind !== "variant")
    replayLayoutError(path, `a ${typeName} variant`, value);
  if (value.constructor !== typeName)
    throw new Error(
      `GuardianGovernanceReplayNode layout: ${path} has constructor ${value.constructor.slice(0, 40)}, expected ${typeName}`
    );
  if (value.value.kind !== "text")
    replayLayoutError(`${path}.value`, "a Text", value.value);
  if (!NIBBLES.test(value.value.value))
    throw new Error(
      `GuardianGovernanceReplayNode layout: ${path} is not lowercase hex nibbles`
    );
  return value.value.value;
}

/**
 * Decodes the create argument of a GuardianGovernanceReplayNode read from its created event blob (blob.ts).
 * Layout, field by field (Replay.daml):
 *
 *   guardianGovernance : Party, namespace : Text,
 *   prefix : DigestNibblePrefix, consumed : Set DigestNibbleSuffix
 *
 * A Daml Set is the record `Set { map : Map k () }` (DA.Set.Types); the JSON Ledger API writes it as
 * {"map": [[{"tag": "DigestNibbleSuffix", "value": "<hex>"}, {}], ...]}. Every difference throws: a missing or
 * extra field, another value kind, a constructor of another name, a non-unit set value, a repeated suffix, or a
 * suffix of the wrong width.
 */
export function decodeGuardianGovernanceReplayNode(
  createArgument: Uint8Array
): GuardianGovernanceReplayNodeView {
  let value: LfValue;
  try {
    value = readValue(createArgument);
  } catch (err) {
    throw new Error(
      `GuardianGovernanceReplayNode layout: ${(err as Error).message}`
    );
  }
  if (value.kind !== "record")
    replayLayoutError("GuardianGovernanceReplayNode", "a record", value);
  if (value.fields.length !== 4)
    throw new Error(
      `GuardianGovernanceReplayNode layout: ${value.fields.length} fields, expected 4`
    );
  const [gg, namespace, prefix, consumed] = value.fields as [
    LfValue,
    LfValue,
    LfValue,
    LfValue,
  ];
  if (gg.kind !== "party")
    replayLayoutError("guardianGovernance", "a Party", gg);
  if (namespace.kind !== "text")
    replayLayoutError("namespace", "a Text", namespace);
  const prefixHex = nibbleText(prefix, "DigestNibblePrefix", "prefix");
  if (prefixHex.length > 63)
    throw new Error(
      `GuardianGovernanceReplayNode layout: the prefix has ${prefixHex.length} nibbles, at most 63`
    );
  if (consumed.kind !== "record")
    replayLayoutError("consumed", "a Set record", consumed);
  if (consumed.fields.length !== 1)
    throw new Error(
      `GuardianGovernanceReplayNode layout: the consumed Set has ${consumed.fields.length} fields, expected 1 (map)`
    );
  const map = consumed.fields[0]!;
  if (map.kind !== "map") replayLayoutError("consumed.map", "a Map", map);
  const suffixes = new Set<string>();
  map.entries.forEach(([key, unit], index) => {
    const path = `consumed.map[${index}]`;
    const suffix = nibbleText(key, "DigestNibbleSuffix", `${path}.key`);
    if (unit.kind !== "unit") replayLayoutError(`${path}.value`, "unit", unit);
    if (suffix.length !== 64 - prefixHex.length)
      throw new Error(
        `GuardianGovernanceReplayNode layout: ${path} has ${suffix.length} nibbles under a ${prefixHex.length}-nibble prefix`
      );
    if (suffixes.has(suffix))
      throw new Error(
        `GuardianGovernanceReplayNode layout: ${path} repeats a suffix`
      );
    suffixes.add(suffix);
  });
  return {
    guardianGovernance: gg.value,
    namespace: namespace.value,
    prefix: prefixHex,
    consumed: suffixes,
  };
}

/**
 * Whether a node records a digest (checkGuardianGovernanceReplayNodeRecordsDigest in Replay.daml). The node
 * must cover the digest: its prefix starts the digest.
 */
export function replayNodeRecordsDigest(
  node: GuardianGovernanceReplayNodeView,
  digest: string
): boolean {
  if (!/^[0-9a-f]{64}$/.test(digest))
    throw new Error(
      `A VAA digest is 64 lowercase hex nibbles, got "${digest}"`
    );
  if (!digest.startsWith(node.prefix))
    throw new Error(
      `The GuardianGovernanceReplayNode with prefix "${node.prefix}" does not cover digest ${digest}`
    );
  return node.consumed.has(digest.slice(node.prefix.length));
}

/**
 * Decodes the exercise result of NttManager.Transfer: the WormholeMessage its nested
 * PublishMessage returned.
 */
export function decodeTransferResult(json: unknown): WormholeMessageView {
  return decodePublishMessageResult({ _1: null, _2: json as DamlJson });
}

// Choice arguments; the fee allocation is None (fee 0 only)

/** Splice.Api.Token.MetadataV1.ExtraArgs, with an optional receiver TransferPreapproval context */
export function extraArgs(transferPreapprovalCid?: string): DamlJson {
  const values: { [key: string]: DamlJson } = {};
  if (transferPreapprovalCid !== undefined)
    values[TRANSFER_PREAPPROVAL_CONTEXT_KEY] = {
      tag: "AV_ContractId",
      value: encodeContractId(transferPreapprovalCid),
    };
  return { context: { values }, meta: { values: {} } };
}

export interface TransferArgumentInput {
  user: string;
  transceiverEmitterCid: string;
  coreStateCid: string;
  /** The deployment's LockedLedger; locking mode only */
  ledgerCid?: string;
  recipientChain: number;
  /** 32 bytes, lowercase hex */
  recipientAddress: string;
  rawAmount: bigint;
  nonce: number;
  consistencyLevel: number;
  inputHoldingCids: readonly string[];
  /** The receiver's TransferPreapproval for a token-cip0056 lock */
  transferPreapprovalCid?: string;
  /** ExtraArgs with the transfer context of the instrument's registry; replaces transferPreapprovalCid */
  registryExtraArgs?: DamlJson;
  /** The configured manager address (anchor layer 4), lowercase hex */
  expectedManagerAddress: string;
  /** The destination NttManager the caller selected; the peer for recipientChain must equal it. Lowercase hex */
  expectedRecipientManagerAddress: string;
  /** The allocation that pays the core message fee; absent at fee zero, where the core refuses one */
  feeAllocation?: CantonFeeAllocation;
}

/** The largest whole number a Daml Decimal (Numeric 10: 38 digits, 10 after the point) holds */
const DAML_DECIMAL_WHOLE_NUMBER_MAX = 10n ** 28n - 1n;

/**
 * A whole number as a Daml Decimal (Numeric 10) in JSON Ledger API form: its decimal digits, no fraction.
 * Throws for a value a Decimal cannot hold (more than 28 integer digits).
 */
export function encodeWholeNumberDecimal(value: bigint, what: string): string {
  if (value < 0n) throw new Error(`${what} must not be negative, got ${value}`);
  if (value > DAML_DECIMAL_WHOLE_NUMBER_MAX)
    throw new Error(
      `${what} ${value} does not fit a Daml Decimal (at most 28 integer digits)`
    );
  return encodeDecimal(value.toString());
}

/** NttManager.Transfer; the user pays the core message fee */
export function transferArgument(input: TransferArgumentInput): DamlJson {
  if (
    !Number.isInteger(input.nonce) ||
    input.nonce < 0 ||
    input.nonce > 0xffffffff
  )
    throw new Error(`nonce must be a uint32, got ${input.nonce}`);
  if (input.rawAmount <= 0n)
    throw new Error(`rawAmount must be positive, got ${input.rawAmount}`);
  return {
    user: encodeParty(input.user),
    transceiverEmitterCid: encodeContractId(input.transceiverEmitterCid),
    coreStateCid: encodeContractId(input.coreStateCid),
    ledgerCid:
      input.ledgerCid === undefined ? null : encodeContractId(input.ledgerCid),
    recipientChain: encodeInt(input.recipientChain),
    recipientAddress: encodeBytes(
      "UniversalAddress",
      input.recipientAddress
    ) as unknown as DamlJson,
    rawAmount: encodeWholeNumberDecimal(input.rawAmount, "rawAmount"),
    nonce: encodeInt(input.nonce),
    consistencyLevel: encodeInt(input.consistencyLevel),
    inputHoldingCids: input.inputHoldingCids.map((cid) =>
      encodeContractId(cid)
    ),
    feeAllocation: input.feeAllocation
      ? feeAllocationArgument(input.feeAllocation)
      : null,
    extraArgs:
      input.registryExtraArgs ?? extraArgs(input.transferPreapprovalCid),
    expectedManagerAddress: encodeBytes(
      "NttManagerAddress",
      input.expectedManagerAddress
    ) as unknown as DamlJson,
    expectedRecipientManagerAddress: encodeBytes(
      "NttManagerAddress",
      input.expectedRecipientManagerAddress
    ) as unknown as DamlJson,
  };
}

export interface InboundArgumentInput {
  executor: string;
  coreStateCid: string;
  replayNodeCid: string;
  vaaBytes: Uint8Array;
  recipient: string;
}

function inboundArgument(input: InboundArgumentInput): {
  [key: string]: DamlJson;
} {
  return {
    executor: encodeParty(input.executor),
    coreStateCid: encodeContractId(input.coreStateCid),
    replayNodeCid: encodeContractId(input.replayNodeCid),
    vaaBytes: encodeBytes("EncodedVaa", input.vaaBytes) as unknown as DamlJson,
    recipient: encodeParty(input.recipient),
  };
}

/** NttManager.Release (locking mode): spends the custody holdings the ledger tracks */
export function releaseArgument(
  input: InboundArgumentInput & {
    ledgerCid: string;
    transferPreapprovalCid?: string;
    /** ExtraArgs with the transfer context of the instrument's registry; replaces transferPreapprovalCid */
    registryExtraArgs?: DamlJson;
  }
): DamlJson {
  return {
    ...inboundArgument(input),
    ledgerCid: encodeContractId(input.ledgerCid),
    extraArgs:
      input.registryExtraArgs ?? extraArgs(input.transferPreapprovalCid),
  };
}

/** NttManager.Mint (burning mode): mints through the recipient's DepositPreapproval */
export function mintArgument(
  input: InboundArgumentInput & { depositPreapprovalCid: string }
): DamlJson {
  return {
    ...inboundArgument(input),
    depositPreapprovalCid: encodeContractId(input.depositPreapprovalCid),
    extraArgs: extraArgs(),
  };
}

/** NttManager.SetPaused */
export function setPausedArgument(newPaused: boolean): DamlJson {
  return { newPaused };
}

export interface SetPeerArgumentInput {
  /** The peer's Wormhole chain id */
  chainId: number;
  peer: NttPeerView;
  transceiverEmitterCid: string;
  coreStateCid: string;
  consistencyLevel: number;
  /** Funds the registration message; the admin on the direct path */
  payer: string;
  /** The allocation that pays the core message fee; absent at fee zero, where the core refuses one */
  feeAllocation?: CantonFeeAllocation;
}

/** NttManager.SetPeer; the payer pays the core message fee of the registration message */
export function setPeerArgument(input: SetPeerArgumentInput): DamlJson {
  if (
    !Number.isInteger(input.chainId) ||
    input.chainId < 1 ||
    input.chainId > 65535
  )
    throw new Error(`chainId must be a positive uint16, got ${input.chainId}`);
  if (
    !Number.isInteger(input.peer.decimals) ||
    input.peer.decimals < 1 ||
    input.peer.decimals > 255
  )
    throw new Error(
      `peer decimals must be a positive uint8, got ${input.peer.decimals}`
    );
  return {
    chainId: encodeInt(input.chainId),
    peer: {
      managerAddress: encodeBytes(
        "NttManagerAddress",
        input.peer.managerAddress
      ) as unknown as DamlJson,
      transceiverAddress: encodeBytes(
        "EmitterAddress",
        input.peer.transceiverAddress
      ) as unknown as DamlJson,
      decimals: encodeInt(input.peer.decimals),
    },
    transceiverEmitterCid: encodeContractId(input.transceiverEmitterCid),
    coreStateCid: encodeContractId(input.coreStateCid),
    consistencyLevel: encodeInt(input.consistencyLevel),
    payer: encodeParty(input.payer),
    feeAllocation: input.feeAllocation
      ? feeAllocationArgument(input.feeAllocation)
      : null,
  };
}

/** NttManager.ProposeAdminTransfer: sets pendingAdmin and consumes the manager */
export function proposeAdminTransferArgument(newAdmin: string): DamlJson {
  return { newAdmin: encodeParty(newAdmin) };
}

/** NttManager.RetractAdminTransfer: clears pendingAdmin and consumes the manager */
export function retractAdminTransferArgument(): DamlJson {
  return {};
}

export interface AcceptAdminTransferArgumentInput {
  /** The manager's pendingAdmin; the controller of the choice */
  newAdmin: string;
  /** The deployment's LockedLedger; lock/unlock only */
  ledgerCid?: string;
  /** The committed factory the new admin vetted; it must equal the manager's */
  vettedFactory: NttManagerView["factory"];
}

/** NttManager.AcceptAdminTransfer, with no balance to move (empty extraArgs) */
export function acceptAdminTransferArgument(
  input: AcceptAdminTransferArgumentInput
): DamlJson {
  return {
    newAdmin: encodeParty(input.newAdmin),
    ledgerCid:
      input.ledgerCid === undefined ? null : encodeContractId(input.ledgerCid),
    vettedFactory: {
      tag: input.vettedFactory.tag,
      value: encodeContractId(input.vettedFactory.contractId),
    },
    extraArgs: extraArgs(),
  };
}
