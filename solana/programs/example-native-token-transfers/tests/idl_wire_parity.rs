//! Wire parity with the committed Anchor 0.29 IDL: instruction and account discriminators,
//! Borsh layouts of arguments and accounts, and error codes.

use anchor_lang::{prelude::borsh, AccountDeserialize};
use example_native_token_transfers::instruction;
use test_utils::{
    anchor_error_codes, check_all_idl_instructions,
    common::idl_wire_parity::{
        check_account_round_trips, idl_errors, CommittedIdl, IdlSampleEncoder, SAMPLE_SEEDS,
    },
};

const COMMITTED_IDL_JSON: &str =
    include_str!("../../../ts/idl/3_0_0/json/example_native_token_transfers.json");

#[test]
fn instructions_match_committed_idl_discriminators_and_argument_layouts() {
    let committed_idl = CommittedIdl::parse(COMMITTED_IDL_JSON);
    check_all_idl_instructions!(
        &committed_idl,
        "initialize" => instruction::Initialize,
        "initializeLut" => instruction::InitializeLut,
        "version" => instruction::Version,
        "transferBurn" => instruction::TransferBurn,
        "transferLock" => instruction::TransferLock,
        "redeem" => instruction::Redeem,
        "releaseInboundMint" => instruction::ReleaseInboundMint,
        "releaseInboundUnlock" => instruction::ReleaseInboundUnlock,
        "transferOwnership" => instruction::TransferOwnership,
        "transferOwnershipOneStepUnchecked" => instruction::TransferOwnershipOneStepUnchecked,
        "claimOwnership" => instruction::ClaimOwnership,
        "acceptTokenAuthority" => instruction::AcceptTokenAuthority,
        "acceptTokenAuthorityFromMultisig" => instruction::AcceptTokenAuthorityFromMultisig,
        "setTokenAuthorityOneStepUnchecked" => instruction::SetTokenAuthorityOneStepUnchecked,
        "setTokenAuthority" => instruction::SetTokenAuthority,
        "revertTokenAuthority" => instruction::RevertTokenAuthority,
        "claimTokenAuthority" => instruction::ClaimTokenAuthority,
        "claimTokenAuthorityToMultisig" => instruction::ClaimTokenAuthorityToMultisig,
        "setPaused" => instruction::SetPaused,
        "setPeer" => instruction::SetPeer,
        "registerTransceiver" => instruction::RegisterTransceiver,
        "deregisterTransceiver" => instruction::DeregisterTransceiver,
        "setOutboundLimit" => instruction::SetOutboundLimit,
        "setInboundLimit" => instruction::SetInboundLimit,
        "markOutboxItemAsReleased" => instruction::MarkOutboxItemAsReleased,
        "setThreshold" => instruction::SetThreshold,
        "setWormholePeer" => instruction::SetWormholePeer,
        "receiveWormholeMessage" => instruction::ReceiveWormholeMessage,
        "releaseWormholeOutbound" => instruction::ReleaseWormholeOutbound,
        "broadcastWormholeId" => instruction::BroadcastWormholeId,
        "broadcastWormholePeer" => instruction::BroadcastWormholePeer,
    );
}

#[test]
fn accounts_match_committed_idl_discriminators_and_layouts() {
    use example_native_token_transfers::{
        config::Config,
        instructions::LUT,
        peer::NttManagerPeer,
        pending_token_authority::PendingTokenAuthority,
        queue::{
            inbox::{InboxItem, InboxRateLimit},
            outbox::{OutboxItem, OutboxRateLimit},
        },
        registered_transceiver::RegisteredTransceiver,
        transceivers::accounts::peer::TransceiverPeer,
    };

    let committed_idl = CommittedIdl::parse(COMMITTED_IDL_JSON);
    check_account_round_trips::<Config>(&committed_idl, "Config");
    check_account_round_trips::<LUT>(&committed_idl, "LUT");
    check_account_round_trips::<NttManagerPeer>(&committed_idl, "NttManagerPeer");
    check_account_round_trips::<PendingTokenAuthority>(&committed_idl, "PendingTokenAuthority");
    check_account_round_trips::<InboxItem>(&committed_idl, "InboxItem");
    check_account_round_trips::<InboxRateLimit>(&committed_idl, "InboxRateLimit");
    check_account_round_trips::<OutboxItem>(&committed_idl, "OutboxItem");
    check_account_round_trips::<OutboxRateLimit>(&committed_idl, "OutboxRateLimit");
    check_account_round_trips::<RegisteredTransceiver>(&committed_idl, "RegisteredTransceiver");
    check_account_round_trips::<TransceiverPeer>(&committed_idl, "TransceiverPeer");

    let mut bridge_data_encoder = IdlSampleEncoder {
        committed_idl: &committed_idl,
        sample_counter: SAMPLE_SEEDS[0],
    };
    let mut idl_bridge_data = Vec::new();
    bridge_data_encoder.encode_type_definition(
        &committed_idl.type_definitions["BridgeData"],
        &mut idl_bridge_data,
    );
    let bridge_data = wormhole_core_bridge_interface::BridgeData::try_deserialize(
        &mut idl_bridge_data.as_slice(),
    )
    .unwrap();
    assert_eq!(borsh::to_vec(&bridge_data).unwrap(), idl_bridge_data);
}

#[test]
fn errors_match_committed_idl_names_and_codes() {
    let committed_idl = CommittedIdl::parse(COMMITTED_IDL_JSON);
    let program_errors = anchor_error_codes![
        example_native_token_transfers::error::NTTError,
        CantReleaseYet,
        InvalidPendingOwner,
        InvalidChainId,
        InvalidRecipientAddress,
        InvalidTransceiverPeer,
        InvalidNttManagerPeer,
        InvalidRecipientNttManager,
        TransferAlreadyRedeemed,
        TransferCannotBeRedeemed,
        TransferNotApproved,
        MessageAlreadySent,
        InvalidMode,
        InvalidMintAuthority,
        TransferExceedsRateLimit,
        Paused,
        DisabledTransceiver,
        InvalidDeployer,
        BadAmountAfterTransfer,
        BadAmountAfterBurn,
        ZeroThreshold,
        OverflowExponent,
        OverflowScaledAmount,
        BitmapIndexOutOfBounds,
        NoRegisteredTransceivers,
        NotPaused,
        InvalidPendingTokenAuthority,
        IncorrectRentPayer,
        InvalidMultisig,
        ThresholdTooHigh,
        InvalidTransceiverProgram,
    ];
    assert_eq!(program_errors, idl_errors(&committed_idl));
}
