import {
  AttestedTransferReceipt,
  Chain,
  ChainAddress,
  ChainContext,
  CompletedTransferReceipt,
  DestinationQueuedTransferReceipt,
  Network,
  RedeemedTransferReceipt,
  Signer,
  TokenId,
  TransactionId,
  TransferState,
  VAA,
  Wormhole,
  WormholeMessageId,
  amount,
  canonicalAddress,
  isAttested,
  isDestinationQueued,
  isRedeemed,
  isSourceFinalized,
  isSourceInitiated,
  signSendWait,
  finality,
  isNative,
  guardians,
  chainToPlatform,
  toUniversal,
} from "@wormhole-foundation/sdk-connect";
import * as routes from "@wormhole-foundation/sdk-connect/routes";
import { NttRoute } from "./types.js";

type Op = NttRoute.Options;
type Tp = routes.TransferParams<Op>;
type Vr = routes.ValidationResult<Op>;

type Vp = NttRoute.ValidatedParams;
type QR = routes.QuoteResult<Op, Vp>;
type Q = routes.Quote<Op, Vp>;

type R = NttRoute.ManualTransferReceipt;

/** A Canton source leg: its contracts and the party that sent the transfer */
type CantonSource = { contracts: NttRoute.Contracts; sender: string };

/** The Canton Ntt reads the message id of a transfer's update as a party (CantonNtt.getMessageId) */
type MessageIdReader = {
  getMessageId(txid: string, readAs: string): Promise<WormholeMessageId>;
};

/** The Canton Ntt classifies a redeem rejection of its signer (CantonNtt.redeemRejectionProvesDigestConsumed) */
type RedeemRejectionClassifier = {
  redeemRejectionProvesDigestConsumed(
    rejection: unknown,
    attestation: VAA<"Ntt:WormholeTransfer">
  ): boolean;
};

/** Whether a ledger rejection of a Canton redeem proves the VAA digest consumed */
function cantonRejectionProvesRedeemed(
  ntt: unknown,
  rejection: unknown,
  attestation: VAA<"Ntt:WormholeTransfer">
): boolean {
  const classifier = ntt as Partial<RedeemRejectionClassifier>;
  if (typeof classifier.redeemRejectionProvesDigestConsumed !== "function")
    return false;
  return classifier.redeemRejectionProvesDigestConsumed(rejection, attestation);
}

/** A redeem into Canton counts only with the committed update ids of the signer's redeem */
function recordsCommittedRedeem(receipt: {
  destinationTxs?: TransactionId[];
}): boolean {
  return (
    receipt.destinationTxs !== undefined && receipt.destinationTxs.length > 0
  );
}

/**
 * The message id of a Canton transfer, read from its update on the participant. With the source
 * leg (a receipt of initiate has it), the update is read as the sender party, which a token that
 * acts as the sender may do. Without it (resume has only the transaction id), the Canton core's
 * parseTransaction reads the update as the parties of CantonPlatformOptions.readAs, else as any
 * party, which needs a token with the CanReadAsAnyParty right.
 */
async function cantonMessageId<N extends Network>(
  wh: Wormhole<N>,
  chain: Chain,
  txid: string,
  source?: CantonSource
): Promise<WormholeMessageId> {
  const fromChain = wh.getChain(chain);
  if (source) {
    const ntt = (await fromChain.getProtocol("Ntt", {
      ntt: source.contracts,
    })) as unknown as Partial<MessageIdReader>;
    if (typeof ntt.getMessageId === "function")
      return ntt.getMessageId(txid, source.sender);
  }
  const [msg] = await fromChain.parseTransaction(txid);
  if (!msg)
    throw new Error(`No Wormhole message found in Canton update ${txid}`);
  return msg;
}

/**
 * The VAA of a source transaction. For Canton the message id is read from the update on the
 * participant (see cantonMessageId), not looked up by transaction id on Wormholescan.
 */
async function transferVaa<N extends Network>(
  wh: Wormhole<N>,
  chain: Chain,
  txid: string,
  timeout?: number,
  cantonSource?: CantonSource
) {
  if (!NttRoute.isCanton(chain))
    return wh.getVaa(txid, "Ntt:WormholeTransfer", timeout);
  const msg = await cantonMessageId(wh, chain, txid, cantonSource);
  return wh.getVaa(msg, "Ntt:WormholeTransfer", timeout);
}

export function nttManualRoute(config: NttRoute.Config) {
  class NttRouteImpl<N extends Network> extends NttManualRoute<N> {
    static override config = config;
  }
  return NttRouteImpl;
}

