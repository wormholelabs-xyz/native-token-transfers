import type { Chain, Network } from "@wormhole-foundation/sdk-base";
import {
  chainToPlatform,
  encoding,
  toChainId,
} from "@wormhole-foundation/sdk-base";
import type {
  AccountAddress,
  ChainAddress,
  ChainsConfig,
  Contracts,
  TxHash,
  WormholeMessageId,
} from "@wormhole-foundation/sdk-definitions";
import {
  UniversalAddress,
  serialize,
  toUniversal,
} from "@wormhole-foundation/sdk-definitions";
import type {
  Ntt,
  NttTransceiver,
} from "@wormhole-foundation/sdk-definitions-ntt";
import type {
  AnyCantonAddress,
  CantonChains,
  CantonCommand,
  CantonCommandEnvelope,
  CantonHolding,
  CantonInstrumentId,
  CantonLedgerClient,
  CantonPlatformType,
  CorePackageIds,
  DamlJson,
  DisclosedContract,
  DisclosedContractRef,
  FetchFunction,
  JsTransaction,
  TransactionReaders,
} from "@wormhole-foundation/sdk-canton";
import {
  CantonAddress,
  CantonTokenRegistry,
  CantonUnsignedTransaction,
  buildCommandEnvelope,
  checkRegistryFactory,
  createArgumentToJson,
  decimalFromRaw,
  disclosedContractFromActive,
  emitterAddress,
  parseCantonContractId,
  parseCantonPartyId,
  parseCantonTemplateId,
  partyAddress,
  pinnedCorePackageIds,
  readCreatedEventBlob,
  holdingAmountRaw,
  readHoldings,
  sameInstrument,
  selectInputHoldings,
  transferFactoryArgument,
  uniqueCommandId,
  DAML_DECIMAL_SCALE,
  INPUT_HOLDINGS_MAX,
} from "@wormhole-foundation/sdk-canton";
import type {
  CantonFeeAllocation,
  CoreFeeTerms,
} from "@wormhole-foundation/sdk-canton-core";
import {
  allocateFeeEnvelope,
  checkContractsAreOnSynchronizer,
  checkFeeAllocationIsWellFormed,
  disclosedContractsWithoutDuplicates,
  extractPublishedMessages,
  findFeeAllocation,
  planFeeAllocation,
  usableFeeAllocations,
} from "@wormhole-foundation/sdk-canton-core";
import type {
  FlowContext,
  NttAnchorPolicy,
  VerifiedNttFlow,
} from "./anchor.js";
import {
  NttAnchorError,
  NttNamedDepositPreapprovalNotVisibleError,
  checkManagerContract,
  flowCoreState,
  flowDisclosures,
  flowLockedLedger,
  flowNeedsTransferPreapproval,
  flowReplayNodeRecordsDigest,
  optionalRoleContractId,
  roleContractId,
  verifyFlow,
} from "./anchor.js";
import type { CantonTrimmedAmount } from "./amounts.js";
import { checkTransferAmount, untrimAmount } from "./amounts.js";
import {
  proposeAdminCommandId,
  redeemCommandId,
  transferCommandId,
  vaaDigest,
} from "./commandIds.js";
import { redeemRejectionProvesDigestConsumed } from "./redeemRejection.js";
import type { NttPackageIds } from "./constants.js";
import {
  FLOW_REBUILD_DELAY_MS,
  REDEEM_FLOW_READS,
  REGISTRY_TRANSFER_REQUESTED_AT_MARGIN_MS,
  REGISTRY_TRANSFER_VALID_MS,
  NTT_PACKAGE_NAME,
  TRANSFER_CONSISTENCY_LEVEL,
  nttFlowServiceUrls,
  pinnedNttPackageIds,
} from "./constants.js";
import type {
  NttFlowName,
  NttFlowSource,
  NttManagerSummary,
} from "./flowSource.js";
import { HttpNttFlowSource, NttFlowServiceError } from "./flowSource.js";
import type {
  NttManagerView,
  NttPeerView,
  NttTokenConfig,
} from "./nttContracts.js";
import {
  FLOW_ROLES,
  NTT_CHOICES,
  NTT_MANAGER_LAYOUT,
  NTT_TEMPLATES,
  acceptAdminTransferArgument,
  proposeAdminTransferArgument,
  retractAdminTransferArgument,
  decodeNttManager,
  decodeTransferResult,
  mintArgument,
  releaseArgument,
  setPausedArgument,
  setPeerArgument,
  trackedCustodyHoldingRole,
  transferArgument,
} from "./nttContracts.js";
import { CantonNttWormholeTransceiver } from "./transceiver.js";

/** Canton settings of an NTT deployment, beside the generic NTT contracts */
export interface CantonNttSettings {
  /** Owner of the lock/unlock reserve: the admin, or nttCustody when gg is admin; anchor-pinned, needed by a transfer */
  reserveCustodian?: string;
  /** Base URL of the NTT flow service; default: the network's entry of nttFlowServiceUrls */
  flowServiceUrl?: string;
  /** Pinned ntt package ids; default: the network's entry of nttPackageIds */
  nttPackageIds?: NttPackageIds;
  /** Pinned wormhole-core package ids; default: the network's entry of corePackageIds */
  corePackageIds?: CorePackageIds;
  /** The deployment's mode; when set, every flow must agree */
  mode?: Ntt.Mode;
  /**
   * Contract id of the reserve custodian's TransferPreapproval (lock/unlock); the deployment publishes it. Each
   * transfer names it to the flow service, which then reads it by id: a flood of other preapprovals cannot stop
   * the transfer flow. A transfer option of the same name replaces it for one transfer.
   */
  custodianPreapprovalContractId?: string;
  /**
   * Base URL of the registry API of the core's fee instrument (for Canton Coin: a Scan). With it, a transfer
   * and a peer change pay a core message fee above zero. options.feeRegistry replaces it.
   */
  feeRegistryUrl?: string;
  /**
   * The fee instrument of the core that the deployment expects (for Canton Coin: the DSO party and "Amulet").
   * With it, a CoreState that names another fee instrument is refused. Set it on a network with a message fee:
   * the command that allocates the fee runs the code of a contract that the instrument admin signs, and the
   * ledger does not check the CoreState in that transaction.
   */
  feeInstrument?: CantonInstrumentId;
  /**
   * Base URL of the registry API of the deployment's instrument (for Canton Coin: a Scan). A lock/unlock
   * deployment of a registry's instrument needs it: the transfer factory and the transfer context of each lock
   * and each release come from the registry. A deployment of a token-cip0056 instrument does not use it.
   * options.tokenRegistry replaces it.
   */
  tokenRegistryUrl?: string;
}

/**
 * Ntt.Contracts for Canton: `manager` and `transceiver.wormhole` are 64-hex addresses, `token` is the instrument
 * "<admin>/<id>", `tokenDecimals` is the NttManager's, `peers` hold peer managers by chain
 */
export type CantonNttContracts = Ntt.Contracts & {
  tokenDecimals: number;
  canton?: CantonNttSettings;
};

/** Settings of a CantonNtt that are objects, not config values */
export interface CantonNttOptions {
  /** Where flows and the manager summary come from; default: the flow service over HTTP */
  flowSource?: NttFlowSource;
  /** fetch for the default flow source and the default fee registry */
  fetch?: FetchFunction;
  /** The registry of the core's fee instrument; default: one for contracts.ntt.canton.feeRegistryUrl */
  feeRegistry?: CantonTokenRegistry;
  /** The registry of the deployment's instrument; default: one for contracts.ntt.canton.tokenRegistryUrl */
  tokenRegistry?: CantonTokenRegistry;
  /**
   * Wait before a rebuild reads a flow again (default 5.5 s, past the service cache). The signer waits before
   * it calls a rebuild too (CantonLocalSignerOptions.rebuildDelayMs, 1 s and then 2 s by default); set that
   * option to 0 for this wait alone.
   */
  rebuildDelayMs?: number;
  /**
   * Parties whose view getMessageId reads when the call names none; default: the readers of the
   * connection (CantonPlatformOptions.readAs)
   */
  readAs?: readonly string[];
  /**
   * Party this client administers the deployment as, hosted on the connected participant. Getters read the
   * NttManager from its own active contract set; admin methods act as it when no payer is given. A party that
   * no longer sees the manager falls back to /v1/managers.
   */
  adminParty?: string;
}

/** An NttManager read from a party's own active contract set, after the anchor checks */
export interface OwnNttManager {
  manager: NttManagerView;
  /** The contract, as a command exercises it */
  contract: DisclosedContract;
}

/** Ntt.TransferOptions plus the Canton ones */
export interface CantonNttTransferOptions extends Ntt.TransferOptions {
  /**
   * Transfer nonce (uint32); random when absent. A retry with the same nonce has the same command id, which the
   * participant deduplicates only within its deduplication period. Pin inputHoldingCids for a retry.
   */
  nonce?: number;
  /**
   * Decimals the caller scaled the amount with. The transfer is refused when the NttManager has other
   * decimals.
   */
  tokenDecimals?: number;
  /**
   * The destination NttManager the caller selected, in universal form. The transfer is refused, off ledger
   * and on ledger, when the manager's peer for the destination chain has another manager address.
   */
  recipientManager: UniversalAddress;
  /**
   * Contract id of the reserve custodian's TransferPreapproval (lock/unlock). The flow service then reads it by id,
   * so a flood of other preapprovals cannot stop the transfer flow.
   */
  custodianPreapprovalContractId?: string;
  /**
   * Input holdings to spend instead of a fresh selection: 1 to INPUT_HOLDINGS_MAX active, unlocked holdings of
   * the sender in the manager's instrument that together cover the amount. A retry pins the first submission's
   * holdings, so it fails when the first command committed and archived them.
   */
  inputHoldingCids?: readonly string[];
  /**
   * The sender's allocation that pays the core message fee, in place of the lookup through the fee registry.
   * Refused when the fee is zero.
   */
  feeAllocation?: CantonFeeAllocation;
}

/** Canton options of a redeem */
export interface CantonNttRedeemOptions extends Ntt.RedeemOptions {
  /**
   * Recipient party; defaults to the payer when its hash is the VAA recipient (the VAA holds only the hash).
   */
  recipient?: string;
  /**
   * Contract id of the recipient's DepositPreapproval (burn/mint) or TransferPreapproval (lock/unlock). The flow
   * service then reads it by id, so a flood of other preapprovals cannot stop the mint or release flow.
   */
  recipientPreapprovalContractId?: string;
}

/** The anchor-check context that pins the served preapproval to the named one */
function namedPreapprovalContext(
  preapprovalParameters: Readonly<Record<string, string>>
): FlowContext {
  const named = preapprovalParameters["preapproval"];
  return named === undefined ? {} : { namedPreapprovalContractId: named };
}

/** Transfer flow parameters for a read that uses only the other roles: the service reads no preapproval list */
const TRANSFER_FLOW_WITHOUT_PREAPPROVAL: Readonly<Record<string, string>> = {
  "omit-preapproval": "true",
};

/** The flow parameters that name a caller-supplied preapproval contract id */
function preapprovalFlowParameters(
  preapprovalContractId: string | undefined
): Readonly<Record<string, string>> {
  return preapprovalContractId === undefined
    ? {}
    : { preapproval: parseCantonContractId(preapprovalContractId) };
}

function modeOf(tokenConfig: NttTokenConfig): Ntt.Mode {
  return tokenConfig === "LockUnlock" ? "locking" : "burning";
}

