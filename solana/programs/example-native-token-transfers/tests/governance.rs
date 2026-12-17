#![cfg(feature = "test-sbf")]

use anchor_lang::{prelude::*, InstructionData};
use example_native_token_transfers::config::Config;
use litesvm::types::FailedTransactionMetadata;
use ntt_messages::mode::Mode;
use std::sync::atomic::AtomicU64;
use test_utils::common::submit::ProgramTestContext;
use test_utils::sdk::vaa::{Address, Vaa, GOVERNANCE_EMITTER, SOLANA_CHAIN_ID};
use test_utils::solana_types::{
    bpf_loader_upgradeable,
    instruction::{Instruction, InstructionError},
    system_error,
};
use test_utils::solana_types::{pubkey::Pubkey, signer::Signer, transaction::TransactionError};
use test_utils::{
    common::{fixtures::TestData, query::GetAccountDataAnchor, submit::Submittable},
    helpers::setup,
    sdk::{
        accounts::{good_ntt, Governance, NTTAccounts, Wormhole},
        instructions::{
            admin::{set_paused, SetPaused},
            post_vaa::post_vaa,
        },
    },
};
use wormhole_governance::{
    error::GovernanceError,
    instructions::{GovernanceMessage, ReplayProtection, OWNER},
};

fn post_governance_vaa<A: Clone + AnchorSerialize>(
    ctx: &mut ProgramTestContext,
    wormhole: &Wormhole,
    gov_message: A,
    emitter_override: Option<Address>,
    vaa: Option<Vaa<A>>,
) -> (Pubkey, Vaa<A>) {
    let vaa = vaa.unwrap_or({
        static I: AtomicU64 = AtomicU64::new(0);
        let sequence = I.fetch_add(1, std::sync::atomic::Ordering::Acquire);

        Vaa {
            version: 1,
            guardian_set_index: 0,
            signatures: vec![],
            timestamp: 123232,
            nonce: 0,
            emitter_chain: SOLANA_CHAIN_ID,
            emitter_address: emitter_override.unwrap_or(GOVERNANCE_EMITTER),
            sequence,
            consistency_level: 0,
            payload: gov_message,
        }
    });

    (post_vaa(wormhole, ctx, vaa.clone()), vaa)
}

/// Helper function to perform 2-step ownership transfer to the governance program.
/// Returns the VAA that was used to claim ownership as a result (so that even error can be unwrapped).
fn transfer_ownership_to_gov_program(
    ctx: &mut ProgramTestContext,
    test_data: &TestData,
    governance_program_override: Option<Pubkey>,
) -> (
    core::result::Result<Vaa<GovernanceMessage>, Box<FailedTransactionMetadata>>,
    Instruction,
) {
    let governance_pda = test_data.governance.governance();

    // step 1. transfer ownership to governance
    let ix = example_native_token_transfers::instruction::TransferOwnership;

    let accs = example_native_token_transfers::accounts::TransferOwnership {
        config: good_ntt.config(),
        owner: test_data.program_owner.pubkey(),
        new_owner: governance_pda,
        upgrade_lock: good_ntt.upgrade_lock(),
        program_data: good_ntt.program_data(),
        bpf_loader_upgradeable_program: bpf_loader_upgradeable::id(),
    };

    Instruction {
        program_id: good_ntt.program(),
        accounts: accs.to_account_metas(None),
        data: ix.data(),
    }
    .submit_with_signers(&[&test_data.program_owner], ctx)
    .unwrap();

    // step 2. claim ownership
    let inner_ix_data = example_native_token_transfers::instruction::ClaimOwnership {};
    let inner_ix_accs = example_native_token_transfers::accounts::ClaimOwnership {
        new_owner: OWNER,
        config: good_ntt.config(),
        upgrade_lock: good_ntt.upgrade_lock(),
        program_data: good_ntt.program_data(),
        bpf_loader_upgradeable_program: bpf_loader_upgradeable::id(),
    };

    let inner_ix: Instruction = Instruction {
        program_id: good_ntt.program(),
        accounts: inner_ix_accs.to_account_metas(None),
        data: inner_ix_data.data(),
    };

    let config_account: Config = ctx.get_account_data_anchor(good_ntt.config());
    assert!(!config_account.paused); // make sure not paused before

    let vaa = wrap_governance(
        ctx,
        &test_data.governance,
        &good_ntt.wormhole(),
        inner_ix.clone(),
        None,
        governance_program_override,
        None,
    );

    (vaa, inner_ix)
}

