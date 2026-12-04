import {
  Chain,
  ChainAddress,
  ChainContext,
  Network,
  QuoteWarning,
  Signer,
  TokenId,
  TransactionId,
  TransferState,
  UnattestedTokenId,
  UniversalAddress,
  VAA,
  Wormhole,
  WormholeMessageId,
  TransferReceipt as _TransferReceipt,
  amount,
  canonicalAddress,
  chainToPlatform,
  isAttested,
  isCompleted,
  isDestinationQueued,
  isFailed,
  isNative,
  isRedeemed,
  isSameToken,
  isSourceFinalized,
  isSourceInitiated,
  nativeTokenId,
  signSendWait,
  toUniversal,
} from "@wormhole-foundation/sdk-connect";
import * as routes from "@wormhole-foundation/sdk-connect/routes";
import { MultiTokenNtt, Ntt } from "@wormhole-foundation/sdk-definitions-ntt";
import { trackAxelar, trackExecutor } from "./tracking.js";

export namespace NttRoute {
  // Currently only wormhole attestations supported
  export type TransceiverType = "wormhole";

  export const TRIMMED_DECIMALS = 8;

  export type TransceiverConfig = {
    type: TransceiverType;
    address: string;
  };

  export type TokenConfig = {
    chain: Chain;
    token: string;
    manager: string;
    transceiver: TransceiverConfig[];
    tokenDecimals?: number;
    isWrappedGasToken?: boolean;
    unwrapsOnRedeem?: boolean;
    svmShims?: {
      postMessageShimOverride?: string;
      verifyVaaShimOverride?: string;
    };
    /** Estimated time of arrival in milliseconds. When specified, this value is used in quotes instead of the dynamic calculation. */
    eta?: number;
    /**
     * Settings of a Canton leg (CantonNttSettings of @wormhole-foundation/sdk-canton-ntt). A
     * Canton transfer needs at least `reserveCustodian`; the flow service URL and the pinned
     * package ids are needed on a network the SDK has no defaults for.
     */
    canton?: CantonSettings;
  };

  /** Pinned Daml package ids: the current one, and a retiring one during an upgrade */
  export type CantonPackageIds = { current: string; retiring?: string };

  /** The Canton settings of a token config; they travel to the Canton Ntt as contracts.ntt.canton */
  export type CantonSettings = {
    /** The party that holds the lock/unlock reserve (the admin, or nttCustody under a gg admin) */
    reserveCustodian?: string;
    /** Base URL of the NTT flow service */
    flowServiceUrl?: string;
    nttPackageIds?: CantonPackageIds;
    corePackageIds?: CantonPackageIds;
    /** The deployment's mode; every flow must agree */
    mode?: Ntt.Mode;
  };

  /** Ntt.Contracts with the Canton settings of a Canton leg */
  export type Contracts = Ntt.Contracts & { canton?: CantonSettings };

  export type Config = {
    // Token Name => Config
    tokens: Record<string, TokenConfig[]>;
  };

  /** Options for Per-TransferRequest settings */
  export interface Options {
    automatic: boolean;
    skipDstRateLimitCheck?: boolean;
  }

  export const ManualOptions: Options = {
    automatic: false,
  };

  export type NormalizedParams = {
    amount: amount.Amount;
    options: Ntt.TransferOptions;
    sourceContracts: Contracts;
    destinationContracts: Contracts;
    /**
     * The recipient as a native address, recorded by initiate for a Canton destination: the VAA
     * holds only the hash of the recipient party, and the Canton redeem needs the party.
     */
    recipient?: string;
    /**
     * The sender party, recorded by initiate for a Canton source: tracking reads the transfer's
     * update from the participant as this party, which the sender's own token may do.
     */
    sender?: string;
  };

  export interface ValidatedParams
    extends routes.ValidatedTransferParams<Options> {
    normalizedParams: NormalizedParams;
  }

  export type ManualAttestationReceipt = {
    id: WormholeMessageId;
    attestation: VAA<"Ntt:WormholeTransfer">;
  };

  /** The ledger evidence a Canton receipt reached DestinationFinalized on, when the receipt holds no destination transaction */
  export type DestinationFinalizationEvidence =
    /** The participant rejected the redeem with an answer that proves the VAA digest consumed */
    "ledgerRejection";

