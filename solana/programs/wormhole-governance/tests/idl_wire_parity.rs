//! Wire parity with the committed Anchor 0.29 `wormhole_governance` IDL.

use test_utils::{
    anchor_error_codes, check_all_idl_instructions,
    common::idl_wire_parity::{check_account_round_trips, idl_errors, CommittedIdl},
};
use wormhole_governance::{instruction, instructions::ReplayProtection};

const COMMITTED_IDL_JSON: &str =
    include_str!("../../../ts/idl/3_0_0/json/wormhole_governance.json");

#[test]
fn instructions_match_committed_idl_discriminators_and_argument_layouts() {
    let committed_idl = CommittedIdl::parse(COMMITTED_IDL_JSON);
    check_all_idl_instructions!(&committed_idl, "governance" => instruction::Governance);
}

#[test]
fn accounts_match_committed_idl_discriminators_and_layouts() {
    let committed_idl = CommittedIdl::parse(COMMITTED_IDL_JSON);
    check_account_round_trips::<ReplayProtection>(&committed_idl, "ReplayProtection");
}

#[test]
fn errors_match_committed_idl_names_and_codes() {
    let committed_idl = CommittedIdl::parse(COMMITTED_IDL_JSON);
    let program_errors = anchor_error_codes![
        wormhole_governance::error::GovernanceError,
        InvalidGovernanceChain,
        InvalidGovernanceEmitter,
        InvalidGovernanceProgram,
    ];
    assert_eq!(program_errors, idl_errors(&committed_idl));
}
