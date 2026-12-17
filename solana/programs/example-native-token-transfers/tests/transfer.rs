#![cfg(feature = "test-sbf")]

use anchor_lang::prelude::{Clock, ErrorCode, Pubkey};
use anchor_spl::token::{Mint, TokenAccount};
use example_native_token_transfers::{
    bitmap::Bitmap,
    error::NTTError,
    instructions::{SetOutboundLimitArgs, TransferArgs},
    queue::outbox::{OutboxItem, OutboxRateLimit},
    transceivers::wormhole::ReleaseOutboundArgs,
    transfer::Payload,
};
use ntt_messages::{
    chain_id::ChainId, mode::Mode, ntt::NativeTokenTransfer, ntt_manager::NttManagerMessage,
    transceiver::TransceiverMessage, transceivers::wormhole::WormholeTransceiver,
    trimmed_amount::TrimmedAmount,
};
use test_utils::common::submit::ProgramTestContext;
use test_utils::solana_types::{
    instruction::InstructionError, signature::Keypair, signer::Signer,
    transaction::TransactionError,
};
use test_utils::{
    common::{
        fixtures::{TestData, ANOTHER_CHAIN, OTHER_MANAGER, OUTBOUND_LIMIT, UNREGISTERED_CHAIN},
        query::GetAccountDataAnchor,
        submit::Submittable,
    },
    helpers::{assert_queued, init_transfer_accs_args, setup, setup_with_transfer_fee},
    sdk::{
        accounts::{good_ntt, NTTAccounts},
        instructions::{
            admin::{set_outbound_limit, set_paused, SetOutboundLimit, SetPaused},
            transfer::{
                approve_token_authority, approve_token_authority_with_token_program_id, transfer,
                transfer_with_token_program_id,
            },
        },
        transceivers::{
            accounts::{good_ntt_transceiver, NTTTransceiverAccounts},
            instructions::release_outbound::{release_outbound, ReleaseOutbound},
        },
    },
};
use wormhole_core_bridge_interface::PostedVaa;

#[test]
pub fn test_transfer_locking() {
    let (mut ctx, test_data) = setup(Mode::Locking);
    test_transfer(&mut ctx, &test_data, Mode::Locking);
}

#[test]
pub fn test_transfer_burning() {
    let (mut ctx, test_data) = setup(Mode::Burning);
    test_transfer(&mut ctx, &test_data, Mode::Burning);
}

#[test]
pub fn test_transfer_locking_with_transfer_fee() {
    let (mut ctx, test_data) = setup_with_transfer_fee(Mode::Locking);
    test_transfer_with_transfer_fee(
        &mut ctx,
        &test_data,
        Mode::Locking,
        NTTError::BadAmountAfterTransfer.into(),
    );
}

#[test]
pub fn test_transfer_burning_with_transfer_fee() {
    let (mut ctx, test_data) = setup_with_transfer_fee(Mode::Burning);
    test_transfer_with_transfer_fee(
        &mut ctx,
        &test_data,
        Mode::Burning,
        anchor_spl::token::spl_token::error::TokenError::InsufficientFunds as u32,
    );
}