  export type ManualTransferReceipt<
    SC extends Chain = Chain,
    DC extends Chain = Chain,
  > = _TransferReceipt<ManualAttestationReceipt, SC, DC> & {
    params: ValidatedParams;
    finalizedBy?: DestinationFinalizationEvidence;
  };

  export function resolveSupportedNetworks(config: Config): Network[] {
    return ["Mainnet", "Testnet"];
  }

  export function resolveSupportedChains(
    config: Config,
    network: Network
  ): Chain[] {
    const configs = Object.values(config.tokens);
    return configs.flatMap((cfg) => cfg.map((chainCfg) => chainCfg.chain));
  }

  export function resolveSourceTokens(
    config: Config,
    fromChain: ChainContext<Network>
  ): TokenId[] {
    const srcTokens = Object.entries(config.tokens).reduce<TokenId[]>(
      (acc, [, configs]) => {
        const tokenConf = configs.find(
          (config) => config.chain === fromChain.chain
        );
        if (tokenConf) {
          acc.push(Wormhole.tokenId(fromChain.chain, tokenConf.token));

          if (tokenConf.isWrappedGasToken) {
            acc.push(nativeTokenId(fromChain.chain));
          }
        }
        return acc;
      },
      []
    );

    // TODO: dedupe?  //return routes.uniqueTokens(srcTokens);
    return srcTokens;
  }

  export function resolveDestinationTokens(
    config: Config,
    sourceToken: TokenId,
    fromChain: ChainContext<Network>,
    toChain: ChainContext<Network>
  ) {
    return Object.entries(config.tokens)
      .map(([, configs]) => {
        const match = configs.find(
          (config) =>
            config.chain === fromChain.chain &&
            (config.token.toLowerCase() ===
              canonicalAddress(sourceToken).toLowerCase() ||
              (isNative(sourceToken.address) && config.isWrappedGasToken))
        );
        if (!match) return;

        const remote = configs.find((config) => config.chain === toChain.chain);
        if (!remote) return;

        if (remote.unwrapsOnRedeem) {
          return nativeTokenId(toChain.chain);
        } else {
          return Wormhole.tokenId(toChain.chain, remote.token);
        }
      })
      .filter((x) => !!x) as TokenId[];
  }

  export function resolveNttContracts(
    config: Config,
    srcToken: TokenId,
    dstToken: TokenId
  ): { srcContracts: Contracts; dstContracts: Contracts } {
    const cfg = Object.values(config.tokens);
    const srcAddress = canonicalAddress(srcToken);
    const dstAddress = canonicalAddress(dstToken);

    for (const tokens of cfg) {
      const srcFound = tokens.find(
        (tc) =>
          tc.chain === srcToken.chain &&
          (tc.token.toLowerCase() === srcAddress.toLowerCase() ||
            (isNative(srcToken.address) && tc.isWrappedGasToken))
      );

      if (srcFound) {
        const dstFound = tokens.find(
          (tc) =>
            tc.chain === dstToken.chain &&
            (tc.token.toLowerCase() === dstAddress.toLowerCase() ||
              (isNative(dstToken.address) && tc.isWrappedGasToken))
        );

        if (dstFound) {
          return {
            srcContracts: {
              token: srcFound.token,
              tokenDecimals: srcFound.tokenDecimals,
              manager: srcFound.manager,
              transceiver: {
                wormhole: srcFound.transceiver.find(
                  (v) => v.type === "wormhole"
                )!.address,
              },
              svmShims: srcFound.svmShims,
              eta: srcFound.eta,
              ...(srcFound.canton ? { canton: srcFound.canton } : {}),
              peers: {
                [dstFound.chain]: {
                  manager: dstFound.manager,
                  tokenDecimals: dstFound.tokenDecimals,
                },
              },
            },
            dstContracts: {
              token: dstFound.token,
              tokenDecimals: dstFound.tokenDecimals,
              manager: dstFound.manager,
              transceiver: {
                wormhole: dstFound.transceiver.find(
                  (v) => v.type === "wormhole"
                )!.address,
              },
              svmShims: dstFound.svmShims,
              ...(dstFound.canton ? { canton: dstFound.canton } : {}),
              peers: {
                [srcFound.chain]: {
                  manager: srcFound.manager,
                  tokenDecimals: srcFound.tokenDecimals,
                },
              },
            },
          };
        }
      }
    }

    throw new Error("Cannot find Ntt contracts in config for: " + srcAddress);
  }