export class NttManualRoute<N extends Network>
  extends routes.FinalizableRoute<N, Op, Vp, R>
  implements routes.StaticRouteMethods<typeof NttManualRoute>
{
  static NATIVE_GAS_DROPOFF_SUPPORTED: boolean = false;
  static IS_AUTOMATIC: boolean = false;

  // @ts-ignore
  // Since we set the config on the static class, access it with this param
  // the NttManualRoute.config will always be empty
  readonly staticConfig = this.constructor.config;
  static config: NttRoute.Config = { tokens: {} };

  static meta = { name: "ManualNtt" };

  static supportedNetworks(): Network[] {
    return NttRoute.resolveSupportedNetworks(this.config);
  }

  static supportedChains(network: Network): Chain[] {
    return NttRoute.resolveSupportedChains(this.config, network);
  }

  static async supportedSourceTokens(
    fromChain: ChainContext<Network>
  ): Promise<TokenId[]> {
    return NttRoute.resolveSourceTokens(this.config, fromChain);
  }

  static async supportedDestinationTokens<N extends Network>(
    sourceToken: TokenId,
    fromChain: ChainContext<N>,
    toChain: ChainContext<N>
  ): Promise<TokenId[]> {
    return NttRoute.resolveDestinationTokens(
      this.config,
      sourceToken,
      fromChain,
      toChain
    );
  }

  static isProtocolSupported<N extends Network>(
    chain: ChainContext<N>
  ): boolean {
    return chain.supportsProtocol("Ntt");
  }

  getDefaultOptions(): Op {
    return NttRoute.ManualOptions;
  }

  async validate(
    request: routes.RouteTransferRequest<N>,
    params: Tp
  ): Promise<Vr> {
    const options = params.options ?? this.getDefaultOptions();

    const parsedAmount = amount.parse(params.amount, request.source.decimals);
    // The trimmedAmount may differ from the parsedAmount if the parsedAmount includes dust
    const trimmedAmount = NttRoute.trimAmount(
      parsedAmount,
      request.destination.decimals
    );

    const wrapNative = isNative(request.source.id.address);

    const { srcContracts, dstContracts } = NttRoute.resolveNttContracts(
      this.staticConfig,
      request.source.id,
      request.destination.id
    );

    const decimalsError = NttRoute.checkCantonConfigDecimals(
      request,
      srcContracts,
      dstContracts
    );
    if (decimalsError) return { valid: false, error: decimalsError, params };

    const validatedParams: Vp = {
      amount: params.amount,
      normalizedParams: {
        amount: trimmedAmount,
        sourceContracts: srcContracts,
        destinationContracts: dstContracts,
        options: {
          queue: false,
          automatic: false,
          wrapNative,
        },
      },
      options,
    };
    return { valid: true, params: validatedParams };
  }

  async quote(
    request: routes.RouteTransferRequest<N>,
    params: Vp
  ): Promise<QR> {
    const dstAmount = amount.scale(
      params.normalizedParams.amount,
      request.destination.decimals
    );

    try {
      await NttRoute.checkCantonLegs(request, params.normalizedParams);
    } catch (err) {
      return { success: false, error: err as Error };
    }

    const result: QR = {
      success: true,
      params,
      sourceToken: {
        token: request.source.id,
        amount: params.normalizedParams.amount,
      },
      destinationToken: {
        token: request.destination.id,
        amount: dstAmount,
      },
      eta:
        params.normalizedParams.sourceContracts.eta ??
        finality.estimateFinalityTime(request.fromChain.chain) +
          guardians.guardianAttestationEta * 1000,
    };
    if (!params.options.skipDstRateLimitCheck) {
      const { fromChain, toChain } = request;
      const dstNtt = await toChain.getProtocol("Ntt", {
        ntt: params.normalizedParams.destinationContracts,
      });
      const duration = await dstNtt.getRateLimitDuration();
      if (duration > 0n) {
        const capacity = await dstNtt.getCurrentInboundCapacity(
          fromChain.chain
        );
        if (
          NttRoute.isCapacityThresholdExceeded(
            amount.units(dstAmount),
            capacity
          )
        ) {
          result.warnings = [
            {
              type: "DestinationCapacityWarning",
              delayDurationSec: Number(duration),
            },
          ];
        }
      }
    }
    return result;
  }

  async initiate(
    request: routes.RouteTransferRequest<N>,
    signer: Signer,
    quote: Q,
    to: ChainAddress
  ): Promise<R> {
    const { fromChain } = request;
    const sender = Wormhole.parseAddress(signer.chain(), signer.address());

    // A Canton amount is in units of its manager's decimals; check them again before sending.
    await NttRoute.checkCantonLegs(request, quote.params.normalizedParams);
    // A Canton recipient is a party ("<hint>::<namespace>"); the VAA will hold only its hash.
    const recipient = NttRoute.isCanton(to.chain)
      ? canonicalAddress(to)
      : undefined;
    const params: Vp = {
      ...quote.params,
      normalizedParams: {
        ...quote.params.normalizedParams,
        ...(recipient !== undefined && recipient.includes("::")
          ? { recipient }
          : {}),
        // A Canton sender is a party; track reads the transfer's update as it.
        ...(NttRoute.isCanton(fromChain.chain)
          ? { sender: signer.address() }
          : {}),
      },
    };

    const ntt = await fromChain.getProtocol("Ntt", {
      ntt: params.normalizedParams.sourceContracts,
    });
    // The Canton transfer compares the scale of this amount with the manager it submits against,
    // and refuses a peer whose manager is not the destination the route selected.
    const transferOptions = NttRoute.isCanton(fromChain.chain)
      ? {
          ...params.normalizedParams.options,
          tokenDecimals: params.normalizedParams.amount.decimals,
          recipientManager: toUniversal(
            to.chain,
            params.normalizedParams.destinationContracts.manager
          ),
        }
      : params.normalizedParams.options;
    const initXfer = ntt.transfer(
      sender,
      amount.units(params.normalizedParams.amount),
      to,
      transferOptions
    );
    const txids = await signSendWait(fromChain, initXfer, signer);

    return {
      from: fromChain.chain,
      to: to.chain,
      state: TransferState.SourceInitiated,
      originTxs: txids,
      params,
    };
  }

  async complete(signer: Signer, receipt: R): Promise<R> {
    const isCantonDestination = NttRoute.isCanton(receipt.to);
    if (!isAttested(receipt) && !isRedeemed(receipt))
      throw new Error(
        "The source must be finalized in order to complete the transfer"
      );
    // Into Canton, a redeemed receipt without the committed redeem has only the flow service's word
    // (getIsApproved): submit, and the ledger answers.
    if (
      isRedeemed(receipt) &&
      (!isCantonDestination || recordsCommittedRedeem(receipt))
    )
      return receipt;
    const vaa = receipt.attestation.attestation;

    const toChain = this.wh.getChain(receipt.to);
    const ntt = await toChain.getProtocol("Ntt", {
      ntt: receipt.params.normalizedParams.destinationContracts,
    });
    const sender = Wormhole.parseAddress(signer.chain(), signer.address());
    // A Canton redeem needs the recipient party when the signer is not the recipient; the VAA
    // holds only its hash. Other platforms read the recipient from the VAA.
    const { recipient } = receipt.params.normalizedParams;
    if (
      isCantonDestination &&
      recipient === undefined &&
      !NttRoute.cantonPartyAddress(signer.address()).equals(
        vaa.payload["nttManagerPayload"].payload.recipientAddress
      )
    )
      throw new Error(
        "the receipt has no Canton recipient party; set it with NttRoute.withCantonRecipient"
      );
    const completeXfer = ntt.redeem(
      [vaa],
      sender,
      isCantonDestination && recipient !== undefined ? { recipient } : undefined
    );

    let txids: TransactionId[];
    try {
      txids = await signSendWait(toChain, completeXfer, signer);
    } catch (rejection) {
      if (
        isCantonDestination &&
        cantonRejectionProvesRedeemed(ntt, rejection, vaa)
      )
        return {
          ...receipt,
          state: TransferState.DestinationFinalized,
          finalizedBy: "ledgerRejection",
        } satisfies CompletedTransferReceipt<NttRoute.ManualAttestationReceipt> & {
          finalizedBy: NttRoute.DestinationFinalizationEvidence;
        } as R;
      throw rejection;
    }
    return {
      ...receipt,
      state: TransferState.DestinationInitiated,
      destinationTxs: txids,
    };
  }

  async resume(tx: TransactionId): Promise<R> {
    const vaa = await transferVaa(this.wh, tx.chain, tx.txid);
    if (!vaa) throw new Error("No VAA found for transaction: " + tx.txid);

    const msgId: WormholeMessageId = {
      chain: vaa.emitterChain,
      emitter: vaa.emitterAddress,
      sequence: vaa.sequence,
    };

    const { recipientChain, trimmedAmount } =
      vaa.payload["nttManagerPayload"].payload;

    const token = canonicalAddress({
      chain: vaa.emitterChain,
      address: vaa.payload["nttManagerPayload"].payload.sourceToken,
    });
    const manager = canonicalAddress({
      chain: vaa.emitterChain,
      address: vaa.payload["sourceNttManager"],
    });
    const whTransceiver =
      chainToPlatform(vaa.emitterChain) === "Solana"
        ? manager
        : canonicalAddress({
            chain: vaa.emitterChain,
            address: vaa.emitterAddress,
          });

    const dstInfo = NttRoute.resolveDestinationNttContracts(
      this.staticConfig,
      {
        chain: vaa.emitterChain,
        address: vaa.payload["sourceNttManager"],
      },
      recipientChain
    );

    const amt = amount.fromBaseUnits(
      trimmedAmount.amount,
      trimmedAmount.decimals
    );

    return {
      from: vaa.emitterChain,
      to: recipientChain,
      state: TransferState.Attested,
      originTxs: [tx],
      attestation: {
        id: msgId,
        attestation: vaa,
      },
      params: {
        amount: amount.display(amt),
        options: { automatic: false },
        normalizedParams: {
          amount: amt,
          options: { queue: false },
          sourceContracts: {
            token,
            manager,
            transceiver: {
              wormhole: whTransceiver,
            },
          },
          // The whole config entry: a Canton destination needs its `canton` settings and
          // tokenDecimals to build the Ntt client that tracks and redeems the transfer.
          destinationContracts: dstInfo,
        },
      },
    };
  }

  async finalize(signer: Signer, receipt: R): Promise<R> {
    if (!isDestinationQueued(receipt)) {
      throw new Error(
        "The transfer must be destination queued in order to finalize"
      );
    }

    const {
      attestation: { attestation: vaa },
    } = receipt;

    const toChain = this.wh.getChain(receipt.to);
    const ntt = await toChain.getProtocol("Ntt", {
      ntt: receipt.params.normalizedParams.destinationContracts,
    });
    const sender = Wormhole.chainAddress(signer.chain(), signer.address());
    const completeTransfer = ntt.completeInboundQueuedTransfer(
      receipt.from,
      vaa.payload["nttManagerPayload"],
      sender.address
    );
    const finalizeTxids = await signSendWait(toChain, completeTransfer, signer);
    return {
      ...receipt,
      state: TransferState.DestinationFinalized,
      destinationTxs: [...(receipt.destinationTxs ?? []), ...finalizeTxids],
    };
  }

  public override async *track(receipt: R, timeout?: number) {
    if (isSourceInitiated(receipt) || isSourceFinalized(receipt)) {
      const { txid } = receipt.originTxs[receipt.originTxs.length - 1]!;
      const { sourceContracts, sender } = receipt.params.normalizedParams;
      const vaa = await transferVaa(
        this.wh,
        receipt.from,
        txid,
        timeout,
        sender !== undefined
          ? { contracts: sourceContracts, sender }
          : undefined
      );
      if (!vaa) throw new Error("No VAA found for transaction: " + txid);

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
      } satisfies AttestedTransferReceipt<NttRoute.ManualAttestationReceipt> as R;

      yield receipt;
    }

    // Into Canton, getIsApproved and getIsExecuted read a GuardianGovernanceReplayNode blob that the flow service can
    // forge: the state advances only on the committed redeem that complete records.
    if (NttRoute.isCanton(receipt.to)) {
      if (isRedeemed(receipt) && recordsCommittedRedeem(receipt))
        receipt = {
          ...receipt,
          state: TransferState.DestinationFinalized,
        } satisfies CompletedTransferReceipt<NttRoute.ManualAttestationReceipt> as R;
      yield receipt;
      return;
    }

    const toChain = this.wh.getChain(receipt.to);
    const ntt = await toChain.getProtocol("Ntt", {
      ntt: receipt.params.normalizedParams.destinationContracts,
    });

    if (isAttested(receipt)) {
      const {
        attestation: { attestation: vaa },
      } = receipt;

      if (await ntt.getIsApproved(vaa)) {
        receipt = {
          ...receipt,
          state: TransferState.DestinationInitiated,
          // TODO: check for destination event transactions to get dest Txids
        } satisfies RedeemedTransferReceipt<NttRoute.ManualAttestationReceipt>;
        yield receipt;
      }
    }

    if (isRedeemed(receipt) || isDestinationQueued(receipt)) {
      const {
        attestation: { attestation: vaa },
      } = receipt;

      const queuedTransfer = await ntt.getInboundQueuedTransfer(
        vaa.emitterChain,
        vaa.payload["nttManagerPayload"]
      );
      if (queuedTransfer !== null) {
        receipt = {
          ...receipt,
          state: TransferState.DestinationQueued,
          queueReleaseTime: new Date(
            queuedTransfer.rateLimitExpiryTimestamp * 1000
          ),
        } satisfies DestinationQueuedTransferReceipt<NttRoute.ManualAttestationReceipt>;
        yield receipt;
      } else if (await ntt.getIsExecuted(vaa)) {
        receipt = {
          ...receipt,
          state: TransferState.DestinationFinalized,
        } satisfies CompletedTransferReceipt<NttRoute.ManualAttestationReceipt>;
        yield receipt;
      }
    }

    yield receipt;
  }
}
