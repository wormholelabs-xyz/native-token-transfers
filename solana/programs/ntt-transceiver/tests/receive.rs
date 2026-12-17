#![cfg(feature = "test-sbf")]

use anchor_lang::prelude::*;
use anchor_spl::associated_token::get_associated_token_address_with_program_id;
use anchor_spl::token::{Token, TokenAccount};
use example_native_token_transfers::{
    error::NTTError,
    instructions::{RedeemArgs, ReleaseInboundArgs},
};
use ntt_messages::mode::Mode;
use ntt_transceiver::vaa_body::VaaBodyData;
use test_utils::sdk::vaa::{vaa_body_hash, Address};
use test_utils::solana_types::instruction::InstructionError;
use test_utils::solana_types::{
    pubkey::Pubkey, signature::Keypair, signer::Signer, transaction::TransactionError,
};
use test_utils::{
    common::{
        fixtures::{ANOTHER_CHAIN, OTHER_CHAIN, OTHER_TRANSCEIVER},
        query::GetAccountDataAnchor,
        submit::Submittable,
    },
    helpers::{
        init_receive_message_accs, init_redeem_accs, make_transfer_message, post_vaa_helper, setup,
    },
    sdk::{
        accounts::{good_ntt, NTTAccounts},
        instructions::{
            post_vaa::close_signatures,
            redeem::redeem,
            release_inbound::{release_inbound_unlock, ReleaseInbound},
        },
        transceivers::{
            accounts::good_ntt_transceiver,
            instructions::{
                receive_message::{receive_message_account, receive_message_instruction_data},
                unverified_message_account::{
                    post_unverified_message_account, UnverifiedMessageAccount,
                },
            },
        },
    },
};

#[test]
fn test_receive_instruction_data() {
    let recipient = Keypair::new();
    let (mut ctx, test_data) = setup(Mode::Locking);

    // transfer tokens to custody account
    anchor_spl::token::spl_token::instruction::transfer_checked(
        &Token::id(),
        &test_data.user_token_account,
        &test_data.mint,
        &good_ntt.custody(&test_data.mint),
        &test_data.user.pubkey(),
        &[],
        1000,
        9,
    )
    .unwrap()
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();

    anchor_spl::associated_token::spl_associated_token_account::instruction::create_associated_token_account(
        &ctx.payer.pubkey(),
        &recipient.pubkey(),
        &test_data.mint,
        &Token::id(),
    )
    .submit(&mut ctx)
    .unwrap();

    let recipient_token_account = get_associated_token_address_with_program_id(
        &recipient.pubkey(),
        &test_data.mint,
        &Token::id(),
    );

    let msg = make_transfer_message(&good_ntt, [0u8; 32], 1000, &recipient.pubkey());

    let (guardian_signatures, guardian_set_index, span) = post_vaa_helper(
        &good_ntt_transceiver,
        OTHER_CHAIN,
        Address(OTHER_TRANSCEIVER),
        msg.clone(),
        &mut ctx,
    );

    receive_message_instruction_data(
        &good_ntt,
        &good_ntt_transceiver,
        init_receive_message_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            OTHER_CHAIN,
            [0u8; 32],
            guardian_set_index,
            guardian_signatures,
        ),
        VaaBodyData { span },
    )
    .submit(&mut ctx)
    .unwrap();

    close_signatures(&good_ntt_transceiver, &mut ctx, &guardian_signatures);

    redeem(
        &good_ntt,
        init_redeem_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            &test_data,
            OTHER_CHAIN,
            msg.ntt_manager_payload.clone(),
        ),
        RedeemArgs {},
    )
    .submit(&mut ctx)
    .unwrap();

    let token_account: TokenAccount = ctx.get_account_data_anchor(recipient_token_account);

    assert_eq!(token_account.amount, 0);

    release_inbound_unlock(
        &good_ntt,
        ReleaseInbound {
            payer: ctx.payer.pubkey(),
            inbox_item: good_ntt.inbox_item(OTHER_CHAIN, msg.ntt_manager_payload.clone()),
            mint: test_data.mint,
            recipient: recipient_token_account,
        },
        ReleaseInboundArgs {
            revert_when_not_ready: false,
        },
    )
    .submit(&mut ctx)
    .unwrap();

    let token_account: TokenAccount = ctx.get_account_data_anchor(recipient_token_account);
    assert_eq!(token_account.amount, 1000);

    // let's make sure we can't redeem again.
    let err = release_inbound_unlock(
        &good_ntt,
        ReleaseInbound {
            payer: ctx.payer.pubkey(),
            inbox_item: good_ntt.inbox_item(OTHER_CHAIN, msg.ntt_manager_payload.clone()),
            mint: test_data.mint,
            recipient: recipient_token_account,
        },
        ReleaseInboundArgs {
            revert_when_not_ready: false,
        },
    )
    .submit(&mut ctx)
    .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::TransferAlreadyRedeemed.into())
        )
    );
}