  export function resolveDestinationNttContracts<C extends Chain>(
    config: Config,
    srcManager: ChainAddress<C>,
    dstChain: Chain
  ): Contracts {
    const cfg = Object.values(config.tokens);
    const address = canonicalAddress(srcManager);
    for (const tokens of cfg) {
      const found = tokens.find(
        (tc) =>
          tc.manager.toLowerCase() === address.toLowerCase() &&
          tc.chain === srcManager.chain
      );
      if (found) {
        const remote = tokens.find((tc: TokenConfig) => tc.chain === dstChain);
        if (!remote) {
          throw new Error(
            `Cannot find destination Ntt contracts in config for: ${address}`
          );
        }
        return {
          token: remote.unwrapsOnRedeem ? "native" : remote.token,
          tokenDecimals: remote.tokenDecimals,
          manager: remote.manager,
          transceiver: {
            wormhole: remote.transceiver.find((v) => v.type === "wormhole")!
              .address,
          },
          svmShims: remote.svmShims,
          ...(remote.canton ? { canton: remote.canton } : {}),
          peers: {
            [found.chain]: {
              manager: found.manager,
              tokenDecimals: found.tokenDecimals,
            },
          },
        };
      }
    }
    throw new Error("Cannot find Ntt contracts in config for: " + address);
  }

  /** The universal address of a Canton party: the hash that a VAA holds for it. Throws for any other address. */
  export function cantonPartyAddress(party: string): UniversalAddress {
    if (!party.includes("::"))
      throw new Error(`${party.slice(0, 80)} is not a Canton party`);
    const native = Wormhole.parseAddress("Canton", party) as unknown as {
      toParty(): string;
      toUniversalAddress(): UniversalAddress;
    };
    let parsedParty: string | undefined;
    try {
      parsedParty = native.toParty();
    } catch {
      parsedParty = undefined;
    }
    if (parsedParty !== party)
      throw new Error(`${party.slice(0, 80)} is not a Canton party`);
    return native.toUniversalAddress();
  }

  /**
   * The receipt with the Canton recipient party, for a receipt that has none (resume reads only
   * the VAA, which holds the hash of the party). Throws unless the hash of `party` is the VAA
   * recipient.
   */
  export function withCantonRecipient(
    receipt: ManualTransferReceipt,
    party: string
  ): ManualTransferReceipt {
    if (!isCanton(receipt.to))
      throw new Error(
        `The receipt is into ${receipt.to}, it is not into Canton`
      );
    if (!isAttested(receipt) && !isRedeemed(receipt))
      throw new Error(
        `The receipt in state ${receipt.state} has no attestation to check the recipient against`
      );
    const partyAddress = cantonPartyAddress(party);
    const vaaRecipient =
      receipt.attestation.attestation.payload["nttManagerPayload"].payload
        .recipientAddress;
    if (!partyAddress.equals(vaaRecipient))
      throw new Error(
        `The Canton party ${party} is not the VAA recipient ${vaaRecipient.toString()}`
      );
    return {
      ...receipt,
      params: {
        ...receipt.params,
        normalizedParams: {
          ...receipt.params.normalizedParams,
          recipient: party,
        },
      },
    };
  }

  /** True for a chain of the Canton platform */
  export function isCanton(chain: Chain): boolean {
    return chainToPlatform(chain) === "Canton";
  }

  /**
   * A Canton amount is in units of the NttManager's tokenDecimals, but a Canton instrument keeps
   * no decimals on the ledger: the platform answers getDecimals from
   * CantonPlatformOptions.instrumentDecimals, else with the 10 decimals of a Daml Decimal. A
   * request built with other decimals than the manager's would move a multiple of the amount it
   * shows. Returns the error for a Canton leg whose request decimals differ from `decimals`.
   */
  export function cantonDecimalsError(
    leg: "source" | "destination",
    token: TokenId,
    requestDecimals: number,
    decimals: number
  ): Error | undefined {
    if (!isCanton(token.chain) || requestDecimals === decimals)
      return undefined;
    const instrument = canonicalAddress(token);
    return new Error(
      `The Canton ${leg} token ${instrument} has ${decimals} decimals, the transfer request ${requestDecimals}. ` +
        `Set CantonPlatformOptions.instrumentDecimals["${instrument}"] = ${decimals} on the Canton platform ` +
        `(without it an instrument has 10), or pass ${leg}Decimals: ${decimals} to RouteTransferRequest.create`
    );
  }

