import type { Network } from "@wormhole-foundation/sdk-base";
import type { CorePackageIds } from "@wormhole-foundation/sdk-canton";

/** Package name of the NTT Daml package */
export const NTT_PACKAGE_NAME = "ntt";

/** Package id of the pinned ntt package 0.14.0 */
export const NTT_PACKAGE_ID =
  "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93";

/** The pinned ntt package of a network: the current id, and a retiring one during an upgrade */
export type NttPackageIds = CorePackageIds;

/**
 * Pinned ntt packages per network. Networks without an entry take the package ids from the caller's config.
 */
export const nttPackageIds: { readonly [N in Network]?: NttPackageIds } = {
  Devnet: { current: NTT_PACKAGE_ID },
};

/** The pinned ntt package ids of a network, current first. Throws if the network has none. */
export function pinnedNttPackageIds(
  network: Network,
  override?: NttPackageIds
): string[] {
  const ids = override ?? nttPackageIds[network];
  if (!ids) throw new Error(`No ntt package id is known for Canton ${network}`);
  return ids.retiring ? [ids.current, ids.retiring] : [ids.current];
}

/**
 * Base URL of the NTT flow service (canton/disclosure) per network; the same for every user of a network.
 * Networks without an entry take a URL (contracts.ntt.canton.flowServiceUrl) or a flow source from the caller.
 */
export const nttFlowServiceUrls: { readonly [N in Network]?: string } = {};

/** Timeout of a request to the flow service */
export const FLOW_REQUEST_TIMEOUT_MS = 15_000;
/** Size cap of a flow service response (blobs and ids, plus decoded payloads) */
export const FLOW_RESPONSE_MAX_BYTES = 10 * 1024 * 1024;
/** Entries one flow response may hold before the client refuses */
export const FLOW_DISCLOSURES_MAX = 32;
/**
 * Managers one /v1/managers response may hold before the client refuses: the largest list the flow service
 * serves (--max-contracts-per-template, 1 to 10 000; default 1000)
 */
export const MANAGERS_MAX = 10_000;

/**
 * Wait before a rebuild reads a flow again after a stale-contract rejection; the flow service caches answers,
 * failures included, for 5 seconds by default.
 */
export const FLOW_REBUILD_DELAY_MS = 5_500;

/**
 * The time window of the transfer that a request to the instrument's registry describes: requestedAt this far
 * in the past (the participant's clock can be behind), executeBefore this far ahead
 */
export const REGISTRY_TRANSFER_REQUESTED_AT_MARGIN_MS = 60_000;
export const REGISTRY_TRANSFER_VALID_MS = 10 * 60_000;

/** Canton finality is immediate; the guardian watcher accepts 0 */
export const TRANSFER_CONSISTENCY_LEVEL = 0;

/** NTT trims wire amounts to at most 8 decimals */
export const NTT_WIRE_DECIMALS_MAX = 8;

/** Command id prefixes, shared with the ntt CLI so a retry across both is deduplicated */
export const TRANSFER_COMMAND_ID_PREFIX = "ntt-private-send-";
export const REDEEM_COMMAND_ID_PREFIX = "ntt-private-redeem-";
/** Command id prefix of a ProposeAdminTransfer exercise (setOwner) */
export const PROPOSE_ADMIN_COMMAND_ID_PREFIX = "ntt-admin-propose-";

/** Reads of the redeem flow for one command: the first, and one more after a stale LockedLedger */
export const REDEEM_FLOW_READS = 2;