function tokenConfigOf(mode: Ntt.Mode): NttTokenConfig {
  return mode === "locking" ? "LockUnlock" : "BurnMint";
}

/** An error for an Ntt method that Canton does not have */
function unsupported(method: string, why: string): Error {
  return new Error(`CantonNtt.${method} is unsupported: ${why}`);
}

const HEX_32 = /^(?:0x)?[0-9a-fA-F]{64}$/;

function hex32(text: string, what: string): string {
  if (!HEX_32.test(text))
    throw new Error(`${what} must be 32 bytes of hex, got "${text}"`);
  return text.replace(/^0x/, "").toLowerCase();
}

/** A peer address as 32 bytes of hex: a universal or native address, or a string of the chain */
function peerAddressHex(
  address: { toUniversalAddress(): UniversalAddress } | string,
  chain: Chain,
  what: string
): string {
  const universal =
    typeof address !== "string"
      ? address.toUniversalAddress()
      : HEX_32.test(address)
        ? new UniversalAddress(hex32(address, what))
        : toUniversal(chain, address);
  const hex = encoding.hex.encode(universal.toUint8Array());
  if (/^0+$/.test(hex)) throw new Error(`${what} is the zero address`);
  return hex;
}

/** Bounds of NttManager.tokenDecimals; the Daml Decimal scale is the upper one */
const MANAGER_TOKEN_DECIMALS_MIN = 0;
const MANAGER_TOKEN_DECIMALS_MAX = DAML_DECIMAL_SCALE;

function checkConfiguredTokenDecimals(
  tokenDecimals: number | undefined
): number {
  if (
    tokenDecimals === undefined ||
    !Number.isInteger(tokenDecimals) ||
    tokenDecimals < MANAGER_TOKEN_DECIMALS_MIN ||
    tokenDecimals > MANAGER_TOKEN_DECIMALS_MAX
  )
    throw new Error(
      `contracts.ntt.tokenDecimals must be an integer from ${MANAGER_TOKEN_DECIMALS_MIN} to ${MANAGER_TOKEN_DECIMALS_MAX} ` +
        `(the NttManager's tokenDecimals), got ${tokenDecimals}`
    );
  return tokenDecimals;
}

/** What the flow service's GuardianGovernanceReplayNode says of a VAA digest; unverified, the ledger decides on submit */
type ServedDigestReport =
  | { kind: "consumed" }
  | { kind: "notConsumed" }
  | { kind: "nodeFailsAnchorCheck"; anchorError: NttAnchorError }
  | { kind: "noAnswer" };

function servedDigestReportOf(
  servedNodeRecordsDigest: boolean
): ServedDigestReport {
  return servedNodeRecordsDigest
    ? { kind: "consumed" }
    : { kind: "notConsumed" };
}

/** The clause of a redeem refusal before submission on what the flow service reports of the digest */
function servedDigestReportClause(report: ServedDigestReport): string {
  switch (report.kind) {
    case "consumed":
      return "the flow service reports the digest consumed (unverified; the ledger decides on submit)";
    case "notConsumed":
      return "the flow service reports the digest not consumed (unverified; the ledger decides on submit)";
    case "nodeFailsAnchorCheck":
      return `the flow service returned a node that fails the anchor check (${report.anchorError.message})`;
    case "noAnswer":
      return "the flow service did not answer whether the digest is consumed";
  }
}

function checkPeerDecimals(decimals: number): void {
  if (!Number.isInteger(decimals) || decimals < 1 || decimals > 255)
    throw new Error(
      `The peer token decimals must be an integer from 1 to 255, got ${decimals}`
    );
}

/** The manager summary form of an NttManager read from a ledger */
function summaryOf(own: OwnNttManager): NttManagerSummary {
  const { manager } = own;
  return {
    managerAddress: manager.managerAddress,
    contractId: own.contract.contractId,
    chainId: manager.chainId,
    managerId: manager.managerId,
    tokenConfig: manager.tokenConfig,
    instrumentId: { ...manager.instrumentId },
    reserveCustodian: manager.reserveCustodian,
    paused: manager.paused,
    tokenDecimals: manager.tokenDecimals,
    admin: manager.admin,
    peers: new Map(manager.peers),
  };
}

/** The fields where two summaries of one manager contract differ */
function summaryDifferences(
  own: NttManagerSummary,
  served: NttManagerSummary
): string[] {
  const differences: string[] = [];
  const compare = (field: string, ownValue: unknown, servedValue: unknown) => {
    if (ownValue !== servedValue) differences.push(field);
  };
  compare("tokenConfig", own.tokenConfig, served.tokenConfig);
  compare("paused", own.paused, served.paused);
  compare("admin", own.admin, served.admin);
  compare("reserveCustodian", own.reserveCustodian, served.reserveCustodian);
  compare("chainId", own.chainId, served.chainId);
  compare("managerId", own.managerId, served.managerId);
  compare(
    "instrumentId.admin",
    own.instrumentId.admin,
    served.instrumentId.admin
  );
  compare("instrumentId.id", own.instrumentId.id, served.instrumentId.id);
  if (served.tokenDecimals !== undefined)
    compare("tokenDecimals", own.tokenDecimals, served.tokenDecimals);
  if (served.peers !== undefined) {
    const ownPeers = own.peers ?? new Map<number, NttPeerView>();
    const chains = new Set([...ownPeers.keys(), ...served.peers.keys()]);
    for (const chainId of chains) {
      const mine = ownPeers.get(chainId);
      const theirs = served.peers.get(chainId);
      if (
        !mine ||
        !theirs ||
        mine.managerAddress !== theirs.managerAddress ||
        mine.transceiverAddress !== theirs.transceiverAddress ||
        mine.decimals !== theirs.decimals
      )
        differences.push(`peers[${chainId}]`);
    }
  }
  return differences;
}

/** The shape of options.inputHoldingCids: 1 to INPUT_HOLDINGS_MAX distinct contract ids */
function parsePinnedInputHoldingCids(
  inputHoldingCids: readonly string[]
): readonly string[] {
  if (
    inputHoldingCids.length < 1 ||
    inputHoldingCids.length > INPUT_HOLDINGS_MAX
  )
    throw new Error(
      `options.inputHoldingCids must name 1 to ${INPUT_HOLDINGS_MAX} holdings, got ${inputHoldingCids.length}; nothing has been submitted`
    );
  const seen = new Set<string>();
  for (const holdingCid of inputHoldingCids) {
    parseCantonContractId(holdingCid);
    if (seen.has(holdingCid))
      throw new Error(
        `pinned input holding ${holdingCid} is named twice; nothing has been submitted`
      );
    seen.add(holdingCid);
  }
  return [...inputHoldingCids];
}

/**
 * The pinned input holdings, checked against the owner's active holdings: each is active, owned by `owner`,
 * unlocked and of the instrument, and together they cover `amountAtScale` (units of `scale` decimals).
 *
 * SECURITY: a retry pins the holdings of its first submission. A committed first command archived them, so the
 * retry stops here, and the ledger refuses it again if a holding was archived after this read. Burning relies
 * on BurnMintFactory_BurnMint of the gg-administered factory archiving the inputs. Locking relies on the
 * CIP-0056 registry's TransferFactory_Transfer archiving every input holding: Cip56.daml checks the amounts
 * and that no change holding reuses an input (checkSenderOutflowEqualsAmount); the archive of the inputs is the registry's.
 */
export function checkPinnedInputHoldings(
  holdings: readonly CantonHolding[],
  pinnedHoldingCids: readonly string[],
  owner: string,
  instrumentId: CantonInstrumentId,
  amountAtScale: bigint,
  scale: number
): string[] {
  parsePinnedInputHoldingCids(pinnedHoldingCids);
  let pinnedAtScale = 0n;
  for (const holdingCid of pinnedHoldingCids) {
    const holding = holdings.find(
      (candidate) => candidate.contractId === holdingCid
    );
    if (holding === undefined || holding.owner !== owner)
      throw new Error(
        `pinned input holding ${holdingCid} is not an active holding of ${owner}: the first command committed, or the holding was spent elsewhere; the first command can no longer commit; nothing has been submitted`
      );
    if (!sameInstrument(holding.instrumentId, instrumentId))
      throw new Error(
        `pinned input holding ${holdingCid} is of instrument ${holding.instrumentId.id}, not ${instrumentId.id} (admin ${instrumentId.admin}); nothing has been submitted`
      );
    if (holding.locked)
      throw new Error(
        `pinned input holding ${holdingCid} is locked; nothing has been submitted`
      );
    pinnedAtScale += holdingAmountRaw(holding.amount, scale);
  }
  if (pinnedAtScale < amountAtScale)
    throw new Error(
      `the pinned input holdings cover ${pinnedAtScale} units of ${scale} decimals; ${amountAtScale} needed; nothing has been submitted`
    );
  return [...pinnedHoldingCids];
}

function randomNonce(): number {
  const bytes = new Uint32Array(1);
  globalThis.crypto.getRandomValues(bytes);
  return bytes[0]!;
}

function sleep(ms: number): Promise<void> {
  return ms > 0
    ? new Promise((resolve) => setTimeout(resolve, ms))
    : Promise.resolve();
}

/**
 * The NTT protocol on Canton. Reads come from the NTT flow service; submissions depend on the anchored
 * NttManager blob of a flow. Transfers and redeems are one command each; the unsigned transaction carries a
 * rebuild function for stale-contract rejections.
 */