  /**
   * Checks the request decimals of the Canton legs against the route config's tokenDecimals,
   * without a network call. A Canton leg needs a configured tokenDecimals.
   */
  export function checkCantonConfigDecimals<N extends Network>(
    request: routes.RouteTransferRequest<N>,
    srcContracts: Ntt.Contracts,
    dstContracts: Ntt.Contracts
  ): Error | undefined {
    for (const [leg, details, contracts] of [
      ["source", request.source, srcContracts],
      ["destination", request.destination, dstContracts],
    ] as const) {
      if (!isCanton(details.id.chain)) continue;
      if (contracts.tokenDecimals === undefined)
        return new Error(
          `The Canton ${leg} NTT config has no tokenDecimals; set it to the NttManager's tokenDecimals`
        );
      const error = cantonDecimalsError(
        leg,
        details.id,
        details.decimals,
        contracts.tokenDecimals
      );
      if (error) return error;
    }
    return undefined;
  }

  /**
   * Checks the request decimals of each Canton leg against its NttManager's tokenDecimals (read
   * through the Canton Ntt, which also compares them with the configured ones). Throws on a
   * mismatch; does nothing for a request with no Canton leg.
   */
  export async function checkCantonLegs<N extends Network>(
    request: routes.RouteTransferRequest<N>,
    params: NormalizedParams
  ): Promise<void> {
    for (const [leg, chain, details, contracts] of [
      ["source", request.fromChain, request.source, params.sourceContracts],
      [
        "destination",
        request.toChain,
        request.destination,
        params.destinationContracts,
      ],
    ] as const) {
      if (!isCanton(chain.chain)) continue;
      const ntt = await chain.getProtocol("Ntt", { ntt: contracts });
      const error = cantonDecimalsError(
        leg,
        details.id,
        details.decimals,
        await ntt.getTokenDecimals()
      );
      if (error) throw error;
    }
  }

  // returns true if the amount is greater than 95% of the capacity
  // useful for warning about the possibility of a transfer being queued
  export function isCapacityThresholdExceeded(
    amount: bigint,
    capacity: bigint
  ): boolean {
    const threshold = (capacity * 95n) / 100n;
    return amount > threshold;
  }

  export function trimAmount(
    amt: amount.Amount,
    dstTokenDecimals: number
  ): amount.Amount {
    // remove dust to avoid `TransferAmountHasDust` revert reason
    const truncatedAmount = amount.truncate(
      amt,
      Math.min(amt.decimals, dstTokenDecimals, NttRoute.TRIMMED_DECIMALS)
    );
    return truncatedAmount;
  }
}
export namespace MultiTokenNttRoute {
  export type Config = {
    contracts: MultiTokenNtt.Contracts[];
    perTokenOverrides?: MultiTokenNttRoute.PerTokenGasLimit;
    axelarGasMultiplier?: number | "auto";
  };

  export type NormalizedParams = {
    amount: amount.Amount;
    sourceContracts: MultiTokenNtt.Contracts;
    destinationContracts: MultiTokenNtt.Contracts;
    sourceTokenId: TokenId;
    destinationTokenId: TokenId;
    originalTokenId: MultiTokenNtt.OriginalTokenId;
    sendTransceivers: Ntt.TransceiverMeta[];
    gasLimit: bigint;
    referrerFeeDbps?: bigint;
  };

  export type Options = {
    // 0.0 - 1.0 percentage of the maximum gas drop-off amount
    nativeGas?: number;
  };

  export interface ValidatedParams
    extends routes.ValidatedTransferParams<Options> {
    normalizedParams: NormalizedParams;
  }

  export type AttestationReceipt = {
    id: WormholeMessageId;
    attestation: VAA<"MultiTokenNtt:WormholeTransfer">;
  };

  export type TransferReceipt<
    SC extends Chain = Chain,
    DC extends Chain = Chain,
  > = _TransferReceipt<AttestationReceipt, SC, DC> & {
    params: ValidatedParams;
    trackingInfo: {
      transceiverAttested: { [type: string]: boolean };
    };
  };

  export function resolveSupportedNetworks(
    contracts: MultiTokenNtt.Contracts[]
  ): Network[] {
    return ["Mainnet", "Testnet"];
  }

