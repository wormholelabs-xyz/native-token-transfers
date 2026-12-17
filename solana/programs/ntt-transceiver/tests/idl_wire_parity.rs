//! Wire parity with the committed Anchor 0.29 `ntt_transceiver` IDL.

use ntt_transceiver::instruction;
use test_utils::{
    check_all_idl_instructions,
    common::idl_wire_parity::{check_account_round_trips, idl_errors, CommittedIdl},
};

const COMMITTED_IDL_JSON: &str = include_str!("../../../ts/idl/3_0_0/json/ntt_transceiver.json");

#[test]
fn instructions_match_committed_idl_discriminators_and_argument_layouts() {
    let committed_idl = CommittedIdl::parse(COMMITTED_IDL_JSON);
    check_all_idl_instructions!(
        &committed_idl,
        "transceiverType" => instruction::TransceiverType,
        "setWormholePeer" => instruction::SetWormholePeer,
        "receiveWormholeMessageInstructionData" => instruction::ReceiveWormholeMessageInstructionData,
        "postUnverifiedWormholeMessageAccount" => instruction::PostUnverifiedWormholeMessageAccount,
        "closeUnverifiedWormholeMessageAccount" => instruction::CloseUnverifiedWormholeMessageAccount,
        "receiveWormholeMessageAccount" => instruction::ReceiveWormholeMessageAccount,
        "releaseWormholeOutbound" => instruction::ReleaseWormholeOutbound,
        "broadcastWormholeId" => instruction::BroadcastWormholeId,
        "broadcastWormholePeer" => instruction::BroadcastWormholePeer,
    );
}

#[test]
fn accounts_match_committed_idl_discriminators_and_layouts() {
    use example_native_token_transfers::{
        config::Config, queue::outbox::OutboxItem, registered_transceiver::RegisteredTransceiver,
        transceivers::accounts::peer::TransceiverPeer,
    };

    let committed_idl = CommittedIdl::parse(COMMITTED_IDL_JSON);
    check_account_round_trips::<Config>(&committed_idl, "Config");
    check_account_round_trips::<OutboxItem>(&committed_idl, "OutboxItem");
    check_account_round_trips::<RegisteredTransceiver>(&committed_idl, "RegisteredTransceiver");
    check_account_round_trips::<TransceiverPeer>(&committed_idl, "TransceiverPeer");
    check_account_round_trips::<ntt_transceiver::vaa_body::VaaBody>(&committed_idl, "VaaBody");
}

#[test]
fn committed_idl_declares_no_errors() {
    assert_eq!(idl_errors(&CommittedIdl::parse(COMMITTED_IDL_JSON)), vec![]);
}