export class CantonNtt<N extends Network, C extends CantonChains>
  implements Ntt<N, C>
{
  /** The configured guardianGovernance party (contracts.coreBridge) */
  readonly guardianGovernance: string;
  /** The configured manager address, lowercase hex */
  readonly managerAddress: string;
  /** contracts.ntt.tokenDecimals: the scale of every amount this client takes or returns */
  readonly tokenDecimals: number;
  readonly nttPackageIds: readonly string[];
  readonly corePackageIds: readonly string[];
  readonly options: CantonNttOptions;
  private defaultFlowSource: NttFlowSource | undefined;
  private defaultFeeRegistry: CantonTokenRegistry | undefined;
  private defaultTokenRegistry: CantonTokenRegistry | undefined;

  constructor(
    readonly network: N,
    readonly chain: C,
    readonly connection: CantonLedgerClient,
    readonly contracts: Contracts & { ntt?: CantonNttContracts },
    _version?: string,
    options: CantonNttOptions = {}
  ) {
    if (!contracts.ntt) throw new Error("NTT contracts not found");
    if (!contracts.coreBridge)
      throw new Error(
        `No guardianGovernance party (contracts.coreBridge) is configured for Canton ${network}`
      );
    this.guardianGovernance = parseCantonPartyId(contracts.coreBridge);
    this.managerAddress = hex32(contracts.ntt.manager, "contracts.ntt.manager");
    this.tokenDecimals = checkConfiguredTokenDecimals(
      contracts.ntt.tokenDecimals
    );
    const settings = contracts.ntt.canton ?? {};
    if (settings.reserveCustodian !== undefined)
      parseCantonPartyId(settings.reserveCustodian);
    if (settings.custodianPreapprovalContractId !== undefined) {
      parseCantonContractId(settings.custodianPreapprovalContractId);
      if (settings.mode === "burning")
        throw new Error(
          "contracts.ntt.canton.custodianPreapprovalContractId names a TransferPreapproval of the lock/unlock reserve; a burning deployment has none"
        );
    }
    if (settings.feeInstrument !== undefined)
      parseCantonPartyId(settings.feeInstrument.admin);
    this.nttPackageIds = pinnedNttPackageIds(network, settings.nttPackageIds);
    this.corePackageIds = pinnedCorePackageIds(
      network,
      settings.corePackageIds
    );
    this.options = options;
  }

  /** A client with options (flow source, fetch, rebuild delay, readers) */
  static withOptions<N extends Network, C extends CantonChains>(
    network: N,
    chain: C,
    connection: CantonLedgerClient,
    contracts: Contracts & { ntt?: CantonNttContracts },
    options: CantonNttOptions
  ): CantonNtt<N, C> {
    return new CantonNtt(
      network,
      chain,
      connection,
      contracts,
      undefined,
      options
    );
  }

  /**
   * Builds the client from the platform config; it must hold exactly one Canton chain with `contracts.ntt`.
   * Chains of other platforms are ignored: a Wormhole instance passes every chain of the network.
   */
  static async fromRpc<N extends Network>(
    connection: CantonLedgerClient,
    config: ChainsConfig<N, CantonPlatformType>
  ): Promise<CantonNtt<N, CantonChains>> {
    const configured = Object.entries(config).filter(
      ([chain, chainConfig]) =>
        !!chainConfig && chainToPlatform.get(chain) === "Canton"
    );
    if (configured.length !== 1)
      throw new Error(
        `CantonNtt.fromRpc needs exactly one configured Canton chain, found ${configured.length}`
      );
    const [chain, chainConfig] = configured[0]! as [
      CantonChains,
      (typeof config)[CantonChains],
    ];
    const contracts = chainConfig!.contracts as Contracts & {
      ntt?: CantonNttContracts;
    };
    if (!contracts.ntt) throw new Error("NTT contracts not found");
    return new CantonNtt(
      chainConfig!.network as N,
      chain,
      connection,
      contracts
    );
  }

  private get settings(): CantonNttSettings {
    return this.contracts.ntt!.canton ?? {};
  }

  /** The flow source: configured, else the flow service at the configured or network URL */
  flowSource(): NttFlowSource {
    if (this.options.flowSource) return this.options.flowSource;
    if (!this.defaultFlowSource) {
      const baseUrl =
        this.settings.flowServiceUrl ?? nttFlowServiceUrls[this.network];
      if (!baseUrl)
        throw new Error(
          `No NTT flow source is configured and Canton ${this.network} has no flow service URL; set contracts.ntt.canton.flowServiceUrl`
        );
      this.defaultFlowSource = new HttpNttFlowSource({
        baseUrl,
        ...(this.options.fetch ? { fetch: this.options.fetch } : {}),
      });
    }
    return this.defaultFlowSource;
  }

  /** The configured instrument, when contracts.ntt.token is one */
  private configuredInstrument() {
    const token = this.contracts.ntt!.token;
    if (!token || CantonAddress.kindOf(token) !== "instrument")
      return undefined;
    return new CantonAddress(token).toInstrument();
  }

  /** The anchor policy of this deployment */
  anchorPolicy(): NttAnchorPolicy {
    const instrument = this.configuredInstrument();
    return {
      guardianGovernance: this.guardianGovernance,
      managerAddress: this.managerAddress,
      nttPackageIds: this.nttPackageIds,
      corePackageIds: this.corePackageIds,
      ...(this.settings.reserveCustodian !== undefined
        ? { reserveCustodian: this.settings.reserveCustodian }
        : {}),
      ...(this.settings.mode !== undefined
        ? { tokenConfig: tokenConfigOf(this.settings.mode) }
        : {}),
      ...(instrument ? { instrument } : {}),
    };
  }

  /** The /v1/managers entry of the configured manager; display only. */
  async managerSummary(): Promise<NttManagerSummary> {
    const manager = await this.flowSource().manager(this.managerAddress);
    if (manager === undefined)
      throw new Error(
        `The NTT flow service lists 0 managers with address ${this.managerAddress}`
      );
    return manager;
  }

  /** The active contracts of a template of the pinned ntt packages in a party's own view */
  private async ownContracts(
    party: string,
    moduleAndEntity: string,
    role: string
  ): Promise<DisclosedContract[]> {
    const contracts = await this.connection.activeContracts(
      parseCantonPartyId(party),
      {
        kind: "templates",
        templateIds: [`#${NTT_PACKAGE_NAME}:${moduleAndEntity}`],
      },
      { includeCreatedEventBlob: true }
    );
    // another ntt package has an unknown layout
    return contracts
      .map((active) => disclosedContractFromActive(active, role))
      .filter((contract) =>
        this.nttPackageIds.includes(
          parseCantonTemplateId(contract.templateId).packageId
        )
      );
  }

  /**
   * The configured NttManager from a party's own active contract set (admin and other signatories see it).
   * Passes the manager checks (anchor.ts checkManagerContract). Undefined when the party sees none.
   */
  async ownManager(
    party: string,
    policy: NttAnchorPolicy = this.readPolicy()
  ): Promise<OwnNttManager | undefined> {
    const matches: DisclosedContract[] = [];
    for (const contract of await this.ownContracts(
      party,
      NTT_TEMPLATES.NttManager,
      FLOW_ROLES.NttManager
    )) {
      let address: string;
      try {
        address = decodeNttManager(
          createArgumentToJson(
            readCreatedEventBlob(contract.createdEventBlob).createArgument,
            NTT_MANAGER_LAYOUT
          )
        ).managerAddress;
      } catch (err) {
        throw new NttAnchorError(
          `NttManager ${contract.contractId} in the view of ${party}: ${(err as Error).message}`
        );
      }
      if (address === this.managerAddress) matches.push(contract);
    }
    if (matches.length > 1)
      throw new NttAnchorError(
        `${party} sees ${matches.length} active NttManagers with address ${this.managerAddress}`
      );
    if (matches.length === 0) return undefined;
    return {
      manager: checkManagerContract(matches[0]!, policy),
      contract: matches[0]!,
    };
  }

  /**
   * Read policy: the configured token, mode and custodian are left to the getters to compare.
   */
  private readPolicy(): NttAnchorPolicy {
    const {
      instrument: _instrument,
      tokenConfig: _tokenConfig,
      reserveCustodian: _reserveCustodian,
      ...policy
    } = this.anchorPolicy();
    return policy;
  }

  /**
   * The manager as the getters read it. With options.adminParty set and the manager in its own view, that view
   * wins and /v1/managers is a cross-check: a differing field is an error; a different contract or an unreadable
   * entry is ignored. Otherwise /v1/managers is the answer.
   */
  async managerState(): Promise<NttManagerSummary> {
    const party = this.options.adminParty;
    const own = party === undefined ? undefined : await this.ownManager(party);
    if (!own) return this.managerSummary();
    const state = summaryOf(own);
    let served: NttManagerSummary;
    try {
      served = await this.managerSummary();
    } catch {
      return state;
    }
    if (served.contractId !== state.contractId) return state;
    const differences = summaryDifferences(state, served);
    if (differences.length > 0)
      throw new Error(
        `The /v1/managers entry of NttManager ${state.contractId} differs from the contract in the view of ${party} on ${differences.join(", ")}`
      );
    return state;
  }

  /**
   * A flow after the anchor checks (layers 1 to 3); its NttManager blob gives the manager fields.
   */
  async verifiedFlow(
    flow: NttFlowName,
    parameters: Readonly<Record<string, string>>,
    context: FlowContext = {},
    policy: NttAnchorPolicy = this.anchorPolicy()
  ): Promise<VerifiedNttFlow> {
    // manager is fixed to this deployment
    if ("manager" in parameters)
      throw new Error("A flow parameter cannot name the manager");
    const source = this.flowSource();
    const [served, summary] = await Promise.all([
      source.flow(flow, { manager: this.managerAddress, ...parameters }),
      source.manager(this.managerAddress),
    ]);
    return verifyFlow(
      served,
      summary === undefined ? [] : [summary],
      policy,
      context
    );
  }

  /**
   * Manager fields from the anchored blob of the transfer flow. Token and mode are unpinned so verifyAddresses
   * can report them.
   */
  async verifiedManager(): Promise<NttManagerView> {
    const {
      instrument: _instrument,
      tokenConfig: _tokenConfig,
      ...policy
    } = this.anchorPolicy();
    return (
      await this.verifiedFlow(
        "transfer",
        TRANSFER_FLOW_WITHOUT_PREAPPROVAL,
        { uses: [FLOW_ROLES.NttManager] },
        policy
      )
    ).manager;
  }

  async getMode(): Promise<Ntt.Mode> {
    return modeOf((await this.managerState()).tokenConfig);
  }

  async isPaused(): Promise<boolean> {
    return (await this.managerState()).paused;
  }

  /** The manager's admin: from the admin's own view when options.adminParty sees it (managerState) */
  async getOwner(): Promise<AccountAddress<C>> {
    return new CantonAddress(
      (await this.managerState()).admin
    ) as unknown as AccountAddress<C>;
  }

  async getPauser(): Promise<AccountAddress<C> | null> {
    return null;
  }

  /** One transceiver, so the threshold is always 1 */
  async getThreshold(): Promise<number> {
    return 1;
  }

  /** The reserve custodian; it must equal the configured one when the config has it */
  async getCustodyAddress(): Promise<string> {
    const { reserveCustodian } = await this.managerState();
    const configured = this.settings.reserveCustodian;
    if (configured !== undefined && configured !== reserveCustodian)
      throw new Error(
        `The flow service names reserveCustodian ${reserveCustodian}, the config ${configured}`
      );
    return reserveCustodian;
  }

  /**
   * Token decimals: the configured contracts.ntt.tokenDecimals. Throws when the flow service's /v1/managers
   * summary names other decimals; a failed summary read leaves the configured value.
   */
  async getTokenDecimals(): Promise<number> {
    let served: number | undefined;
    try {
      served = (await this.managerState()).tokenDecimals;
    } catch {
      return this.tokenDecimals;
    }
    if (served !== undefined && served !== this.tokenDecimals)
      throw new Error(
        `The NttManager has tokenDecimals ${served}, the config ${this.tokenDecimals}`
      );
    return this.tokenDecimals;
  }

  private configuredPeer<PC extends Chain>(
    chain: PC
  ): { manager: UniversalAddress; tokenDecimals?: number } | undefined {
    const peer = this.contracts.ntt!.peers?.[chain];
    if (!peer) return undefined;
    const manager = HEX_32.test(peer.manager)
      ? new UniversalAddress(hex32(peer.manager, `peers.${chain}.manager`))
      : toUniversal(chain, peer.manager);
    return {
      manager,
      ...(peer.tokenDecimals !== undefined
        ? { tokenDecimals: peer.tokenDecimals }
        : {}),
    };
  }

  /**
   * Peer of a chain from the manager's peer table; a configured peer must agree. A table that was read
   * and has no entry gives null. The configured peer is used only when the table cannot be read.
   * Inbound limit is 0 (no rate limits).
   */
  async getPeer<PC extends Chain>(chain: PC): Promise<Ntt.Peer<PC> | null> {
    const configured = this.configuredPeer(chain);
    let servedPeers: NttManagerSummary["peers"];
    try {
      servedPeers = (await this.managerState()).peers;
    } catch (err) {
      if (!configured) throw err;
    }
    const served = servedPeers?.get(toChainId(chain));
    if (served && configured) {
      if (
        !configured.manager.equals(new UniversalAddress(served.managerAddress))
      )
        throw new Error(
          `The NttManager peer of ${chain} is ${served.managerAddress}, the config ${configured.manager}`
        );
      if (
        configured.tokenDecimals !== undefined &&
        configured.tokenDecimals !== served.decimals
      )
        throw new Error(
          `The NttManager peer of ${chain} has ${served.decimals} decimals, the config ${configured.tokenDecimals}`
        );
    }
    if (served)
      return {
        address: {
          chain,
          address: new UniversalAddress(served.managerAddress),
        } as ChainAddress<PC>,
        tokenDecimals: served.decimals,
        inboundLimit: 0n,
      };
    if (servedPeers !== undefined || !configured) return null;
    if (configured.tokenDecimals === undefined)
      throw new Error(`The configured peer of ${chain} has no tokenDecimals`);
    return {
      address: { chain, address: configured.manager } as ChainAddress<PC>,
      tokenDecimals: configured.tokenDecimals,
      inboundLimit: 0n,
    };
  }

  /** The peer transceiver of a chain, from the manager summary */
  async getTransceiverPeer<PC extends Chain>(
    ix: number,
    chain: PC
  ): Promise<ChainAddress<PC> | null> {
    if (ix !== 0) return null;
    const peer = (await this.managerState()).peers?.get(toChainId(chain));
    return peer
      ? ({
          chain,
          address: new UniversalAddress(peer.transceiverAddress),
        } as ChainAddress<PC>)
      : null;
  }

  /** The configured transceiver address, lowercase hex */
  transceiverAddress(): string {
    const configured = this.contracts.ntt!.transceiver["wormhole"];
    if (!configured)
      throw new Error(
        "No wormhole transceiver is configured (contracts.ntt.transceiver.wormhole)"
      );
    return hex32(configured, "contracts.ntt.transceiver.wormhole");
  }

  async getTransceiver(
    ix: number
  ): Promise<NttTransceiver<N, C, Ntt.Attestation> | null> {
    if (ix !== 0) return null;
    return new CantonNttWormholeTransceiver(this);
  }

  async getTransceiverType(transceiverIndex: number = 0): Promise<string> {
    if (transceiverIndex !== 0)
      throw new Error(
        `Transceiver index ${transceiverIndex} is not supported: Canton has one transceiver`
      );
    return "wormhole";
  }

  /**
   * Differences between config and anchored manager: transceiver address (recomputed from gg and the
   * transceiver emitter id), token, decimals, reserve custodian. Null when none.
   */
  async verifyAddresses(): Promise<Partial<Ntt.Contracts> | null> {
    const manager = await this.verifiedManager();
    const mismatches: Partial<Ntt.Contracts> = {};
    const transceiver = encoding.hex.encode(
      emitterAddress(
        this.guardianGovernance,
        this.guardianGovernance,
        manager.transceiverEmitterId
      ).toUint8Array()
    );
    const configuredTransceiver = this.contracts.ntt!.transceiver["wormhole"];
    if (
      configuredTransceiver === undefined ||
      !HEX_32.test(configuredTransceiver) ||
      hex32(configuredTransceiver, "transceiver") !== transceiver
    )
      mismatches.transceiver = { wormhole: transceiver };
    const token = `${manager.instrumentId.admin}/${manager.instrumentId.id}`;
    if (this.contracts.ntt!.token !== token) mismatches.token = token;
    if (this.tokenDecimals !== manager.tokenDecimals)
      mismatches.tokenDecimals = manager.tokenDecimals;
    return Object.keys(mismatches).length > 0 ? mismatches : null;
  }

  /** The core message fee, in 10^-10 units of the fee instrument (read from the anchored CoreState) */
  async quoteDeliveryPrice(
    _destination: Chain,
    _options: Ntt.TransferOptions
  ): Promise<bigint> {
    return flowCoreState(
      await this.verifiedFlow("transfer", TRANSFER_FLOW_WITHOUT_PREAPPROVAL, {
        uses: [FLOW_ROLES.NttManager, FLOW_ROLES.CoreState],
      })
    ).messageFee;
  }

  // fixed "no limit" values

  async getCurrentOutboundCapacity(): Promise<bigint> {
    return 0n;
  }

  async getOutboundLimit(): Promise<bigint> {
    return 0n;
  }

  async getCurrentInboundCapacity<PC extends Chain>(
    _fromChain: PC
  ): Promise<bigint> {
    return 0n;
  }

  async getInboundLimit<PC extends Chain>(_fromChain: PC): Promise<bigint> {
    return 0n;
  }

  async getRateLimitDuration(): Promise<bigint> {
    return 0n;
  }

  async getIsTransferInboundQueued(
    _attestation: Ntt.Attestation
  ): Promise<boolean> {
    return false;
  }

  async getInboundQueuedTransfer<PC extends Chain>(
    _fromChain: PC,
    _transceiverMessage: Ntt.Message
  ): Promise<Ntt.InboundQueuedTransfer<C> | null> {
    return null;
  }

  /**
   * Whether the VAA's digest is in the consumed set of the covering GuardianGovernanceReplayNode (gg, namespace the
   * manager's). Release and Mint consume the digest in the delivering transaction, so consumed means completed.
   * The node comes from the set-peer flow, which serves the covering node of any digest in either mode.
   *
   * SECURITY: the answer is the flow service's word; the node blob is not bound to a contract, so a hostile
   * service can forge it. True is final with an honest service; false is as fresh as its view (anchor.ts
   * flowReplayNodeRecordsDigest). A wrong answer costs no funds: Release and Mint check replay state on the ledger.
   * Advisory only: the NTT route advances a Canton transfer on the redeem's ledger answer, not on this.
   */
  async getIsExecuted(attestation: Ntt.Attestation): Promise<boolean> {
    this.checkInboundVaa(attestation);
    return this.servedReplayNodeRecordsDigest(vaaDigest(attestation.hash));
  }

  /** Whether the covering GuardianGovernanceReplayNode of the set-peer flow records `digest`; the flow service's word */
  private async servedReplayNodeRecordsDigest(
    digest: string
  ): Promise<boolean> {
    const flow = await this.verifiedFlow(
      "set-peer",
      { digest },
      {
        uses: [
          FLOW_ROLES.NttManager,
          FLOW_ROLES.coveringGuardianGovernanceReplayNode,
        ],
      }
    );
    return flowReplayNodeRecordsDigest(flow, digest);
  }

  /**
   * Same as getIsExecuted: Canton has no attest-before-execute step, so approved means consumed.
   */
  async getIsApproved(attestation: Ntt.Attestation): Promise<boolean> {
    return this.getIsExecuted(attestation);
  }

  /**
   * Whether a rejection of this VAA's redeem, thrown by a Canton signer, is the ledger's answer that the digest
   * is consumed (redeemRejection.ts). Unlike getIsExecuted, this is ledger evidence.
   */
  redeemRejectionProvesDigestConsumed(
    rejection: unknown,
    attestation: Ntt.Attestation
  ): boolean {
    this.checkInboundVaa(attestation);
    return redeemRejectionProvesDigestConsumed(
      rejection,
      vaaDigest(attestation.hash),
      this.corePackageIds
    );
  }

  // Admin methods: the admin signs each (payer argument, else options.adminParty). When gg is admin they refuse;
  // use the governance VAA choices (SetPeerByVaa, SetPausedByVaa, ProposeAdminTransferByVaa, AcceptAdminTransferByVaa,
  // SetFactoryByVaa), which this client does not build.

  /** The admin party of an admin method: the payer, else options.adminParty */
  private adminPartyOf(
    payer: AccountAddress<C> | undefined,
    method: string
  ): string {
    if (payer !== undefined)
      return new CantonAddress(payer as unknown as AnyCantonAddress).toParty();
    if (this.options.adminParty !== undefined)
      return parseCantonPartyId(this.options.adminParty);
    throw new Error(
      `CantonNtt.${method} needs the admin party: pass the payer, or set options.adminParty`
    );
  }

  /** The NttManager in the admin's own view; the party must be its admin, and not gg */
  async adminManager(admin: string, action: string): Promise<OwnNttManager> {
    const own = await this.ownManager(admin, this.anchorPolicy());
    if (!own)
      throw new Error(
        `${admin} sees no active NttManager with address ${this.managerAddress} on the connected participant; only the deployment's admin, hosted there, can ${action}`
      );
    if (own.manager.admin !== admin)
      throw new Error(
        `${admin} is not the admin of NttManager ${this.managerAddress}; its admin is ${own.manager.admin}`
      );
    if (admin === this.guardianGovernance)
      throw new Error(
        `The admin of NttManager ${this.managerAddress} is guardianGovernance: to ${action} is a governance action there, relayed with a guardian-signed VAA, not a command of this client`
      );
    return own;
  }

  /** The registry of the core's fee instrument: options.feeRegistry, else one for the configured URL */
  private feeRegistry(): CantonTokenRegistry | undefined {
    if (this.options.feeRegistry) return this.options.feeRegistry;
    if (this.settings.feeRegistryUrl === undefined) return undefined;
    this.defaultFeeRegistry ??= new CantonTokenRegistry({
      baseUrl: this.settings.feeRegistryUrl,
      ...(this.options.fetch ? { fetch: this.options.fetch } : {}),
    });
    return this.defaultFeeRegistry;
  }

  /** The registry of the deployment's instrument: options.tokenRegistry, else one for the configured URL */
  private tokenRegistry(): CantonTokenRegistry | undefined {
    if (this.options.tokenRegistry) return this.options.tokenRegistry;
    if (this.settings.tokenRegistryUrl === undefined) return undefined;
    this.defaultTokenRegistry ??= new CantonTokenRegistry({
      baseUrl: this.settings.tokenRegistryUrl,
      ...(this.options.fetch ? { fetch: this.options.fetch } : {}),
    });
    return this.defaultTokenRegistry;
  }

  /**
   * The transfer context of the instrument's registry for a lock or a release, when the flow does not serve
   * the committed TransferFactory: the flow service names the factory of a registry (the Canton Coin factory,
   * for example) missing. Returns undefined when the flow serves the factory (a token-cip0056 CoinFactory).
   *
   * SECURITY: the registry is trusted for liveness only. Its factory must be the contract that the anchored
   * manager commits, it must be disclosed, and the instrument admin of the anchored manager must sign it. The
   * ledger exercises the committed factory only, and the code of the instrument checks the other contracts of
   * the context. The transfer must settle in one step, as the manager requires: the registry must name it a
   * direct transfer or a transfer to the sender.
   */
  private async registryTransfer(
    flow: VerifiedNttFlow,
    what: string,
    sender: string,
    receiver: string,
    amountAtDamlScale: bigint,
    inputHoldingCids: readonly string[]
  ): Promise<
    | { extraArgs: DamlJson; disclosedContracts: DisclosedContractRef[] }
    | undefined
  > {
    if (flow.roles.has(FLOW_ROLES.committedTransferFactory)) return undefined;
    const { manager } = flow;
    const instrument = `${manager.instrumentId.id} (admin ${manager.instrumentId.admin})`;
    if (manager.factory.tag !== "TransferFactoryCid")
      throw new NttAnchorError(
        `the NttManager commits a ${manager.factory.tag}, not a TransferFactory`
      );
    const registry = this.tokenRegistry();
    if (!registry)
      throw new NttAnchorError(
        `the flow service does not serve the TransferFactory ${manager.factory.contractId} that the NttManager commits: it is a factory of the registry of ${instrument}; ${what} needs that registry (options.tokenRegistry or contracts.ntt.canton.tokenRegistryUrl)`
      );
    const now = Date.now();
    const factory = await registry.transferFactory(
      transferFactoryArgument({
        instrumentId: manager.instrumentId,
        sender,
        receiver,
        amount: decimalFromRaw(amountAtDamlScale),
        requestedAt: new Date(now - REGISTRY_TRANSFER_REQUESTED_AT_MARGIN_MS),
        executeBefore: new Date(now + REGISTRY_TRANSFER_VALID_MS),
        inputHoldingCids,
      })
    );
    if (factory.factoryId !== manager.factory.contractId)
      throw new NttAnchorError(
        `the registry of ${instrument} names the TransferFactory ${factory.factoryId}; the NttManager commits ${manager.factory.contractId}`
      );
    let disclosedContracts: DisclosedContractRef[];
    try {
      checkRegistryFactory(factory, manager.instrumentId.admin);
      disclosedContracts = factory.choiceContext.disclosedContracts;
      checkContractsAreOnSynchronizer(
        disclosedContracts,
        flow.synchronizerId,
        "The registry contract",
        "NttManager"
      );
    } catch (err) {
      throw new NttAnchorError((err as Error).message);
    }
    if (factory.transferKind === "offer")
      throw new NttAnchorError(
        `the registry of ${instrument} settles a transfer from ${sender} to ${receiver} only as an offer that the receiver accepts; ${what} needs a transfer that settles in one step: ${receiver} needs a transfer preapproval of the instrument`
      );
    return {
      extraArgs: {
        context: factory.choiceContext.choiceContextData as unknown as DamlJson,
        meta: { values: {} },
      },
      disclosedContracts,
    };
  }

  /**
   * The terms of the core message fee, from the anchored CoreState blob of a verified flow. The ledger checks
   * that blob in a Transfer and a SetPeer, which use the CoreState; it does not in the command that allocates
   * the fee. There a wrong term can lock the payer's funds until the allocation expires, and cannot move
   * them: only the payer executes or withdraws its allocation. contracts.ntt.canton.feeInstrument pins the
   * instrument, and with it the admin whose factory code the allocation runs.
   */
  private messageFeeTerms(flow: VerifiedNttFlow): CoreFeeTerms {
    const state = flowCoreState(flow);
    const expected = this.settings.feeInstrument;
    if (expected && !sameInstrument(expected, state.feeInstrument))
      throw new NttAnchorError(
        `the CoreState names the fee instrument ${state.feeInstrument.id} (admin ${state.feeInstrument.admin}), not the configured ${expected.id} (admin ${expected.admin})`
      );
    return {
      fee: state.messageFee,
      feeInstrument: state.feeInstrument,
      feeRecipient: state.feeRecipient,
      guardianGovernance: this.guardianGovernance,
      synchronizerId: flow.synchronizerId,
    };
  }

  /**
   * The allocation that pays the core message fee of a command of `payer`; undefined at fee zero. `what` names
   * the command in the refusal when the fee is above zero and no allocation can be found.
   */
  private async messageFeeAllocation(
    payer: string,
    flow: VerifiedNttFlow,
    what: string,
    callerFeeAllocation?: CantonFeeAllocation
  ): Promise<CantonFeeAllocation | undefined> {
    const terms = this.messageFeeTerms(flow);
    if (terms.fee === 0n) {
      if (callerFeeAllocation)
        throw new NttAnchorError(
          "the core message fee is zero; the core refuses a fee allocation when no fee is due"
        );
      return undefined;
    }
    let feeAllocation = callerFeeAllocation;
    if (feeAllocation) checkFeeAllocationIsWellFormed(feeAllocation);
    else {
      const registry = this.feeRegistry();
      if (!registry)
        throw new NttAnchorError(
          `the core message fee is ${terms.fee} (10^-10 units of the fee instrument); ${what} needs an allocation of the fee: configure the registry of the fee instrument (options.feeRegistry or contracts.ntt.canton.feeRegistryUrl)`
        );
      feeAllocation = await findFeeAllocation(
        this.connection,
        registry,
        payer,
        terms
      );
    }
    checkContractsAreOnSynchronizer(
      feeAllocation.disclosedContracts ?? [],
      flow.synchronizerId,
      "Fee contract",
      "NttManager"
    );
    return feeAllocation;
  }

  /**
   * The transaction that allocates the core message fee for `payer`: when the fee is above zero, a fee
   * registry is configured and the payer has no allocation of the fee yet. Else undefined.
   */
  private async missingMessageFeeAllocation(
    payer: string
  ): Promise<CantonUnsignedTransaction<N, C> | undefined> {
    const registry = this.feeRegistry();
    if (!registry) return undefined;
    const feeTerms = async () =>
      this.messageFeeTerms(
        await this.verifiedFlow("transfer", TRANSFER_FLOW_WITHOUT_PREAPPROVAL, {
          uses: [FLOW_ROLES.NttManager, FLOW_ROLES.CoreState],
        })
      );
    const terms = await feeTerms();
    if (terms.fee === 0n) return undefined;
    const usable = await usableFeeAllocations(this.connection, payer, terms);
    if (usable.length > 0) return undefined;
    const plan = planFeeAllocation();
    // One command id and one plan: a rebuild selects holdings and a registry context again.
    const commandId = uniqueCommandId();
    const build = (current: CoreFeeTerms) =>
      allocateFeeEnvelope(
        this.connection,
        registry,
        payer,
        current,
        plan,
        commandId
      );
    return this.unsignedTransaction(
      await build(terms),
      "CantonNtt.allocateFee",
      async () => {
        await sleep(this.options.rebuildDelayMs ?? FLOW_REBUILD_DELAY_MS);
        return build(await feeTerms());
      }
    );
  }

  /** One exercise on a contract, with the contracts the command discloses */
  private exerciseEnvelope(
    target: DisclosedContract,
    choice: string,
    choiceArgument: unknown,
    actAs: string,
    disclosures: readonly DisclosedContractRef[],
    commandId?: string
  ): CantonCommandEnvelope {
    if (
      disclosures.some(
        (entry) => entry.synchronizerId !== target.synchronizerId
      )
    )
      throw new NttAnchorError(
        `the disclosed contracts are not on the synchronizer of the ${target.role} ${target.contractId}`
      );
    return buildCommandEnvelope({
      command: {
        ExerciseCommand: {
          templateId: target.templateId,
          contractId: target.contractId,
          choice,
          choiceArgument,
        },
      },
      actAs: [actAs],
      disclosedContracts: disclosures,
      synchronizerId: target.synchronizerId,
      packageIdSelectionPreference: [this.nttPackageIds[0]!],
      ...(commandId !== undefined ? { commandId } : {}),
    });
  }

  private async setPausedEnvelope(
    admin: string,
    paused: boolean
  ): Promise<CantonCommandEnvelope> {
    const action = paused ? "pause" : "unpause";
    const { manager, contract } = await this.adminManager(admin, action);
    if (manager.paused === paused)
      throw new Error(
        `The NttManager is already ${paused ? "paused" : "unpaused"}; nothing has been submitted`
      );
    return this.exerciseEnvelope(
      contract,
      NTT_CHOICES.SetPaused,
      setPausedArgument(paused),
      admin,
      []
    );
  }

  /**
   * SetPaused(true) as the admin. Blocks Transfer, Release and Mint; admin choices keep working. Refuses an
   * already paused manager.
   */
  async *pause(
    payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    const admin = this.adminPartyOf(payer, "pause");
    const build = () => this.setPausedEnvelope(admin, true);
    yield this.unsignedTransaction(await build(), "CantonNtt.pause", build);
  }

  /** SetPaused with newPaused = false, as the admin; see pause */
  async *unpause(
    payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    const admin = this.adminPartyOf(payer, "unpause");
    const build = () => this.setPausedEnvelope(admin, false);
    yield this.unsignedTransaction(await build(), "CantonNtt.unpause", build);
  }

  /**
   * One SetPeer command. `peerOf` derives the peer from the existing one (undefined if none) at build time,
   * so a rebuild merges into the current table.
   */
  private async setPeerEnvelope(
    admin: string,
    chain: Chain,
    peerOf: (existing: NttPeerView | undefined) => NttPeerView
  ): Promise<CantonCommandEnvelope> {
    const own = await this.adminManager(admin, "set a peer");
    const chainId = toChainId(chain);
    if (chainId === own.manager.chainId)
      throw new Error(
        `A peer cannot be on this deployment's own chain ${chain} (${chainId})`
      );
    const peer = peerOf(own.manager.peers.get(chainId));
    checkPeerDecimals(peer.decimals);
    // the admin is not a stakeholder of the CoreState and transceiver Emitter; the anchored transfer flow serves both
    // the flow's manager may trail the admin's view by the service cache; it must be the same deployment
    const flow = await this.verifiedFlow(
      "transfer",
      TRANSFER_FLOW_WITHOUT_PREAPPROVAL,
      {
        uses: [
          FLOW_ROLES.NttManager,
          FLOW_ROLES.CoreState,
          FLOW_ROLES.transceiverEmitter,
        ],
      }
    );
    if (flow.manager.transceiverEmitterId !== own.manager.transceiverEmitterId)
      throw new NttAnchorError(
        `the transfer flow's NttManager has transceiver emitter ${flow.manager.transceiverEmitterId}, the admin's ${own.manager.transceiverEmitterId}`
      );
    // SetPeer publishes a registration message; the admin pays its fee.
    const feeAllocation = await this.messageFeeAllocation(
      admin,
      flow,
      "SetPeer publishes a registration message, which"
    );
    return this.exerciseEnvelope(
      own.contract,
      NTT_CHOICES.SetPeer,
      setPeerArgument({
        chainId,
        peer,
        transceiverEmitterCid: roleContractId(
          flow,
          FLOW_ROLES.transceiverEmitter
        ),
        coreStateCid: roleContractId(flow, FLOW_ROLES.CoreState),
        // Canton finality is immediate; the registration publishes like a transfer.
        consistencyLevel: TRANSFER_CONSISTENCY_LEVEL,
        // The direct admin path self-pays (Manager.daml SetPeer).
        payer: admin,
        ...(feeAllocation ? { feeAllocation } : {}),
      }),
      admin,
      disclosedContractsWithoutDuplicates([
        ...flowDisclosures(flow, [
          FLOW_ROLES.CoreState,
          FLOW_ROLES.transceiverEmitter,
        ]),
        ...(feeAllocation?.disclosedContracts ?? []),
      ])
    );
  }

  private async *setPeerTransactions(
    method: string,
    payer: AccountAddress<C> | undefined,
    chain: Chain,
    peerOf: (existing: NttPeerView | undefined) => NttPeerView
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    const admin = this.adminPartyOf(payer, method);
    const allocate = await this.missingMessageFeeAllocation(admin);
    if (allocate) yield allocate;
    const build = () => this.setPeerEnvelope(admin, chain, peerOf);
    const rebuild = async () => {
      await sleep(this.options.rebuildDelayMs ?? FLOW_REBUILD_DELAY_MS);
      return build();
    };
    yield this.unsignedTransaction(
      await build(),
      `CantonNtt.${method} (${chain})`,
      rebuild
    );
  }

  /**
   * One SetPeer: stores peer manager address, peer transceiver address and peer token decimals, and publishes a
   * transceiver registration. Admin is the payer, else options.adminParty; it pays a core message fee above zero
   * as a transfer does (see transfer).
   * Addresses are universal or native addresses of `chain`, or 64-hex strings.
   */
  async *setPeerFull(
    chain: Chain,
    manager: { toUniversalAddress(): UniversalAddress } | string,
    transceiver: { toUniversalAddress(): UniversalAddress } | string,
    decimals: number,
    payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    checkPeerDecimals(decimals);
    const peer: NttPeerView = {
      managerAddress: peerAddressHex(
        manager,
        chain,
        "The peer manager address"
      ),
      transceiverAddress: peerAddressHex(
        transceiver,
        chain,
        "The peer transceiver address"
      ),
      decimals,
    };
    yield* this.setPeerTransactions("setPeerFull", payer, chain, () => peer);
  }

  /**
   * Changes peer manager address and decimals of an existing peer, keeping its transceiver address.
   * inboundLimit must be 0.
   */
  async *setPeer(
    peer: ChainAddress,
    tokenDecimals: number,
    inboundLimit: bigint,
    payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    if (inboundLimit !== 0n)
      throw new Error(
        `CantonNtt.setPeer: Canton NTT has no rate limits; the inbound limit must be 0, got ${inboundLimit}`
      );
    checkPeerDecimals(tokenDecimals);
    const managerAddress = peerAddressHex(
      peer.address,
      peer.chain,
      "The peer manager address"
    );
    yield* this.setPeerTransactions(
      "setPeer",
      payer,
      peer.chain,
      (existing) => {
        if (!existing) throw this.noPeerToUpdate(peer.chain, "setPeer");
        return { ...existing, managerAddress, decimals: tokenDecimals };
      }
    );
  }

  /**
   * Changes peer transceiver address of an existing peer, keeping manager address and decimals; index 0 only.
   */
  async *setTransceiverPeer(
    ix: number,
    peer: ChainAddress,
    payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    if (ix !== 0)
      throw new Error(
        `Transceiver index ${ix} is not supported: Canton has one transceiver`
      );
    const transceiverAddress = peerAddressHex(
      peer.address,
      peer.chain,
      "The peer transceiver address"
    );
    yield* this.setPeerTransactions(
      "setTransceiverPeer",
      payer,
      peer.chain,
      (existing) => {
        if (!existing)
          throw this.noPeerToUpdate(peer.chain, "setTransceiverPeer");
        return { ...existing, transceiverAddress };
      }
    );
  }

  private noPeerToUpdate(chain: Chain, method: string): Error {
    return new Error(
      `The NttManager has no peer for ${chain} to update; ${method} changes one field of an existing peer (Canton sets manager, transceiver and decimals together). Add the peer with setPeerFull(chain, manager, transceiver, decimals); nothing has been submitted`
    );
  }

  /**
   * First half of the two-step admin transfer: the current admin (payer, else options.adminParty) exercises
   * ProposeAdminTransfer, which sets the manager's pendingAdmin to `newOwner`. Nothing else changes until the new
   * admin accepts with acceptOwnership. A transfer to guardianGovernance is the custody opt-in; it completes only
   * with AcceptAdminTransferByVaa. One transfer is pending at a time; retractAdminTransfer clears it, and so does
   * every configEpoch bump (peer, factory, admin or pause change).
   * The choice consumes the manager: a client that holds its contract id reads it again.
   */
  async *setOwner(
    newOwner: AccountAddress<C>,
    payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    const admin = this.adminPartyOf(payer, "setOwner");
    const newAdmin = new CantonAddress(
      newOwner as unknown as AnyCantonAddress
    ).toParty();
    const build = async (): Promise<CantonCommandEnvelope> => {
      const { manager, contract } = await this.adminManager(
        admin,
        "propose an admin transfer"
      );
      if (newAdmin === admin)
        throw new Error(`${newAdmin} is already the admin`);
      if (newAdmin === manager.nttCustody)
        throw new Error(
          `The custody party ${newAdmin} cannot hold the admin role`
        );
      if (manager.pendingAdmin !== undefined)
        throw new Error(
          manager.pendingAdmin === newAdmin
            ? `An admin transfer of NttManager ${this.managerAddress} to ${newAdmin} is already pending. Nothing has been submitted`
            : `An admin transfer of NttManager ${this.managerAddress} to ${manager.pendingAdmin} is pending; retract it first with retractAdminTransfer. Nothing has been submitted`
        );
      const command: CantonCommand = {
        ExerciseCommand: {
          templateId: contract.templateId,
          contractId: contract.contractId,
          choice: NTT_CHOICES.ProposeAdminTransfer,
          choiceArgument: proposeAdminTransferArgument(newAdmin),
        },
      };
      return buildCommandEnvelope({
        command,
        actAs: [admin],
        synchronizerId: contract.synchronizerId,
        packageIdSelectionPreference: [this.nttPackageIds[0]!],
        commandId: proposeAdminCommandId({
          admin,
          newAdmin,
          manager: this.managerAddress,
          managerContractId: contract.contractId,
        }),
      });
    };
    yield this.unsignedTransaction(await build(), "CantonNtt.setOwner", build);
  }

  /**
   * The admin (payer, else options.adminParty) withdraws the pending admin transfer: RetractAdminTransfer clears
   * pendingAdmin and keeps configEpoch. Refuses a manager with none pending. Consumes the manager, as setOwner.
   */
  async *retractAdminTransfer(
    payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    const admin = this.adminPartyOf(payer, "retractAdminTransfer");
    const build = async (): Promise<CantonCommandEnvelope> => {
      const { manager, contract } = await this.adminManager(
        admin,
        "retract an admin transfer"
      );
      if (manager.pendingAdmin === undefined)
        throw new Error(
          `NttManager ${this.managerAddress} has no pending admin transfer to retract. Nothing has been submitted`
        );
      return this.exerciseEnvelope(
        contract,
        NTT_CHOICES.RetractAdminTransfer,
        retractAdminTransferArgument(),
        admin,
        []
      );
    };
    yield this.unsignedTransaction(
      await build(),
      "CantonNtt.retractAdminTransfer",
      build
    );
  }

  private async acceptOwnershipEnvelope(
    newAdmin: string,
    vettedFactory: string
  ): Promise<CantonCommandEnvelope> {
    // the pending admin observes the manager, not the LockedLedger; the anchored transfer flow serves both
    // custodian is not pinned (config may name the custodianship taken over); the custodian relation is checked
    const { reserveCustodian: _reserveCustodian, ...policy } =
      this.anchorPolicy();
    const flow = await this.verifiedFlow(
      "transfer",
      TRANSFER_FLOW_WITHOUT_PREAPPROVAL,
      { uses: [FLOW_ROLES.NttManager, FLOW_ROLES.LockedLedger] },
      policy
    );
    const { manager } = flow;
    if (manager.pendingAdmin !== newAdmin)
      throw new Error(
        manager.pendingAdmin === undefined
          ? `NttManager ${this.managerAddress} has no pending admin transfer, so its pendingAdmin is not ${newAdmin}; its admin ${manager.admin} proposes one with setOwner. Nothing has been submitted`
          : `The pendingAdmin of NttManager ${this.managerAddress} is ${manager.pendingAdmin}, not ${newAdmin}. Nothing has been submitted`
      );
    if (newAdmin === manager.nttCustody)
      throw new Error(
        `The custody party ${newAdmin} cannot hold the admin role`
      );
    if (manager.factory.contractId !== vettedFactory)
      throw new NttAnchorError(
        `the NttManager commits the factory ${manager.factory.contractId} (${manager.factory.tag}), not the vetted ${vettedFactory}`
      );
    const roles: string[] = [FLOW_ROLES.NttManager];
    let ledgerCid: string | undefined;
    if (manager.tokenConfig === "LockUnlock") {
      const ledger = flowLockedLedger(flow);
      ledgerCid = roleContractId(flow, FLOW_ROLES.LockedLedger);
      roles.push(FLOW_ROLES.LockedLedger);
      if (ledger.balance > 0n)
        throw new NttAnchorError(
          `the LockedLedger holds ${ledger.balance} (10^-10 units). Accepting moves it from the custody pot to the new custodian, which needs the pot, the committed factory and the new custodian's preapproval; this client does not build that transfer yet`
        );
    }
    return this.exerciseEnvelope(
      flow.roles.get(FLOW_ROLES.NttManager)!,
      NTT_CHOICES.AcceptAdminTransfer,
      acceptAdminTransferArgument({
        newAdmin,
        ...(ledgerCid !== undefined ? { ledgerCid } : {}),
        vettedFactory: manager.factory,
      }),
      newAdmin,
      flowDisclosures(flow, roles)
    );
  }

  /**
   * Second half of the two-step admin transfer: `newOwner` exercises AcceptAdminTransfer on the manager, signing
   * as itself; the manager's pendingAdmin must be `newOwner`. The new admin names the committed factory it vetted
   * by contract id; the command is refused when the manager commits another. Lock/unlock: the reserve custodian
   * follows the admin; a ledger holding a balance is refused. Manager and ledger come from the anchored transfer
   * flow.
   */
  async *acceptOwnership(
    newOwner: AccountAddress<C>,
    vettedFactory: string
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    const newAdmin = new CantonAddress(
      newOwner as unknown as AnyCantonAddress
    ).toParty();
    if (newAdmin === this.guardianGovernance)
      throw new Error(
        "An admin transfer to guardianGovernance completes with AcceptAdminTransferByVaa, relayed with a guardian-signed governance VAA, not with acceptOwnership"
      );
    const factory = parseCantonContractId(vettedFactory);
    const build = () => this.acceptOwnershipEnvelope(newAdmin, factory);
    const rebuild = async () => {
      await sleep(this.options.rebuildDelayMs ?? FLOW_REBUILD_DELAY_MS);
      return build();
    };
    yield this.unsignedTransaction(
      await build(),
      "CantonNtt.acceptOwnership",
      rebuild
    );
  }

  async *setPauser(
    _newPauser: AccountAddress<C>,
    _payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    throw unsupported("setPauser", "Canton NTT has no pauser role");
  }

  async *setThreshold(
    _threshold: number,
    _payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    throw unsupported(
      "setThreshold",
      "Canton NTT has one transceiver; the threshold is 1"
    );
  }

  async *setOutboundLimit(
    _limit: bigint,
    _payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    throw unsupported("setOutboundLimit", "Canton NTT has no rate limits");
  }

  async *setInboundLimit<PC extends Chain>(
    _fromChain: PC,
    _limit: bigint,
    _payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    throw unsupported("setInboundLimit", "Canton NTT has no rate limits");
  }

  async *completeInboundQueuedTransfer<PC extends Chain>(
    _fromChain: PC,
    _transceiverMessage: Ntt.Message,
    _payer?: AccountAddress<C>
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    throw unsupported(
      "completeInboundQueuedTransfer",
      "Canton NTT has no inbound queue"
    );
  }

  private unsignedTransaction(
    envelope: CantonCommandEnvelope,
    description: string,
    rebuild: () => Promise<CantonCommandEnvelope>
  ): CantonUnsignedTransaction<N, C> {
    return new CantonUnsignedTransaction(
      envelope,
      this.network,
      this.chain,
      description,
      false,
      rebuild
    );
  }

  private envelope(
    flow: VerifiedNttFlow,
    choice: string,
    choiceArgument: unknown,
    actAs: string,
    commandId: string,
    registryContracts: readonly DisclosedContractRef[] = []
  ): CantonCommandEnvelope {
    const managerContract = flow.roles.get(FLOW_ROLES.NttManager)!;
    const command: CantonCommand = {
      ExerciseCommand: {
        templateId: managerContract.templateId,
        contractId: managerContract.contractId,
        choice,
        choiceArgument,
      },
    };
    return buildCommandEnvelope({
      command,
      actAs: [actAs],
      disclosedContracts: disclosedContractsWithoutDuplicates([
        ...flow.disclosures,
        ...registryContracts,
      ]),
      synchronizerId: flow.synchronizerId,
      packageIdSelectionPreference: [this.nttPackageIds[0]!],
      commandId,
    });
  }

  /**
   * The input holdings a Transfer of `amount` (in the manager's tokenDecimals) from `sender` spends without
   * options.inputHoldingCids: the sender's unlocked holdings of the anchored manager's instrument, largest
   * first. A caller that journals them before the submit passes them as options.inputHoldingCids.
   */
  async selectTransferInputHoldings(
    sender: AccountAddress<C>,
    amount: bigint
  ): Promise<string[]> {
    const user = new CantonAddress(
      sender as unknown as AnyCantonAddress
    ).toParty();
    const { manager } = await this.verifiedFlow(
      "transfer",
      TRANSFER_FLOW_WITHOUT_PREAPPROVAL,
      { uses: [FLOW_ROLES.NttManager] }
    );
    if (this.tokenDecimals !== manager.tokenDecimals)
      throw new NttAnchorError(
        `the NttManager has tokenDecimals ${manager.tokenDecimals}, the config ${this.tokenDecimals}`
      );
    return selectInputHoldings(
      await readHoldings(this.connection, user),
      manager.instrumentId,
      amount * 10n ** BigInt(DAML_DECIMAL_SCALE - manager.tokenDecimals),
      DAML_DECIMAL_SCALE
    );
  }

  private async transferEnvelope(
    user: string,
    rawAmount: bigint,
    destination: ChainAddress,
    nonce: number,
    callerDecimals: number | undefined,
    recipientManager: string,
    preapprovalParameters: Readonly<Record<string, string>>,
    pinnedInputHoldingCids: readonly string[] | undefined,
    callerFeeAllocation: CantonFeeAllocation | undefined
  ): Promise<CantonCommandEnvelope> {
    if (this.settings.reserveCustodian === undefined)
      throw new NttAnchorError(
        "a transfer needs the configured reserve custodian (contracts.ntt.canton.reserveCustodian)"
      );
    if (
      preapprovalParameters["preapproval"] !== undefined &&
      this.settings.mode === undefined
    ) {
      // the service refuses a named preapproval for burn/mint; refuse before naming it
      const { tokenConfig } = await this.verifiedManager();
      if (tokenConfig !== "LockUnlock")
        throw new NttAnchorError(
          `a custodian preapproval names the TransferPreapproval of a lock/unlock reserve; the NttManager is ${tokenConfig}`
        );
    }
    const flow = await this.verifiedFlow("transfer", preapprovalParameters, {
      ...namedPreapprovalContext(preapprovalParameters),
      registryTransferFactory: true,
    });
    const { manager } = flow;
    if (manager.paused) throw new NttAnchorError("the NttManager is paused");
    // amount is in the manager's tokenDecimals; a config or caller scale that differs would move a multiple.
    // manager comes from the blob this command discloses.
    if (this.tokenDecimals !== manager.tokenDecimals)
      throw new NttAnchorError(
        `the NttManager has tokenDecimals ${manager.tokenDecimals}, the config ${this.tokenDecimals}`
      );
    if (
      callerDecimals !== undefined &&
      callerDecimals !== manager.tokenDecimals
    )
      throw new NttAnchorError(
        `the NttManager has tokenDecimals ${manager.tokenDecimals}, the amount was scaled with ${callerDecimals}`
      );
    const feeAllocation = await this.messageFeeAllocation(
      user,
      flow,
      "a transfer",
      callerFeeAllocation
    );
    const recipientChain = toChainId(destination.chain);
    const peer = manager.peers.get(recipientChain);
    if (!peer)
      throw new NttAnchorError(
        `the NttManager has no peer for ${destination.chain}`
      );
    if (peer.managerAddress !== recipientManager)
      throw new NttAnchorError(
        `the NttManager's peer for ${destination.chain} is manager ${peer.managerAddress}, not the selected destination manager ${recipientManager}`
      );
    checkTransferAmount(rawAmount, manager.tokenDecimals, peer.decimals);
    const recipient = encoding.hex.encode(
      destination.address.toUniversalAddress().toUint8Array()
    );
    if (/^0+$/.test(recipient))
      throw new Error("The transfer recipient address is zero");
    // Select at the 10 decimals of a Daml Decimal, so a holding with finer digits is still usable.
    const holdings = await readHoldings(this.connection, user);
    const amountAtDamlScale =
      rawAmount * 10n ** BigInt(DAML_DECIMAL_SCALE - manager.tokenDecimals);
    const inputHoldingCids =
      pinnedInputHoldingCids === undefined
        ? selectInputHoldings(
            holdings,
            manager.instrumentId,
            amountAtDamlScale,
            DAML_DECIMAL_SCALE
          )
        : checkPinnedInputHoldings(
            holdings,
            pinnedInputHoldingCids,
            user,
            manager.instrumentId,
            amountAtDamlScale,
            DAML_DECIMAL_SCALE
          );
    const locking = manager.tokenConfig === "LockUnlock";
    const preapproval = flowNeedsTransferPreapproval(flow)
      ? roleContractId(flow, FLOW_ROLES.custodianTransferPreapproval)
      : undefined;
    // A lock of a registry's instrument: the user-to-custodian context, which the custody merge uses too.
    const registryTransfer = locking
      ? await this.registryTransfer(
          flow,
          "a lock",
          user,
          manager.reserveCustodian,
          amountAtDamlScale,
          inputHoldingCids
        )
      : undefined;
    const choiceArgument = transferArgument({
      user,
      transceiverEmitterCid: roleContractId(
        flow,
        FLOW_ROLES.transceiverEmitter
      ),
      coreStateCid: roleContractId(flow, FLOW_ROLES.CoreState),
      ...(locking
        ? { ledgerCid: roleContractId(flow, FLOW_ROLES.LockedLedger) }
        : {}),
      recipientChain,
      recipientAddress: recipient,
      rawAmount,
      nonce,
      consistencyLevel: TRANSFER_CONSISTENCY_LEVEL,
      inputHoldingCids,
      ...(preapproval !== undefined
        ? { transferPreapprovalCid: preapproval }
        : {}),
      ...(registryTransfer
        ? { registryExtraArgs: registryTransfer.extraArgs }
        : {}),
      expectedManagerAddress: this.managerAddress,
      expectedRecipientManagerAddress: recipientManager,
      ...(feeAllocation ? { feeAllocation } : {}),
    });
    const commandId = transferCommandId({
      user,
      manager: this.managerAddress,
      rawAmount,
      recipientChainId: recipientChain,
      recipient,
      nonce,
    });
    return this.envelope(
      flow,
      NTT_CHOICES.Transfer,
      choiceArgument,
      user,
      commandId,
      [
        ...(feeAllocation?.disclosedContracts ?? []),
        ...(registryTransfer?.disclosedContracts ?? []),
      ]
    );
  }

  /**
   * One Transfer command: locks (locking) or burns (burning) `amount` at the manager's tokenDecimals from the
   * sender's unlocked holdings and publishes the NTT message. A configured or options.tokenDecimals that differs
   * from the manager's is refused, as is dust the peer cannot represent (sendableAmount), and a destination peer
   * whose manager is not options.recipientManager (the ledger checks it again). The command id derives
   * from transfer and nonce. The participant deduplicates a same-nonce retry only within its deduplication
   * period; a retry that pins the first submission's options.inputHoldingCids fails at any time once the first
   * command committed. Read the message id with messageIdFromTransaction or getMessageId.
   *
   * The sender pays the core message fee. When it is above zero, the Transfer executes an allocation of the
   * fee. With a fee registry (options.feeRegistry of the client, or contracts.ntt.canton.feeRegistryUrl), the
   * sender's allocation of the fee is used; when the sender has none, this method first yields the transaction
   * that creates one. Submit each transaction before you ask for the next one: the Transfer is built from the
   * allocation that the first transaction created. options.feeAllocation names an allocation instead.
   */
  async *transfer(
    sender: AccountAddress<C>,
    amount: bigint,
    destination: ChainAddress,
    options: CantonNttTransferOptions
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    if (options.automatic)
      throw unsupported(
        "transfer with automatic relaying",
        "no relayer serves Canton yet"
      );
    if (options.wrapNative)
      throw unsupported(
        "transfer with wrapNative",
        "Canton has no wrapped native token"
      );
    const user = new CantonAddress(
      sender as unknown as AnyCantonAddress
    ).toParty();
    const nonce = options.nonce ?? randomNonce();
    if (!Number.isInteger(nonce) || nonce < 0 || nonce > 0xffffffff)
      throw new Error(`The transfer nonce must be a uint32, got ${nonce}`);
    const callerDecimals = options.tokenDecimals;
    if (
      callerDecimals !== undefined &&
      (!Number.isInteger(callerDecimals) ||
        callerDecimals < MANAGER_TOKEN_DECIMALS_MIN ||
        callerDecimals > MANAGER_TOKEN_DECIMALS_MAX)
    )
      throw new Error(
        `The transfer tokenDecimals must be an integer from ${MANAGER_TOKEN_DECIMALS_MIN} to ${MANAGER_TOKEN_DECIMALS_MAX}, got ${callerDecimals}`
      );
    if (!(options.recipientManager instanceof UniversalAddress))
      throw new Error(
        "The transfer needs options.recipientManager: the destination NttManager the caller selected, as a UniversalAddress"
      );
    const recipientManager = encoding.hex.encode(
      options.recipientManager.toUint8Array()
    );
    const preapprovalParameters = preapprovalFlowParameters(
      options.custodianPreapprovalContractId ??
        this.settings.custodianPreapprovalContractId
    );
    const pinnedInputHoldingCids =
      options.inputHoldingCids === undefined
        ? undefined
        : parsePinnedInputHoldingCids(options.inputHoldingCids);
    if (options.feeAllocation === undefined) {
      const allocate = await this.missingMessageFeeAllocation(user);
      if (allocate) yield allocate;
    }
    const build = () =>
      this.transferEnvelope(
        user,
        amount,
        destination,
        nonce,
        callerDecimals,
        recipientManager,
        preapprovalParameters,
        pinnedInputHoldingCids,
        options.feeAllocation
      );
    const rebuild = async () => {
      await sleep(this.options.rebuildDelayMs ?? FLOW_REBUILD_DELAY_MS);
      return build();
    };
    yield this.unsignedTransaction(
      await build(),
      `CantonNtt.transfer (nonce ${nonce})`,
      rebuild
    );
  }

  /**
   * The Wormhole message of a committed Transfer: the PublishMessage nested in it whose emitter is
   * this deployment's transceiver, read as the guardian watcher reads it. The sequence must equal
   * the Transfer result's.
   */
  messageIdFromTransaction(transaction: JsTransaction): WormholeMessageId {
    const { messages, dropped } = extractPublishedMessages(transaction.events, {
      guardianGovernance: this.guardianGovernance,
      packageIds: this.corePackageIds,
    });
    const transceiver = new UniversalAddress(this.transceiverAddress());
    const ours = messages.filter((message) =>
      message.emitter.equals(transceiver)
    );
    if (ours.length !== 1)
      throw new Error(
        `Update ${transaction.updateId} has ${ours.length} messages from the transceiver ${transceiver}` +
          (dropped.length > 0 ? `; dropped: ${dropped.join("; ")}` : "")
      );
    const message = ours[0]!;
    const transferResults = transaction.events
      .map(
        (event) =>
          (event as { ExercisedEvent?: Record<string, unknown> }).ExercisedEvent
      )
      .filter(
        (exercised) =>
          exercised?.["choice"] === NTT_CHOICES.Transfer &&
          typeof exercised["templateId"] === "string" &&
          (exercised["templateId"] as string).endsWith(
            `:${NTT_TEMPLATES.NttManager}`
          )
      );
    if (transferResults.length === 1) {
      const result = decodeTransferResult(
        transferResults[0]!["exerciseResult"]
      );
      if (result.sequence !== message.sequence)
        throw new Error(
          `The Transfer result has sequence ${result.sequence}, its PublishMessage ${message.sequence}`
        );
    }
    return {
      chain: this.chain,
      emitter: message.emitter,
      sequence: message.sequence,
    };
  }

  /**
   * The message id of a committed Transfer, read from the participant. The reader (`readAs`,
   * options.readAs, the connection's readers from CantonPlatformOptions.readAs, or any party)
   * must be an informee: the sender is one. Reading for any party needs a token with the
   * CanReadAsAnyParty right.
   */
  async getMessageId(
    txid: TxHash,
    readAs?: string | readonly string[]
  ): Promise<WormholeMessageId> {
    const parties =
      readAs === undefined
        ? (this.options.readAs ?? this.connection.readAs)
        : typeof readAs === "string"
          ? [readAs]
          : readAs;
    const readers: TransactionReaders =
      parties === undefined
        ? { anyParty: true }
        : parties.map((party) => parseCantonPartyId(party));
    return this.messageIdFromTransaction(
      await this.connection.transactionById(txid, readers)
    );
  }

  /** The VAA must transfer to the configured manager on this chain */
  private checkInboundVaa(vaa: Ntt.Attestation): void {
    const { payload } = vaa;
    if (
      encoding.hex.encode(payload.recipientNttManager.toUint8Array()) !==
      this.managerAddress
    )
      throw new Error(
        `The VAA is for manager ${payload.recipientNttManager}, not the configured ${this.managerAddress}`
      );
    const recipientChain = payload.nttManagerPayload.payload.recipientChain;
    if ((recipientChain as string) !== (this.chain as string))
      throw new Error(
        `The VAA transfers to ${recipientChain}, not ${this.chain}`
      );
  }

  /**
   * The redeem command. The flow is read at most REDEEM_FLOW_READS times: a second read follows
   * when the first serves a LockedLedger that cannot cover the release (redeemEnvelopeFromFlow).
   */
  private async redeemEnvelope(
    executor: string,
    recipient: string,
    vaaBytes: Uint8Array,
    digest: string,
    wireAmount: CantonTrimmedAmount,
    preapprovalParameters: Readonly<Record<string, string>>
  ): Promise<CantonCommandEnvelope> {
    for (let read = 1; read <= REDEEM_FLOW_READS; read++) {
      const envelope = await this.redeemEnvelopeFromFlow(
        executor,
        recipient,
        vaaBytes,
        digest,
        wireAmount,
        preapprovalParameters,
        read === REDEEM_FLOW_READS
      );
      if (envelope !== undefined) return envelope;
      await sleep(this.options.rebuildDelayMs ?? FLOW_REBUILD_DELAY_MS);
    }
    throw new Error("unreachable: the last flow read returns or throws");
  }

  /**
   * One read of the redeem flow and the command built from it. Returns undefined when the served
   * LockedLedger cannot cover the release and this is not the last read; the last read throws.
   */
  private async redeemEnvelopeFromFlow(
    executor: string,
    recipient: string,
    vaaBytes: Uint8Array,
    digest: string,
    wireAmount: CantonTrimmedAmount,
    preapprovalParameters: Readonly<Record<string, string>>,
    lastRead: boolean
  ): Promise<CantonCommandEnvelope | undefined> {
    // The service's mint flow answers 404 when the recipient has no DepositPreapproval, so the
    // flow name follows the summary's mode; the anchored manager must agree.
    const mode = (await this.managerSummary()).tokenConfig;
    const flowName: NttFlowName = mode === "LockUnlock" ? "release" : "mint";
    let flow: VerifiedNttFlow;
    try {
      flow = await this.verifiedFlow(
        flowName,
        { digest, recipient, ...preapprovalParameters },
        {
          recipient,
          ...namedPreapprovalContext(preapprovalParameters),
          registryTransferFactory: true,
        }
      );
    } catch (err) {
      const namedDepositPreapprovalNotVisible =
        err instanceof NttNamedDepositPreapprovalNotVisibleError;
      if (
        !(err instanceof NttFlowServiceError && err.notFound) &&
        !namedDepositPreapprovalNotVisible
      )
        throw err;
      let report: ServedDigestReport;
      try {
        report = servedDigestReportOf(
          await this.servedReplayNodeRecordsDigest(digest)
        );
      } catch (readError) {
        report =
          readError instanceof NttAnchorError
            ? { kind: "nodeFailsAnchorCheck", anchorError: readError }
            : { kind: "noAnswer" };
      }
      throw new Error(
        `${namedDepositPreapprovalNotVisible ? err.refusal : err.message}; nothing has been submitted; ${servedDigestReportClause(report)}` +
          (flowName === "mint" &&
          report.kind === "notConsumed" &&
          !namedDepositPreapprovalNotVisible
            ? " (a burning-mode recipient needs a DepositPreapproval)"
            : ""),
        report.kind === "nodeFailsAnchorCheck"
          ? { cause: report.anchorError }
          : undefined
      );
    }
    const { manager } = flow;
    if (manager.tokenConfig !== mode)
      throw new NttAnchorError(
        `the ${flowName} flow serves a ${manager.tokenConfig} manager`
      );
    if (manager.paused) throw new NttAnchorError("the NttManager is paused");
    const shared = {
      executor,
      coreStateCid: roleContractId(flow, FLOW_ROLES.CoreState),
      replayNodeCid: roleContractId(
        flow,
        FLOW_ROLES.coveringGuardianGovernanceReplayNode
      ),
      vaaBytes,
      recipient,
    };
    const commandId = redeemCommandId(digest);
    if (manager.tokenConfig === "LockUnlock") {
      // Release checks ledger balance and custody pot. The flow service cache can serve a pre-lock ledger; the ledger
      // then refuses with an assertion, not a stale-contract error, so no signer rebuilds. Wait out the cache, read once more.
      const ledger = flowLockedLedger(flow);
      const release =
        untrimAmount(wireAmount, manager.tokenDecimals) *
        10n ** BigInt(DAML_DECIMAL_SCALE - manager.tokenDecimals);
      if (release === 0n)
        throw new NttAnchorError(
          `the VAA amount is zero at this token's ${manager.tokenDecimals} decimals`
        );
      const ledgerCoversRelease =
        ledger.balance >= release && ledger.custodyHoldingCids.length > 0;
      // A served node that records the digest skips the coverage check: the ledger then answers with the
      // replay rejection (redeemRejectionProvesDigestConsumed), which a stale or forged node cannot fake.
      const digestRecorded = flowReplayNodeRecordsDigest(flow, digest);
      if (!ledgerCoversRelease && !digestRecorded) {
        if (!lastRead) return undefined;
        throw new NttAnchorError(
          (ledger.custodyHoldingCids.length === 0
            ? "the LockedLedger tracks no custody holding"
            : `the LockedLedger balance ${ledger.balance} does not cover the release of ${release} (units of 10^-10)`) +
            `; ${servedDigestReportClause(servedDigestReportOf(digestRecorded))}`
        );
      }
      // Release spends every tracked holding, so each must be disclosed.
      ledger.custodyHoldingCids.forEach((holdingCid, index) => {
        if (
          !digestRecorded &&
          flow.roles.get(trackedCustodyHoldingRole(index))?.contractId !==
            holdingCid
        )
          throw new NttAnchorError(
            `the flow service does not serve the tracked custody holding ${holdingCid} the LockedLedger names`
          );
      });
      const preapproval = flowNeedsTransferPreapproval(flow)
        ? roleContractId(flow, FLOW_ROLES.recipientTransferPreapproval)
        : optionalRoleContractId(flow, FLOW_ROLES.recipientTransferPreapproval);
      // A release of a registry's instrument: the custodian-to-recipient context for the tracked holdings.
      const registryTransfer = await this.registryTransfer(
        flow,
        "a release",
        manager.reserveCustodian,
        recipient,
        release,
        ledger.custodyHoldingCids
      );
      return this.envelope(
        flow,
        NTT_CHOICES.Release,
        releaseArgument({
          ...shared,
          ledgerCid: roleContractId(flow, FLOW_ROLES.LockedLedger),
          ...(preapproval !== undefined
            ? { transferPreapprovalCid: preapproval }
            : {}),
          ...(registryTransfer
            ? { registryExtraArgs: registryTransfer.extraArgs }
            : {}),
        }),
        executor,
        commandId,
        registryTransfer?.disclosedContracts ?? []
      );
    }
    return this.envelope(
      flow,
      NTT_CHOICES.Mint,
      mintArgument({
        ...shared,
        depositPreapprovalCid: roleContractId(
          flow,
          FLOW_ROLES.DepositPreapproval
        ),
      }),
      executor,
      commandId
    );
  }

  /**
   * One Release (locking) or Mint (burning) command, with the payer as executor. The recipient is
   * `options.recipient`, or the payer when the payer's party hash is the VAA recipient; the VAA
   * holds only the hash. The command id derives from the VAA digest. After a stale-contract
   * rejection a Canton signer rebuilds it from a fresh flow under the same command id.
   */
  async *redeem(
    attestations: Ntt.Attestation[],
    payer?: AccountAddress<C>,
    options: CantonNttRedeemOptions = {}
  ): AsyncGenerator<CantonUnsignedTransaction<N, C>> {
    if (attestations.length !== 1)
      throw new Error(
        `Canton NTT has one transceiver: expected 1 attestation, got ${attestations.length}`
      );
    if (!payer)
      throw new Error(
        "A Canton redeem needs the payer: it is the executor of the command"
      );
    const executor = new CantonAddress(
      payer as unknown as AnyCantonAddress
    ).toParty();
    const vaa = attestations[0]!;
    this.checkInboundVaa(vaa);
    const transfer = vaa.payload.nttManagerPayload.payload;
    const recipient = parseCantonPartyId(options.recipient ?? executor);
    const recipientHash = encoding.hex.encode(partyAddress(recipient));
    const vaaRecipient = encoding.hex.encode(
      transfer.recipientAddress.toUint8Array()
    );
    if (recipientHash !== vaaRecipient)
      throw new Error(
        options.recipient === undefined
          ? `The VAA recipient 0x${vaaRecipient} is not the payer ${executor}; pass the recipient party in options.recipient`
          : `The VAA recipient 0x${vaaRecipient} is not the hash of ${recipient}`
      );
    const vaaBytes = serialize(vaa);
    const digest = vaaDigest(vaa.hash);
    const preapprovalParameters = preapprovalFlowParameters(
      options.recipientPreapprovalContractId
    );
    const build = () =>
      this.redeemEnvelope(
        executor,
        recipient,
        vaaBytes,
        digest,
        transfer.trimmedAmount,
        preapprovalParameters
      );
    const rebuild = async () => {
      await sleep(this.options.rebuildDelayMs ?? FLOW_REBUILD_DELAY_MS);
      return build();
    };
    yield this.unsignedTransaction(await build(), "CantonNtt.redeem", rebuild);
  }
}