#[test]
fn test_governance() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    transfer_ownership_to_gov_program(&mut ctx, &test_data, None)
        .0
        .unwrap();

    // step 3. set paused
    wrap_governance(
        &mut ctx,
        &test_data.governance,
        &good_ntt.wormhole(),
        set_paused(&good_ntt, SetPaused { owner: OWNER }, true),
        None,
        None,
        None,
    )
    .unwrap();

    let config_account: Config = ctx.get_account_data_anchor(good_ntt.config());
    assert!(config_account.paused);
}

#[test]
fn test_governance_one_step_transfer() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let governance_pda = test_data.governance.governance();

    // step 1. transfer ownership to governance (1 step)
    let ix = example_native_token_transfers::instruction::TransferOwnershipOneStepUnchecked;

    let accs = example_native_token_transfers::accounts::TransferOwnership {
        config: good_ntt.config(),
        owner: test_data.program_owner.pubkey(),
        new_owner: governance_pda,
        upgrade_lock: good_ntt.upgrade_lock(),
        program_data: good_ntt.program_data(),
        bpf_loader_upgradeable_program: bpf_loader_upgradeable::id(),
    };

    Instruction {
        program_id: good_ntt.program(),
        accounts: accs.to_account_metas(None),
        data: ix.data(),
    }
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap();

    let config_account: Config = ctx.get_account_data_anchor(good_ntt.config());
    assert!(!config_account.paused); // make sure not paused before

    // step 2. set paused
    wrap_governance(
        &mut ctx,
        &test_data.governance,
        &good_ntt.wormhole(),
        set_paused(&good_ntt, SetPaused { owner: OWNER }, true),
        None,
        None,
        None,
    )
    .unwrap();

    let config_account: Config = ctx.get_account_data_anchor(good_ntt.config());
    assert!(config_account.paused);
}

#[test]
fn test_governance_bad_emitter() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let err = wrap_governance(
        &mut ctx,
        &test_data.governance,
        &good_ntt.wormhole(),
        set_paused(&good_ntt, SetPaused { owner: OWNER }, true),
        Some(Address::default()),
        None,
        None,
    )
    .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(GovernanceError::InvalidGovernanceEmitter.into())
        )
    );
}

#[test]
fn test_governance_bad_governance_contract() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let err = transfer_ownership_to_gov_program(&mut ctx, &test_data, Some(Pubkey::new_unique()))
        .0
        .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(GovernanceError::InvalidGovernanceProgram.into())
        )
    );
}

#[test]
fn test_governance_replay() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let (vaa, inner_ix) = transfer_ownership_to_gov_program(&mut ctx, &test_data, None);

    // step 3. replay
    let err = wrap_governance(
        &mut ctx,
        &test_data.governance,
        &good_ntt.wormhole(),
        inner_ix,
        None,
        None,
        Some(vaa.unwrap()),
    )
    .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(system_error::ACCOUNT_ALREADY_IN_USE)
        )
    );
}

// TODO: move (some of) this into the governance library
fn wrap_governance(
    ctx: &mut ProgramTestContext,
    gov_program: &Governance,
    wormhole: &Wormhole,
    ix: Instruction,
    emitter_override: Option<Address>,
    governance_program_override: Option<Pubkey>,
    vaa: Option<Vaa<GovernanceMessage>>,
) -> core::result::Result<Vaa<GovernanceMessage>, Box<FailedTransactionMetadata>> {
    let program = ix.program_id;
    let data = wormhole_governance::instruction::Governance {};

    let mut gov_message: GovernanceMessage = ix.clone().into();

    if let Some(gov_program) = governance_program_override {
        gov_message.governance_program_id = gov_program;
    }

    let (vaa_key, vaa) = post_governance_vaa(ctx, wormhole, gov_message, emitter_override, vaa);

    let (replay, _) = Pubkey::find_program_address(
        &[
            ReplayProtection::SEED_PREFIX,
            &vaa.emitter_chain.to_be_bytes(),
            vaa.emitter_address.0.as_ref(),
            &vaa.sequence.to_be_bytes(),
        ],
        &gov_program.program,
    );

    let gov_accounts = wormhole_governance::accounts::Governance {
        payer: ctx.payer.pubkey(),
        governance: gov_program.governance(),
        vaa: vaa_key,
        program,
        replay,
        system_program: System::id(),
    };

    let mut accounts = gov_accounts.to_account_metas(None);

    let remaining_accounts = ix.accounts.iter().map(|acc| AccountMeta {
        is_signer: false,
        ..acc.clone()
    });

    accounts.extend(remaining_accounts);

    let gov_ix = Instruction {
        program_id: gov_program.program,
        accounts,
        data: data.data(),
    };

    gov_ix.submit(ctx)?;
    Ok(vaa)
}