  export function resolveSupportedChains(
    contracts: MultiTokenNtt.Contracts[],
    network: Network
  ): Chain[] {
    return contracts.flatMap((c) => c.chain);
  }

  export function resolveContracts(
    contracts: MultiTokenNtt.Contracts[],
    chain: Chain
  ): MultiTokenNtt.Contracts {
    const cfg = contracts.find((c) => c.chain === chain);
    if (!cfg) {
      throw new Error(
        "Cannot find MultiTokenNtt contracts in config for: " + chain
      );
    }
    return cfg;
  }

  // Helper function to get the destination TokenId
  export async function getDestinationTokenId<
    N extends Network,
    FC extends Chain = Chain,
    TC extends Chain = Chain,
  >(
    sourceToken: TokenId,
    fromChain: ChainContext<N, FC>,
    toChain: ChainContext<N, TC>,
    contracts: MultiTokenNtt.Contracts[],
    originalToken?: MultiTokenNtt.OriginalTokenId
  ): Promise<TokenId> {
    if (sourceToken.chain !== fromChain.chain) {
      throw new Error("Source token must be native to the source chain");
    }

    const sourceNtt = await fromChain.getProtocol("MultiTokenNtt", {
      multiTokenNtt: MultiTokenNttRoute.resolveContracts(
        contracts,
        fromChain.chain
      ),
    });

    const destinationNtt = await toChain.getProtocol("MultiTokenNtt", {
      multiTokenNtt: MultiTokenNttRoute.resolveContracts(
        contracts,
        toChain.chain
      ),
    });

    if (isNative(sourceToken.address)) {
      sourceToken = await sourceNtt.getWrappedNativeToken();
    }

    originalToken =
      originalToken ?? (await sourceNtt.getOriginalToken(sourceToken));

    // If the token exists on the destination chain, return it
    const destinationToken = await destinationNtt.getLocalToken(originalToken);
    if (destinationToken) {
      // If the destination token is the wrapped native token,
      // return the native token since it gets unwrapped by the contract
      const wrappedNativeToken = await destinationNtt.getWrappedNativeToken();
      if (isSameToken(wrappedNativeToken, destinationToken)) {
        return nativeTokenId(toChain.chain);
      }
      return destinationToken;
    }

    // Otherwise the token will be created by the contract when the transfer is completed
    const tokenMeta = await sourceNtt.getTokenMeta(sourceToken);

    // The destination token address is deterministic, so calculate it here
    // NOTE: there is a very slim race condition where the token is overridden before a transfer is completed
    const destinationTokenAddress =
      await destinationNtt.calculateLocalTokenAddress(originalToken, tokenMeta);

    return {
      chain: toChain.chain,
      address: destinationTokenAddress,
      isUnattested: true,
      // TODO: decimals may need to be adjusted for non-EVM platforms if we support them
      decimals: tokenMeta.decimals,
      originalTokenId: Wormhole.tokenId(
        sourceToken.chain,
        sourceToken.address.toString()
      ),
    } as UnattestedTokenId;
  }

  export type PerTokenGasLimit = Partial<
    Record<
      Chain,
      Record<
        string,
        {
          gasLimit?: bigint;
        }
      >
    >
  >;

  export async function estimateGasLimit<N extends Network>(
    request: routes.RouteTransferRequest<N>,
    originalTokenId: MultiTokenNtt.OriginalTokenId,
    contracts: MultiTokenNtt.Contracts[],
    overrides?: PerTokenGasLimit
  ): Promise<bigint> {
    if (overrides) {
      const destinationTokenAddress = canonicalAddress(request.destination.id);
      const override =
        overrides[request.destination.id.chain]?.[destinationTokenAddress];
      if (override?.gasLimit !== undefined) {
        return override.gasLimit;
      }
    }

    const destinationContracts = MultiTokenNttRoute.resolveContracts(
      contracts,
      request.toChain.chain
    );

    const destinationNtt = await request.toChain.getProtocol("MultiTokenNtt", {
      multiTokenNtt: destinationContracts,
    });

    const gasLimit = await destinationNtt.estimateGasLimit(originalTokenId);

    return gasLimit;
  }