#[test]
fn test_receive_message_account() {
    let recipient = Keypair::new();
    let (mut ctx, test_data) = setup(Mode::Locking);

    // transfer tokens to custody account
    anchor_spl::token::spl_token::instruction::transfer_checked(
        &Token::id(),
        &test_data.user_token_account,
        &test_data.mint,
        &good_ntt.custody(&test_data.mint),
        &test_data.user.pubkey(),
        &[],
        1000,
        9,
    )
    .unwrap()
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();

    anchor_spl::associated_token::spl_associated_token_account::instruction::create_associated_token_account(
        &ctx.payer.pubkey(),
        &recipient.pubkey(),
        &test_data.mint,
        &Token::id(),
    )
    .submit(&mut ctx)
    .unwrap();

    let recipient_token_account = get_associated_token_address_with_program_id(
        &recipient.pubkey(),
        &test_data.mint,
        &Token::id(),
    );

    let msg = make_transfer_message(&good_ntt, [0u8; 32], 1000, &recipient.pubkey());

    let (guardian_signatures, guardian_set_index, vaa_body) = post_vaa_helper(
        &good_ntt_transceiver,
        OTHER_CHAIN,
        Address(OTHER_TRANSCEIVER),
        msg.clone(),
        &mut ctx,
    );

    // arbitrary seed to identify this message
    let seed = u64::from_be_bytes(vaa_body_hash(&vaa_body)[24..].try_into().unwrap());

    post_unverified_message_account(
        &good_ntt_transceiver,
        UnverifiedMessageAccount {
            payer: ctx.payer.pubkey(),
        },
        seed,
        vaa_body,
    )
    .submit(&mut ctx)
    .unwrap();

    receive_message_account(
        &good_ntt,
        &good_ntt_transceiver,
        init_receive_message_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            OTHER_CHAIN,
            [0u8; 32],
            guardian_set_index,
            guardian_signatures,
        ),
        seed,
    )
    .submit(&mut ctx)
    .unwrap();

    close_signatures(&good_ntt_transceiver, &mut ctx, &guardian_signatures);

    redeem(
        &good_ntt,
        init_redeem_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            &test_data,
            OTHER_CHAIN,
            msg.ntt_manager_payload.clone(),
        ),
        RedeemArgs {},
    )
    .submit(&mut ctx)
    .unwrap();

    let token_account: TokenAccount = ctx.get_account_data_anchor(recipient_token_account);

    assert_eq!(token_account.amount, 0);

    release_inbound_unlock(
        &good_ntt,
        ReleaseInbound {
            payer: ctx.payer.pubkey(),
            inbox_item: good_ntt.inbox_item(OTHER_CHAIN, msg.ntt_manager_payload.clone()),
            mint: test_data.mint,
            recipient: recipient_token_account,
        },
        ReleaseInboundArgs {
            revert_when_not_ready: false,
        },
    )
    .submit(&mut ctx)
    .unwrap();

    let token_account: TokenAccount = ctx.get_account_data_anchor(recipient_token_account);
    assert_eq!(token_account.amount, 1000);

    // let's make sure we can't redeem again.
    let err = release_inbound_unlock(
        &good_ntt,
        ReleaseInbound {
            payer: ctx.payer.pubkey(),
            inbox_item: good_ntt.inbox_item(OTHER_CHAIN, msg.ntt_manager_payload.clone()),
            mint: test_data.mint,
            recipient: recipient_token_account,
        },
        ReleaseInboundArgs {
            revert_when_not_ready: false,
        },
    )
    .submit(&mut ctx)
    .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::TransferAlreadyRedeemed.into())
        )
    );
}