/// This tests the happy path of a transfer, with all the relevant account checks.
/// Written as a helper function so both modes can be tested.
fn test_transfer(ctx: &mut ProgramTestContext, test_data: &TestData, mode: Mode) {
    let outbox_item = Keypair::new();

    let clock: Clock = ctx.banks_client.get_clock();

    let (accs, args) =
        init_transfer_accs_args(&good_ntt, ctx, test_data, outbox_item.pubkey(), 154, false);

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], ctx)
    .unwrap();
    transfer(&good_ntt, accs, args, mode)
        .submit_with_signers(&[&outbox_item], ctx)
        .unwrap();

    let outbox_item_account: OutboxItem = ctx.get_account_data_anchor(outbox_item.pubkey());

    assert_eq!(
        outbox_item_account,
        OutboxItem {
            amount: TrimmedAmount {
                amount: 1,
                decimals: 7
            },
            sender: test_data.user.pubkey(),
            recipient_chain: ChainId { id: 2 },
            recipient_ntt_manager: OTHER_MANAGER,
            recipient_address: [1u8; 32],
            release_timestamp: clock.unix_timestamp,
            released: Bitmap::new(),
        }
    );

    release_outbound(
        &good_ntt,
        &good_ntt_transceiver,
        ReleaseOutbound {
            payer: ctx.payer.pubkey(),
            outbox_item: outbox_item.pubkey(),
        },
        ReleaseOutboundArgs {
            revert_on_delay: true,
        },
    )
    .submit(ctx)
    .unwrap();

    let outbox_item_account_after: OutboxItem = ctx.get_account_data_anchor(outbox_item.pubkey());

    // make sure the outbox item is now released, but nothing else has changed
    assert_eq!(
        OutboxItem {
            released: Bitmap::from_value(1),
            ..outbox_item_account
        },
        outbox_item_account_after,
    );

    let wh_message = good_ntt_transceiver.wormhole_message(&outbox_item.pubkey());

    // NOTE: technically this is not a PostedVAA but a PostedMessage, but the
    // sdk does not export that type, so we parse it as a PostedVAA instead.
    // They are identical modulo the discriminator, which we just skip by using
    // the unchecked deserialiser.
    // TODO: update the sdk to export PostedMessage
    let msg: PostedVaa<TransceiverMessage<WormholeTransceiver, NativeTokenTransfer<Payload>>> =
        ctx.get_account_data_anchor_unchecked(wh_message);

    let transceiver_message = msg.data();

    assert_eq!(
        transceiver_message,
        &TransceiverMessage::new(
            example_native_token_transfers::ID.to_bytes(),
            OTHER_MANAGER,
            NttManagerMessage {
                id: outbox_item.pubkey().to_bytes(),
                sender: test_data.user.pubkey().to_bytes(),
                payload: NativeTokenTransfer {
                    amount: TrimmedAmount {
                        amount: 1,
                        decimals: 7
                    },
                    source_token: test_data.mint.to_bytes(),
                    to: [1u8; 32],
                    to_chain: ChainId { id: 2 },
                    additional_payload: Payload {}
                }
            },
            vec![]
        )
    );
}

fn test_transfer_with_transfer_fee(
    ctx: &mut ProgramTestContext,
    test_data: &TestData,
    mode: Mode,
    error_code: u32,
) {
    let outbox_item = Keypair::new();

    let (accs, args) =
        init_transfer_accs_args(&good_ntt, ctx, test_data, outbox_item.pubkey(), 154, false);

    approve_token_authority_with_token_program_id(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
        &spl_token_2022::id(),
    )
    .submit_with_signers(&[&test_data.user], ctx)
    .unwrap();
    let err = transfer_with_token_program_id(&good_ntt, accs, args, mode, &spl_token_2022::id())
        .submit_with_signers(&[&outbox_item], ctx)
        .unwrap_err();
    assert_eq!(
        err.err,
        TransactionError::InstructionError(0, InstructionError::Custom(error_code))
    );
}

#[test]
fn test_burn_mode_burns_tokens() {
    let (mut ctx, test_data) = setup(Mode::Burning);

    let outbox_item = Keypair::new();

    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        105,
        false,
    );

    let mint_before: Mint = ctx.get_account_data_anchor(test_data.mint);

    let token_account_before: TokenAccount =
        ctx.get_account_data_anchor(test_data.user_token_account);

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    transfer(&good_ntt, accs, args, Mode::Burning)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap();

    let mint_after: Mint = ctx.get_account_data_anchor(test_data.mint);

    let token_account_after: TokenAccount =
        ctx.get_account_data_anchor(test_data.user_token_account);

    // NOTE: we transfer 105, but only 100 gets burned (token is 9 decimals, and
    // gets trimmed to 8)
    // TODO: should we just revert if there's dust?
    assert_eq!(mint_before.supply - 100, mint_after.supply);
    assert_eq!(
        token_account_before.amount - 100,
        token_account_after.amount
    );
}

#[test]
fn locking_mode_locks_tokens() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        1050,
        false,
    );

    let token_account_before: TokenAccount =
        ctx.get_account_data_anchor(test_data.user_token_account);

    let custody_account_before: TokenAccount =
        ctx.get_account_data_anchor(good_ntt.custody(&test_data.mint));

    let mint_before: Mint = ctx.get_account_data_anchor(test_data.mint);

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    transfer(&good_ntt, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap();

    let token_account_after: TokenAccount =
        ctx.get_account_data_anchor(test_data.user_token_account);

    let custody_account_after: TokenAccount =
        ctx.get_account_data_anchor(good_ntt.custody(&test_data.mint));

    let mint_after: Mint = ctx.get_account_data_anchor(test_data.mint);

    // NOTE: we transfer 1050, but only 1000 gets locked (token is 9 decimals, and
    // gets trimmed to 7 because of the target chain's decimals)
    assert_eq!(
        token_account_before.amount - 1000,
        token_account_after.amount
    );
    assert_eq!(
        custody_account_before.amount + 1000,
        custody_account_after.amount
    );
    assert_eq!(mint_before.supply, mint_after.supply);
}