  /**
   * Reads the destination chain's inbound rate limit for the given token and
   * source chain. Always returns `currentCapacity` (the amount that can be
   * transferred right now) when a rate limit is configured, and additionally a
   * `DestinationCapacityWarning` when the received amount is close enough to the
   * capacity that the transfer is likely to be queued/delayed.
   */
  export async function checkRateLimit<N extends Network>(
    destinationNtt: MultiTokenNtt<N, Chain>,
    fromChain: Chain,
    originalTokenId: MultiTokenNtt.OriginalTokenId,
    receivedAmount: amount.Amount,
    duration: bigint
  ): Promise<{
    warnings?: QuoteWarning[];
    currentCapacity?: amount.Amount;
  }> {
    if (duration > 0n) {
      const inboundLimit = await destinationNtt.getInboundLimit(
        originalTokenId,
        fromChain
      );

      if (inboundLimit !== null) {
        const capacity = await destinationNtt.getCurrentInboundCapacity(
          originalTokenId,
          fromChain
        );

        const currentCapacity = amount.fromBaseUnits(
          capacity,
          receivedAmount.decimals
        );

        const warnings: QuoteWarning[] | undefined =
          NttRoute.isCapacityThresholdExceeded(
            amount.units(receivedAmount),
            capacity
          )
            ? [
                {
                  type: "DestinationCapacityWarning",
                  delayDurationSec: Number(duration),
                },
              ]
            : undefined;

        return { warnings, currentCapacity };
      }
    }
    return {};
  }

  export async function isWrappedToken<N extends Network>(
    chain: ChainContext<N>,
    token: TokenId,
    contracts: MultiTokenNtt.Contracts[]
  ): Promise<boolean> {
    const ntt = await chain.getProtocol("MultiTokenNtt", {
      multiTokenNtt: MultiTokenNttRoute.resolveContracts(
        contracts,
        chain.chain
      ),
    });

    return await ntt.isWrappedToken(token);
  }

  export async function getOriginalToken<N extends Network>(
    chain: ChainContext<N>,
    token: TokenId,
    contracts: MultiTokenNtt.Contracts[]
  ): Promise<TokenId> {
    const ntt = await chain.getProtocol("MultiTokenNtt", {
      multiTokenNtt: MultiTokenNttRoute.resolveContracts(
        contracts,
        chain.chain
      ),
    });

    const originalToken = await ntt.getOriginalToken(token);
    if (originalToken === null) {
      throw new Error("Token is not a wrapped token");
    }

    return {
      chain: originalToken.chain,
      address: originalToken.address.toNative(originalToken.chain),
    };
  }

  export async function buildCompleteXfer<
    N extends Network,
    R extends TransferReceipt,
  >(chain: ChainContext<N>, receipt: R) {
    if (!isAttested(receipt) && !isFailed(receipt)) {
      if (isRedeemed(receipt)) return null;
      throw new Error(
        "The source must be finalized in order to complete the transfer"
      );
    }

    if (!receipt.attestation) {
      throw new Error("No attestation found on the transfer receipt");
    }

    const ntt = await chain.getProtocol("MultiTokenNtt", {
      multiTokenNtt: receipt.params.normalizedParams.destinationContracts,
    });

    const { sendTransceivers } = receipt.params.normalizedParams;
    const wormhole = sendTransceivers.find(
      (t) => t.type.toLowerCase() === "wormhole"
    );
    if (!wormhole) {
      throw new Error(
        "No Wormhole transceiver found, cannot complete manual transfer"
      );
    }

    const wormholeAttested = await ntt.transceiverAttestedToMessage(
      receipt.from,
      (receipt as any).attestation.attestation.payload.nttManagerPayload,
      wormhole.index
    );
    if (wormholeAttested) {
      // already attested by the wormhole transceiver
      return null;
    }

    return ntt.redeem((receipt as any).attestation.attestation);
  }

  export async function complete<N extends Network, R extends TransferReceipt>(
    signer: Signer,
    chain: ChainContext<N>,
    receipt: R
  ): Promise<R> {
    const xfer = await buildCompleteXfer(chain, receipt);
    if (!xfer) return receipt;

    await signSendWait(chain, xfer, signer);

    return receipt;
  }

