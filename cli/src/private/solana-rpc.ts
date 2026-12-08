// @solana/kit RPC client for the Solana reads and sends that the CLI makes itself.
import {
  SOLANA_ERROR__RPC__TRANSPORT_HTTP_ERROR,
  createDefaultRpcTransport,
  createSolanaRpcFromTransport,
  getBase64Decoder,
  getBase64Encoder,
  isSolanaError,
  signature as parseSolanaSignature,
  type Base64EncodedWireTransaction,
  type GetEpochInfoApi,
  type GetSignatureStatusesApi,
  type Rpc,
  type RpcTransport,
} from "@solana/kit";

import type { NetworkName } from "./config.js";
import { parseSolanaCommitment, type SolanaStatusRpc } from "./solana-pure.js";

const DEFAULT_SOLANA_RPC_URL_BY_NETWORK = {
  Mainnet: "https://rpc.labsapis.com/mainnet/solana",
  Testnet: "https://rpc.labsapis.com/testnet/solana",
} as const;
export const SOLANA_RPC_PROXY_ORIGIN = "https://portalbridge.com";
export const SOLANA_RPC_TIMEOUT_MS = 15_000;
const HTTP_STATUS_TOO_MANY_REQUESTS = 429;

/** web3.js Connection rate-limit retry: 5 attempts, 500 ms first wait, doubled per retry. */
export interface SolanaRpcRateLimitRetryBounds {
  attemptsMax: number;
  firstWaitMs: number;
  sleep: (durationMs: number) => Promise<void>;
}

export const DEFAULT_SOLANA_RPC_RATE_LIMIT_RETRY_BOUNDS: SolanaRpcRateLimitRetryBounds =
  {
    attemptsMax: 5,
    firstWaitMs: 500,
    sleep: (durationMs) =>
      new Promise((resolve) => setTimeout(resolve, durationMs)),
  };

export function solanaRpcUrlForNetwork(network: NetworkName): string {
  return process.env.SOL_RPC ?? DEFAULT_SOLANA_RPC_URL_BY_NETWORK[network];
}

function isRateLimitHttpError(error: unknown): boolean {
  return (
    isSolanaError(error, SOLANA_ERROR__RPC__TRANSPORT_HTTP_ERROR) &&
    error.context.statusCode === HTTP_STATUS_TOO_MANY_REQUESTS
  );
}

/** Each attempt has its own SOLANA_RPC_TIMEOUT_MS. */
export function buildSolanaRpc(
  rpcUrl: string,
  rateLimitRetryBounds: SolanaRpcRateLimitRetryBounds = DEFAULT_SOLANA_RPC_RATE_LIMIT_RETRY_BOUNDS
) {
  if (!Number.isSafeInteger(rateLimitRetryBounds.attemptsMax))
    throw new Error("rate-limit attemptsMax is not an integer");
  if (rateLimitRetryBounds.attemptsMax < 1)
    throw new Error("rate-limit attemptsMax is below 1");
  const proxyTransport = createDefaultRpcTransport({
    url: rpcUrl,
    headers: { Origin: SOLANA_RPC_PROXY_ORIGIN },
  });
  const transportWithTimeoutAndRateLimitRetry: RpcTransport = async <TResponse>(
    request: Parameters<RpcTransport>[0]
  ) => {
    let waitMs = rateLimitRetryBounds.firstWaitMs;
    for (
      let attemptNumber = 1;
      attemptNumber <= rateLimitRetryBounds.attemptsMax;
      attemptNumber++
    ) {
      try {
        return await proxyTransport<TResponse>({
          ...request,
          signal: request.signal ?? AbortSignal.timeout(SOLANA_RPC_TIMEOUT_MS),
        });
      } catch (err) {
        if (
          !isRateLimitHttpError(err) ||
          attemptNumber === rateLimitRetryBounds.attemptsMax
        )
          throw err;
      }
      console.error(
        `Solana RPC responded with ${HTTP_STATUS_TOO_MANY_REQUESTS}; retrying after ${waitMs} ms`
      );
      await rateLimitRetryBounds.sleep(waitMs);
      waitMs *= 2;
    }
    throw new Error("rate-limit retry loop ended without a result");
  };
  return createSolanaRpcFromTransport(transportWithTimeoutAndRateLimitRetry);
}

export type SolanaRpc = ReturnType<typeof buildSolanaRpc>;

/** Kit reads RPC integers as bigint; slots and block heights fit a safe integer. */
export function safeIntegerOfSolanaRpcInteger(
  rpcInteger: bigint,
  fieldName: string
): number {
  if (rpcInteger < 0n)
    throw new Error(`${fieldName} ${rpcInteger} is negative`);
  if (rpcInteger > BigInt(Number.MAX_SAFE_INTEGER))
    throw new Error(
      `${fieldName} ${rpcInteger} is above the safe integer maximum`
    );
  return Number(rpcInteger);
}

export function bytesOfSolanaRpcBase64Data(
  base64Data: readonly [string, "base64"]
): Uint8Array {
  return Uint8Array.from(getBase64Encoder().encode(base64Data[0]));
}

export function base64WireTransactionOfSerializedBytes(
  serializedTransaction: Uint8Array
): Base64EncodedWireTransaction {
  return getBase64Decoder().decode(
    serializedTransaction
  ) as Base64EncodedWireTransaction;
}

/** JSON text of an RPC value; a bigint in the safe integer range prints as a number. */
export function stringifySolanaRpcValue(rpcValue: unknown): string {
  return JSON.stringify(rpcValue, (_key, fieldValue) => {
    if (typeof fieldValue !== "bigint") return fieldValue;
    return fieldValue >= BigInt(Number.MIN_SAFE_INTEGER) &&
      fieldValue <= BigInt(Number.MAX_SAFE_INTEGER)
      ? Number(fieldValue)
      : fieldValue.toString();
  });
}

export function buildSolanaStatusRpc(
  rpc: Rpc<GetSignatureStatusesApi & GetEpochInfoApi>
): SolanaStatusRpc {
  return {
    async readSignatureStatus(signatureText) {
      const response = await rpc
        .getSignatureStatuses([parseSolanaSignature(signatureText)], {
          searchTransactionHistory: true,
        })
        .send();
      if (response.value.length !== 1)
        throw new Error(
          `signature status read returned ${response.value.length} statuses; expected exactly 1`
        );
      const status = response.value[0];
      return {
        contextSlot: safeIntegerOfSolanaRpcInteger(
          response.context.slot,
          "context slot"
        ),
        status: status
          ? {
              commitment: parseSolanaCommitment(status.confirmationStatus),
              failed: status.err !== null && status.err !== undefined,
              slot: safeIntegerOfSolanaRpcInteger(status.slot, "status slot"),
            }
          : undefined,
      };
    },
    async readFinalizedPosition() {
      const epochInfo = await rpc
        .getEpochInfo({ commitment: "finalized" })
        .send();
      if (typeof epochInfo.blockHeight !== "bigint")
        throw new Error("finalized epoch info has no block height");
      return {
        blockHeight: safeIntegerOfSolanaRpcInteger(
          epochInfo.blockHeight,
          "finalized block height"
        ),
        slot: safeIntegerOfSolanaRpcInteger(
          epochInfo.absoluteSlot,
          "finalized slot"
        ),
      };
    },
  };
}