#[test]
fn test_bad_mint() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let (mut accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        1050,
        false,
    );

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();

    // use the wrong mint here
    accs.mint = test_data.bad_mint;

    let mut instruction = transfer(&good_ntt, accs, args, Mode::Locking);

    // iterate through instruction accounts and replace bad_custody account with
    // pre-initialized good_custody account to avoid AccountNotInitialized error
    let bad_custody = good_ntt.custody(&test_data.bad_mint);
    let good_custody = good_ntt.custody(&test_data.mint);
    instruction.accounts.iter_mut().for_each(|acc| {
        if acc.pubkey == bad_custody {
            acc.pubkey = good_custody;
        }
    });

    let err = instruction
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(ErrorCode::ConstraintAddress.into())
        )
    );
}

#[test]
fn test_invalid_peer() {
    // in this test we send to 'OTHER_CHAIN' but use the peer account for
    // 'ANOTHER_CHAIN'.
    struct BadNTT {}

    impl NTTAccounts for BadNTT {
        fn peer(&self, _chain_id: u16) -> Pubkey {
            // return 'ANOTHER_CHAIN' peer account
            good_ntt.peer(ANOTHER_CHAIN)
        }
    }

    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let (accs, args) = init_transfer_accs_args(
        &BadNTT {},
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        1050,
        false,
    );

    approve_token_authority(
        &good_ntt,
        &test_data.bad_user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();

    let err = transfer(&BadNTT {}, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(ErrorCode::ConstraintSeeds.into())
        )
    );
}

#[test]
fn test_unregistered_peer_cant_transfer() {
    // in this test we try to transfer with unregistered peer
    struct BadNTT {}

    impl NTTAccounts for BadNTT {
        fn peer(&self, _chain_id: u16) -> Pubkey {
            // return 'UNREGISTERED_CHAIN' peer account
            good_ntt.peer(UNREGISTERED_CHAIN)
        }
    }

    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let (accs, args) = init_transfer_accs_args(
        &BadNTT {},
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        1050,
        false,
    );

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();

    let err = transfer(&BadNTT {}, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap_err();

    // should err as peer account is not initialized
    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(ErrorCode::AccountNotInitialized.into())
        )
    );
}

#[test]
fn test_cant_transfer_to_unregistered_peer() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        1050,
        false,
    );

    // use unregistered peer chain id here
    let bad_args = TransferArgs {
        recipient_chain: ChainId {
            id: UNREGISTERED_CHAIN,
        },
        ..args
    };

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &bad_args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();

    let err = transfer(&good_ntt, accs, bad_args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap_err();

    // should err as inbox_rate_limit account is not initialized
    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(ErrorCode::AccountNotInitialized.into())
        )
    );
}

#[test]
fn test_rate_limit() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();
    let clock: Clock = ctx.banks_client.get_clock();

    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        100,
        false,
    );

    let outbound_limit_before: OutboxRateLimit =
        ctx.get_account_data_anchor(good_ntt.outbox_rate_limit());

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    transfer(&good_ntt, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap();

    let outbound_limit_after: OutboxRateLimit =
        ctx.get_account_data_anchor(good_ntt.outbox_rate_limit());

    assert_eq!(
        outbound_limit_before.capacity_at(clock.unix_timestamp) - 100,
        outbound_limit_after.capacity_at(clock.unix_timestamp)
    );
}

#[test]
fn test_transfer_wrong_mode() {
    let (mut ctx, test_data) = setup(Mode::Burning);
    let outbox_item = Keypair::new();

    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        100,
        false,
    );

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    // make sure we can't transfer in the wrong mode
    let err = transfer(&good_ntt, accs.clone(), args.clone(), Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::InvalidMode.into())
        )
    );
}

#[test]
fn test_cant_transfer_more_than_balance() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let token_account: TokenAccount = ctx.get_account_data_anchor(test_data.user_token_account);
    let more_than_balance = token_account.amount.checked_add(100).unwrap();

    // extend outbound limit to avoid TransferExceedsRateLimit error
    set_outbound_limit(
        &good_ntt,
        SetOutboundLimit {
            owner: test_data.program_owner.pubkey(),
        },
        SetOutboundLimitArgs {
            limit: more_than_balance,
        },
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap();

    // try to transfer more than balance
    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        more_than_balance,
        false,
    );

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    let err = transfer(&good_ntt, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(
                anchor_spl::token::spl_token::error::TokenError::InsufficientFunds as u32,
            )
        )
    );
}