  export async function buildFinalizeXfer<
    N extends Network,
    R extends TransferReceipt,
  >(chain: ChainContext<N>, receipt: R) {
    const {
      attestation: { attestation: vaa },
    } = receipt as any;

    const ntt = await chain.getProtocol("MultiTokenNtt", {
      multiTokenNtt: receipt.params.normalizedParams.destinationContracts,
    });
    return ntt.completeInboundQueuedTransfer(
      receipt.from,
      vaa.payload.nttManagerPayload
    );
  }

  export async function finalize<N extends Network, R extends TransferReceipt>(
    signer: Signer,
    chain: ChainContext<N>,
    receipt: R
  ): Promise<R> {
    if (!isDestinationQueued(receipt)) {
      throw new Error(
        "The transfer must be destination queued in order to finalize"
      );
    }

    const xfer = await buildFinalizeXfer(chain, receipt);
    const finalizeTxids = await signSendWait(chain, xfer, signer);
    return {
      ...receipt,
      state: TransferState.DestinationFinalized,
      destinationTxs: [...(receipt.destinationTxs ?? []), ...finalizeTxids],
    };
  }

  export async function resume<N extends Network, R extends TransferReceipt>(
    tx: TransactionId,
    wh: Wormhole<N>,
    contracts: MultiTokenNtt.Contracts[]
  ): Promise<R> {
    const fromChain = wh.getChain(tx.chain);
    const [msg] = await fromChain.parseTransaction(tx.txid);
    if (!msg) throw new Error("No Wormhole messages found");

    const vaa = await wh.getVaa(msg, "MultiTokenNtt:WormholeTransfer");
    if (!vaa) throw new Error("No VAA found for transaction: " + tx.txid);

    const { payload } = vaa.payload.nttManagerPayload;

    const sourceContracts = MultiTokenNttRoute.resolveContracts(
      contracts,
      fromChain.chain
    );
    if (
      !payload.sender.equals(
        toUniversal(fromChain.chain, sourceContracts.manager)
      )
    ) {
      throw new Error("Invalid source manager");
    }

    const destinationContracts = MultiTokenNttRoute.resolveContracts(
      contracts,
      payload.toChain
    );

    const { trimmedAmount } = payload.data;
    const amt = amount.fromBaseUnits(
      trimmedAmount.amount,
      trimmedAmount.decimals
    );

    const originalTokenId: MultiTokenNtt.OriginalTokenId = {
      chain: payload.data.token.token.chainId,
      address: payload.data.token.token.tokenAddress,
    };

    const sourceNtt = await fromChain.getProtocol("MultiTokenNtt", {
      multiTokenNtt: sourceContracts,
    });
    let sourceTokenId = await sourceNtt.getLocalToken(originalTokenId);
    if (sourceTokenId === null) throw new Error("Source token not found");

    const sourceWrappedNativeToken = await sourceNtt.getWrappedNativeToken();
    if (isSameToken(sourceWrappedNativeToken, sourceTokenId)) {
      sourceTokenId = nativeTokenId(fromChain.chain);
    }

    const destinationTokenId = await MultiTokenNttRoute.getDestinationTokenId(
      sourceTokenId,
      fromChain,
      wh.getChain(payload.toChain),
      contracts,
      originalTokenId
    );

    const sendTransceivers = await sourceNtt.getSendTransceivers(
      payload.toChain
    );

    const msgId: WormholeMessageId = {
      chain: vaa.emitterChain,
      emitter: vaa.emitterAddress,
      sequence: vaa.sequence,
    };

    return {
      from: vaa.emitterChain,
      to: payload.toChain,
      state: TransferState.Attested,
      originTxs: [tx],
      attestation: {
        id: msgId,
        attestation: vaa,
      },
      params: {
        amount: amount.display(amt),
        normalizedParams: {
          amount: amt,
          sourceContracts,
          destinationContracts,
          sourceTokenId,
          destinationTokenId,
          originalTokenId,
          sendTransceivers,
          gasLimit: 0n,
        },
        options: {},
      },
      trackingInfo: { transceiverAttested: {} },
    } as R;
  }

