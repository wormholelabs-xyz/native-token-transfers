// ethers adapter for EthereumSigner. RPC through the labs proxy with the required Origin header.
import {
  FetchRequest,
  JsonRpcProvider,
  Transaction,
  Wallet,
  isError,
} from "ethers";

import type { NetworkName } from "./config.js";
import type {
  EthereumCallResult,
  EthereumReceiptSummary,
  EthereumSigner,
} from "./evm-send.js";

const DEFAULT_ETHEREUM_RPC_BY_NETWORK: Record<NetworkName, string> = {
  Mainnet: "https://rpc.labsapis.com/mainnet/ethereum",
  Testnet: "https://rpc.labsapis.com/testnet/sepolia",
};
const RPC_PROXY_ORIGIN = "https://portalbridge.com";
const ETHEREUM_RPC_TIMEOUT_MS = 15_000;

function readEthereumPrivateKeyHex(): string {
  const ethereumPrivateKeyHex = process.env.ETH_PRIVATE_KEY;
  if (!ethereumPrivateKeyHex)
    throw new Error("ETH_PRIVATE_KEY env var not set");
  return ethereumPrivateKeyHex;
}

/** Wallet address from ETH_PRIVATE_KEY, computed locally. */
export function deriveEthereumAddress(): string {
  return new Wallet(readEthereumPrivateKeyHex()).address;
}

export function buildEthersSigner(network: NetworkName): EthereumSigner {
  const rpcRequest = new FetchRequest(
    process.env.ETH_RPC ?? DEFAULT_ETHEREUM_RPC_BY_NETWORK[network]
  );
  rpcRequest.setHeader("Origin", RPC_PROXY_ORIGIN);
  rpcRequest.timeout = ETHEREUM_RPC_TIMEOUT_MS;
  const provider = new JsonRpcProvider(rpcRequest, undefined, {
    staticNetwork: false,
  });
  const wallet = new Wallet(readEthereumPrivateKeyHex(), provider);

  return {
    getAddress: () => wallet.getAddress(),
    getChainId: async () => (await provider.getNetwork()).chainId,
    call: (request) => wallet.call(request),
    async callAtBlock(request, blockNumber): Promise<EthereumCallResult> {
      try {
        return {
          kind: "returned",
          returnData: await provider.call({
            ...request,
            blockTag: blockNumber,
          }),
        };
      } catch (err) {
        if (isError(err, "CALL_EXCEPTION") && typeof err.data === "string")
          return { kind: "reverted", revertData: err.data };
        throw err;
      }
    },
    async readBlock(blockTag) {
      const block = await provider.getBlock(blockTag);
      if (!block) throw new Error(`Ethereum block ${blockTag} not found`);
      return {
        number: BigInt(block.number),
        timestampSeconds: BigInt(block.timestamp),
      };
    },
    estimateGas: (request) => wallet.estimateGas(request),
    async signTransaction(request) {
      const populated = await wallet.populateTransaction(request);
      const signedTransactionHex = await wallet.signTransaction(populated);
      const hash = Transaction.from(signedTransactionHex).hash;
      if (!hash) throw new Error("signed transaction has no hash");
      return { signedTransactionHex, hash };
    },
    async broadcastSignedTransaction(signed) {
      await provider.broadcastTransaction(signed.signedTransactionHex);
    },
    async waitForReceipt(
      hash,
      confirmations,
      timeoutMs
    ): Promise<EthereumReceiptSummary | null> {
      const receipt = await provider.waitForTransaction(
        hash,
        confirmations,
        timeoutMs
      );
      if (!receipt) return null;
      return {
        hash: receipt.hash,
        blockNumber: BigInt(receipt.blockNumber),
        status: receipt.status ?? 0,
        logs: receipt.logs.map((log) => ({
          address: log.address,
          topics: log.topics,
          data: log.data,
        })),
      };
    },
  };
}