#[test]
fn test_double_receive() {
    let recipient = Keypair::new();
    let (mut ctx, _test_data) = setup(Mode::Locking);

    let msg = make_transfer_message(&good_ntt, [0u8; 32], 1000, &recipient.pubkey());

    let (guardian_signatures0, guardian_set_index0, span0) = post_vaa_helper(
        &good_ntt_transceiver,
        OTHER_CHAIN,
        Address(OTHER_TRANSCEIVER),
        msg.clone(),
        &mut ctx,
    );
    let (guardian_signatures1, guardian_set_index1, span1) = post_vaa_helper(
        &good_ntt_transceiver,
        OTHER_CHAIN,
        Address(OTHER_TRANSCEIVER),
        msg,
        &mut ctx,
    );

    receive_message_instruction_data(
        &good_ntt,
        &good_ntt_transceiver,
        init_receive_message_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            OTHER_CHAIN,
            [0u8; 32],
            guardian_set_index0,
            guardian_signatures0,
        ),
        VaaBodyData { span: span0 },
    )
    .submit(&mut ctx)
    .unwrap();

    let err = receive_message_instruction_data(
        &good_ntt,
        &good_ntt_transceiver,
        init_receive_message_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            OTHER_CHAIN,
            [0u8; 32],
            guardian_set_index1,
            guardian_signatures1,
        ),
        VaaBodyData { span: span1 },
    )
    .submit(&mut ctx)
    .unwrap_err();

    close_signatures(&good_ntt_transceiver, &mut ctx, &guardian_signatures0);
    close_signatures(&good_ntt_transceiver, &mut ctx, &guardian_signatures1);

    assert_eq!(
        err.err,
        // AccountAlreadyInUse
        TransactionError::InstructionError(0, InstructionError::Custom(0))
    );
}

#[test]
fn test_wrong_recipient_ntt_manager() {
    let recipient = Keypair::new();
    let (mut ctx, test_data) = setup(Mode::Locking);

    let mut msg = make_transfer_message(&good_ntt, [0u8; 32], 1000, &recipient.pubkey());

    msg.recipient_ntt_manager = Pubkey::new_unique().to_bytes();

    let (guardian_signatures, guardian_set_index, span) = post_vaa_helper(
        &good_ntt_transceiver,
        OTHER_CHAIN,
        Address(OTHER_TRANSCEIVER),
        msg.clone(),
        &mut ctx,
    );

    receive_message_instruction_data(
        &good_ntt,
        &good_ntt_transceiver,
        init_receive_message_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            OTHER_CHAIN,
            [0u8; 32],
            guardian_set_index,
            guardian_signatures,
        ),
        VaaBodyData { span },
    )
    .submit(&mut ctx)
    .unwrap();

    close_signatures(&good_ntt_transceiver, &mut ctx, &guardian_signatures);

    let err = redeem(
        &good_ntt,
        init_redeem_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            &test_data,
            OTHER_CHAIN,
            msg.ntt_manager_payload.clone(),
        ),
        RedeemArgs {},
    )
    .submit(&mut ctx)
    .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::InvalidRecipientNttManager.into())
        )
    );
}