  export async function* track<N extends Network, R extends TransferReceipt>(
    wh: Wormhole<N>,
    receipt: R,
    isManual?: boolean,
    timeout?: number
  ) {
    let leftover = timeout ? timeout : 60 * 60 * 1000;
    while (leftover > 0 && !isCompleted(receipt)) {
      const start = Date.now();

      if (isSourceInitiated(receipt) || isSourceFinalized(receipt)) {
        const txid = receipt.originTxs.at(-1)!;

        // TODO: can pass txid when this is published: https://github.com/wormhole-foundation/wormhole-sdk-ts/pull/909
        const fromChain: ChainContext<N> = wh.getChain(receipt.from);
        const [msg] = await fromChain.parseTransaction(txid.txid);
        if (!msg) throw new Error("No Wormhole messages found");

        const vaa = await wh.getVaa(
          msg,
          "MultiTokenNtt:WormholeTransfer",
          timeout
        );
        if (!vaa) throw new Error("No VAA found for transaction: " + txid.txid);

        const msgId: WormholeMessageId = {
          chain: vaa.emitterChain,
          emitter: vaa.emitterAddress,
          sequence: vaa.sequence,
        };

        receipt = {
          ...receipt,
          state: TransferState.Attested,
          attestation: {
            id: msgId,
            attestation: vaa,
          },
        };
        yield receipt;
      }

      const toChain = wh.getChain(receipt.to);
      const destinationNtt = await toChain.getProtocol("MultiTokenNtt", {
        multiTokenNtt: receipt.params.normalizedParams.destinationContracts,
      });

      // Check if the transfer was redeemed
      if (isAttested(receipt) || isFailed(receipt)) {
        if (!receipt.attestation) {
          throw new Error("No attestation found");
        }

        const vaa = receipt.attestation.attestation;

        if (await destinationNtt.getIsApproved(vaa)) {
          // All transceivers have approved the transfer
          receipt = {
            ...receipt,
            state: TransferState.DestinationInitiated,
            attestation: receipt.attestation,
          };
          yield receipt;
        } else {
          const { sendTransceivers } = receipt.params.normalizedParams;

          // The Wormhole transceiver may wait to attest until all other transceivers have attested
          // so we want to check it last
          const sortedTransceivers = [...sendTransceivers].sort((a, b) => {
            const aType = a.type.toLowerCase();
            const bType = b.type.toLowerCase();
            if (aType === "wormhole" && bType !== "wormhole") return 1;
            if (aType !== "wormhole" && bType === "wormhole") return -1;
            return 0;
          });

          for (const transceiver of sortedTransceivers) {
            const transceiverType = transceiver.type.toLowerCase();
            if (receipt.trackingInfo.transceiverAttested[transceiverType]) {
              continue;
            }

            const attested = await destinationNtt.transceiverAttestedToMessage(
              receipt.from,
              vaa.payload.nttManagerPayload,
              transceiver.index
            );
            if (attested) {
              receipt.trackingInfo.transceiverAttested[transceiverType] = true;
              if (isFailed(receipt)) {
                // Reset the receipt status if the transceiver attested
                receipt = {
                  ...receipt,
                  attestation: receipt.attestation!,
                  state: TransferState.Attested,
                };
                yield receipt;
              }
              continue;
            }

            if (transceiverType === "wormhole") {
              // Manual transfers don't use executor
              if (!isManual) {
                receipt = await trackExecutor(wh.network, receipt);
              }
            } else if (transceiverType === "axelar") {
              receipt = await trackAxelar(wh.network, receipt);
            } else {
              throw new Error(
                `Unsupported transceiver type: ${transceiver.type}`
              );
            }
            yield receipt;
            // We are breaking here so we only track one transceiver at a time
            // until all transceivers have attested. Otherwise the receipt state
            // may jump around too much resulting in a glitchy UI.
            break;
          }
        }
      }

      if (isRedeemed(receipt) || isDestinationQueued(receipt)) {
        const vaa = receipt.attestation.attestation;

        const queuedTransfer = await destinationNtt.getInboundQueuedTransfer(
          vaa.emitterChain,
          vaa.payload.nttManagerPayload
        );
        if (queuedTransfer !== null) {
          receipt = {
            ...receipt,
            state: TransferState.DestinationQueued,
            queueReleaseTime: new Date(
              queuedTransfer.rateLimitExpiryTimestamp * 1000
            ),
          };
        } else if (await destinationNtt.getIsExecuted(vaa)) {
          receipt = {
            ...receipt,
            state: TransferState.DestinationFinalized,
          };
        }
      }

      yield receipt;

      // Sleep for a bit so we don't spam requests
      await new Promise((resolve) => setTimeout(resolve, 5000));
      leftover -= Date.now() - start;
    }

    return receipt;
  }
}