#[test]
fn test_large_tx_queue() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let too_much = OUTBOUND_LIMIT + 1000;
    let should_queue = true;
    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        too_much,
        should_queue,
    );

    let outbound_limit_before: OutboxRateLimit =
        ctx.get_account_data_anchor(good_ntt.outbox_rate_limit());

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    transfer(&good_ntt, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap();

    let outbound_limit_after: OutboxRateLimit =
        ctx.get_account_data_anchor(good_ntt.outbox_rate_limit());

    assert_queued(&mut ctx, outbox_item.pubkey());

    // queued transfers don't change the rate limit
    assert_eq!(outbound_limit_before, outbound_limit_after);
}

#[test]
fn test_cant_transfer_when_paused() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        100,
        false,
    );

    set_paused(
        &good_ntt,
        SetPaused {
            owner: test_data.program_owner.pubkey(),
        },
        true,
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap();

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    let err = transfer(&good_ntt, accs.clone(), args.clone(), Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(0, InstructionError::Custom(NTTError::Paused.into()))
    );

    // make sure we can unpause
    set_paused(
        &good_ntt,
        SetPaused {
            owner: test_data.program_owner.pubkey(),
        },
        false,
    )
    .submit_with_signers(&[&test_data.program_owner], &mut ctx)
    .unwrap();

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    transfer(&good_ntt, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap();
}

#[test]
fn test_large_tx_no_queue() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let too_much = OUTBOUND_LIMIT + 1000;
    let should_queue = false;
    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        too_much,
        should_queue,
    );

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    let err = transfer(&good_ntt, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::TransferExceedsRateLimit.into())
        )
    );
}

#[test]
fn test_cant_release_queued() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let too_much = OUTBOUND_LIMIT + 1000;
    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        too_much,
        true,
    );

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    transfer(&good_ntt, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap();

    assert_queued(&mut ctx, outbox_item.pubkey());

    // check that 'revert_on_delay = true' returns correct error
    let err = release_outbound(
        &good_ntt,
        &good_ntt_transceiver,
        ReleaseOutbound {
            payer: ctx.payer.pubkey(),
            outbox_item: outbox_item.pubkey(),
        },
        ReleaseOutboundArgs {
            revert_on_delay: true,
        },
    )
    .submit(&mut ctx)
    .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::CantReleaseYet.into())
        )
    );

    // check that 'revert_on_delay = false' succeeds but does not release
    release_outbound(
        &good_ntt,
        &good_ntt_transceiver,
        ReleaseOutbound {
            payer: ctx.payer.pubkey(),
            outbox_item: outbox_item.pubkey(),
        },
        ReleaseOutboundArgs {
            revert_on_delay: false,
        },
    )
    .submit(&mut ctx)
    .unwrap();

    assert_queued(&mut ctx, outbox_item.pubkey());

    // just to be safe, let's make sure the wormhole message account wasn't initialised
    let wh_message = good_ntt_transceiver.wormhole_message(&outbox_item.pubkey());
    assert!(ctx.banks_client.get_account(wh_message).is_none());
}

#[test]
fn test_cant_release_twice() {
    let (mut ctx, test_data) = setup(Mode::Locking);

    let outbox_item = Keypair::new();

    let (accs, args) = init_transfer_accs_args(
        &good_ntt,
        &mut ctx,
        &test_data,
        outbox_item.pubkey(),
        100,
        false,
    );

    approve_token_authority(
        &good_ntt,
        &test_data.user_token_account,
        &test_data.user.pubkey(),
        &args,
    )
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    transfer(&good_ntt, accs, args, Mode::Locking)
        .submit_with_signers(&[&outbox_item], &mut ctx)
        .unwrap();

    release_outbound(
        &good_ntt,
        &good_ntt_transceiver,
        ReleaseOutbound {
            payer: ctx.payer.pubkey(),
            outbox_item: outbox_item.pubkey(),
        },
        ReleaseOutboundArgs {
            revert_on_delay: true,
        },
    )
    .submit(&mut ctx)
    .unwrap();

    // make sure we can't release again
    let err = release_outbound(
        &good_ntt,
        &good_ntt_transceiver,
        ReleaseOutbound {
            payer: ctx.payer.pubkey(),
            outbox_item: outbox_item.pubkey(),
        },
        ReleaseOutboundArgs {
            revert_on_delay: true,
        },
    )
    .submit(&mut ctx)
    .unwrap_err();

    assert_eq!(
        err.err,
        TransactionError::InstructionError(
            0,
            InstructionError::Custom(NTTError::MessageAlreadySent.into())
        )
    );
}
