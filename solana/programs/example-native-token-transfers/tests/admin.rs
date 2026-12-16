#![cfg(feature = "test-sbf")]

use anchor_lang::{system_program::System, Id};
use example_native_token_transfers::error::NTTError;
use ntt_messages::mode::Mode;
use test_utils::solana_types::{
    instruction::InstructionError, signer::Signer, transaction::TransactionError,
};
use test_utils::{
    common::submit::Submittable,
    helpers::{assert_threshold, assert_transceiver_id, setup},
    sdk::{
        accounts::good_ntt,
        instructions::admin::{
            deregister_transceiver, register_transceiver, set_threshold, DeregisterTransceiver,
            RegisterTransceiver, SetThreshold,
        },
        transceivers::accounts::{good_ntt_transceiver, NTTTransceiverAccounts},
    },
};

#[test]
fn test_invalid_transceiver() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    // try registering system program
    let err = register_transceiver(
        &good_ntt,
        RegisterTransceiver {
            payer: ctx.payer.pubkey(),
            owner: test_data.program_owner.pubkey(),
            transceiver: System::id(),
        },
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap_err();
    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::InvalidTransceiverProgram.into())
        )
    );
}

#[test]
fn test_reregister_all_transceivers() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    // Transceivers are expected to be executable which requires them to be added on setup
    // Thus, we pass all available executable program IDs as dummy_transceivers
    let dummy_transceivers = [
        wormhole_core_bridge_interface::Wormhole::id(),
        wormhole_governance::ID,
    ];
    let num_dummy_transceivers: u8 = dummy_transceivers.len().try_into().unwrap();

    // register dummy transceivers
    for (idx, transceiver) in dummy_transceivers.iter().enumerate() {
        register_transceiver(
            &good_ntt,
            RegisterTransceiver {
                payer: ctx.payer.pubkey(),
                owner: test_data.program_owner.pubkey(),
                transceiver: *transceiver,
            },
        )
        .submit_with_signers(&[&test_data.program_owner], &mut ctx)
        .unwrap();
        assert_transceiver_id(
            &good_ntt,
            &mut ctx,
            transceiver,
            u8::try_from(idx).unwrap() + 1,
        );
    }

    // set threshold = 1 (for baked-in transceiver) + num_dummy_transceivers
    set_threshold(
        &good_ntt,
        SetThreshold {
            owner: test_data.program_owner.pubkey(),
        },
        1 + num_dummy_transceivers,
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap();

    // deregister dummy transceivers
    for (idx, transceiver) in dummy_transceivers.iter().enumerate() {
        deregister_transceiver(
            &good_ntt,
            DeregisterTransceiver {
                owner: test_data.program_owner.pubkey(),
                transceiver: *transceiver,
            },
        )
        .submit_with_signers(&[&test_data.program_owner], &mut ctx)
        .unwrap();
        // assert threshold decreases
        assert_threshold(
            &good_ntt,
            &mut ctx,
            num_dummy_transceivers - u8::try_from(idx).unwrap(),
        );
    }

    // reregister dummy transceivers
    for (idx, transceiver) in dummy_transceivers.iter().enumerate() {
        register_transceiver(
            &good_ntt,
            RegisterTransceiver {
                payer: ctx.payer.pubkey(),
                owner: test_data.program_owner.pubkey(),
                transceiver: *transceiver,
            },
        )
        .submit_with_signers(&[&test_data.program_owner], &mut ctx)
        .unwrap();
        // assert transceiver_id and threshold are retained
        assert_transceiver_id(
            &good_ntt,
            &mut ctx,
            transceiver,
            u8::try_from(idx).unwrap() + 1,
        );
        assert_threshold(&good_ntt, &mut ctx, 1);
    }

    // reregister baked-in transceiver
    register_transceiver(
        &good_ntt,
        RegisterTransceiver {
            payer: ctx.payer.pubkey(),
            owner: test_data.program_owner.pubkey(),
            transceiver: good_ntt_transceiver.program(),
        },
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap();
    // assert transceiver_id and threshold are retained
    assert_transceiver_id(&good_ntt, &mut ctx, &good_ntt_transceiver.program(), 0);
    assert_threshold(&good_ntt, &mut ctx, 1);
}

#[test]
fn test_deregister_last_enabled_transceiver() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    // attempt to deregister only enabled transceiver (baked-in transceiver)
    let err = deregister_transceiver(
        &good_ntt,
        DeregisterTransceiver {
            owner: test_data.program_owner.pubkey(),
            transceiver: good_ntt_transceiver.program(),
        },
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap_err();
    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::ZeroThreshold.into())
        )
    );

    // register arbitrary executable program as dummy transceiver
    let dummy_transceiver = wormhole_core_bridge_interface::Wormhole::id();
    register_transceiver(
        &good_ntt,
        RegisterTransceiver {
            payer: ctx.payer.pubkey(),
            owner: test_data.program_owner.pubkey(),
            transceiver: dummy_transceiver,
        },
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap();

    // deregister baked-in transceiver
    deregister_transceiver(
        &good_ntt,
        DeregisterTransceiver {
            owner: test_data.program_owner.pubkey(),
            transceiver: good_ntt_transceiver.program(),
        },
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap();

    // attempt to deregister last enabled transceiver (dummy transceiver)
    let err = deregister_transceiver(
        &good_ntt,
        DeregisterTransceiver {
            owner: test_data.program_owner.pubkey(),
            transceiver: dummy_transceiver,
        },
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap_err();
    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::ZeroThreshold.into())
        )
    );
}

#[test]
fn test_zero_threshold() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let err = set_threshold(
        &good_ntt,
        SetThreshold {
            owner: test_data.program_owner.pubkey(),
        },
        0,
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap_err();
    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::ZeroThreshold.into())
        )
    );
}

#[test]
fn test_threshold_too_high() {
    let (mut ctx, test_data) = setup(Mode::Burning);

    let err = set_threshold(
        &good_ntt,
        SetThreshold {
            owner: test_data.program_owner.pubkey(),
        },
        2,
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap_err();
    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::ThresholdTooHigh.into())
        )
    );
}