#[test]
fn test_wrong_transceiver_peer() {
    let recipient = Keypair::new();
    let (mut ctx, _test_data) = setup(Mode::Locking);

    let msg = make_transfer_message(&good_ntt, [0u8; 32], 1000, &recipient.pubkey());

    let (guardian_signatures, guardian_set_index, span) = post_vaa_helper(
        &good_ntt_transceiver,
        OTHER_CHAIN,
        Address(Pubkey::new_unique().to_bytes()), // not the expected transceiver
        msg.clone(),
        &mut ctx,
    );

    let err = receive_message_instruction_data(
        &good_ntt,
        &good_ntt_transceiver,
        init_receive_message_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            OTHER_CHAIN,
            [0u8; 32],
            guardian_set_index,
            guardian_signatures,
        ),
        VaaBodyData { span },
    )
    .submit(&mut ctx)
    .unwrap_err();

    close_signatures(&good_ntt_transceiver, &mut ctx, &guardian_signatures);

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::InvalidTransceiverPeer.into())
        )
    );
}

#[test]
fn test_wrong_manager_peer() {
    let recipient = Keypair::new();
    let (mut ctx, test_data) = setup(Mode::Locking);

    let mut msg = make_transfer_message(&good_ntt, [0u8; 32], 1000, &recipient.pubkey());

    msg.source_ntt_manager = Pubkey::new_unique().to_bytes(); // not the expected source manager

    let (guardian_signatures, guardian_set_index, span) = post_vaa_helper(
        &good_ntt_transceiver,
        OTHER_CHAIN,
        Address(OTHER_TRANSCEIVER),
        msg.clone(),
        &mut ctx,
    );

    receive_message_instruction_data(
        &good_ntt,
        &good_ntt_transceiver,
        init_receive_message_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            OTHER_CHAIN,
            [0u8; 32],
            guardian_set_index,
            guardian_signatures,
        ),
        VaaBodyData { span },
    )
    .submit(&mut ctx)
    .unwrap();

    close_signatures(&good_ntt_transceiver, &mut ctx, &guardian_signatures);

    let err = redeem(
        &good_ntt,
        init_redeem_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            &test_data,
            OTHER_CHAIN,
            msg.ntt_manager_payload.clone(),
        ),
        RedeemArgs {},
    )
    .submit(&mut ctx)
    .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::InvalidNttManagerPeer.into())
        )
    );
}

#[test]
fn test_wrong_inbox_item() {
    let recipient = Keypair::new();
    let (mut ctx, test_data) = setup(Mode::Locking);

    let msg = make_transfer_message(&good_ntt, [0u8; 32], 1000, &recipient.pubkey());

    let (guardian_signatures, guardian_set_index, span) = post_vaa_helper(
        &good_ntt_transceiver,
        OTHER_CHAIN,
        Address(OTHER_TRANSCEIVER),
        msg.clone(),
        &mut ctx,
    );

    receive_message_instruction_data(
        &good_ntt,
        &good_ntt_transceiver,
        init_receive_message_accs(
            &good_ntt,
            &good_ntt_transceiver,
            &mut ctx,
            OTHER_CHAIN,
            [0u8; 32],
            guardian_set_index,
            guardian_signatures,
        ),
        VaaBodyData { span },
    )
    .submit(&mut ctx)
    .unwrap();

    close_signatures(&good_ntt_transceiver, &mut ctx, &guardian_signatures);

    // use 'ANOTHER_CHAIN' inbox item account here
    let mut redeem_accs = init_redeem_accs(
        &good_ntt,
        &good_ntt_transceiver,
        &mut ctx,
        &test_data,
        OTHER_CHAIN,
        msg.ntt_manager_payload.clone(),
    );
    redeem_accs.inbox_item = good_ntt.inbox_item(ANOTHER_CHAIN, msg.ntt_manager_payload.clone());

    let err = redeem(&good_ntt, redeem_accs, RedeemArgs {})
        .submit(&mut ctx)
        .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(ErrorCode::ConstraintSeeds.into())
        )
    );
}
