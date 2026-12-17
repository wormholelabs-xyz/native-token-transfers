#![cfg(feature = "test-sbf")]
//! Release to the token authority PDA, whose ATA is custody: `recipient` and `custody` are one account.

use anchor_lang::prelude::*;
use anchor_spl::token::{Mint, Token, TokenAccount};
use example_native_token_transfers::{
    instructions::{RedeemArgs, ReleaseInboundArgs},
    queue::inbox::{InboxItem, ReleaseStatus},
};
use ntt_messages::mode::Mode;
use test_utils::{
    common::{
        fixtures::{TestData, OTHER_CHAIN, OTHER_TRANSCEIVER},
        query::GetAccountDataAnchor,
        submit::{ProgramTestContext, Submittable},
    },
    helpers::{
        init_receive_message_accs, init_redeem_accs, make_transfer_message, post_vaa_helper, setup,
    },
    sdk::{
        accounts::{good_ntt, NTTAccounts},
        instructions::{
            redeem::redeem,
            release_inbound::{release_inbound_mint, release_inbound_unlock, ReleaseInbound},
        },
        transceivers::{
            accounts::good_ntt_transceiver, instructions::receive_message::receive_message,
        },
        vaa::Address,
    },
    solana_types::{instruction::Instruction, signer::Signer},
};

const TRANSFER_AMOUNT: u64 = 1000;
const MINT_DECIMALS: u8 = 9;

/// Receives and redeems a transfer to the token authority; returns the release instruction and inbox item.
fn redeem_transfer_to_token_authority(
    ctx: &mut ProgramTestContext,
    test_data: &TestData,
    build_release: fn(
        &test_utils::sdk::accounts::NTT,
        ReleaseInbound,
        ReleaseInboundArgs,
    ) -> Instruction,
) -> (Instruction, Pubkey) {
    let transfer_message = make_transfer_message(
        &good_ntt,
        [0u8; 32],
        TRANSFER_AMOUNT,
        &good_ntt.token_authority(),
    );
    let posted_vaa = post_vaa_helper(
        &good_ntt,
        OTHER_CHAIN,
        Address(OTHER_TRANSCEIVER),
        transfer_message.clone(),
        ctx,
    );
    receive_message(
        &good_ntt,
        &good_ntt_transceiver,
        init_receive_message_accs(
            &good_ntt_transceiver,
            ctx,
            posted_vaa,
            OTHER_CHAIN,
            [0u8; 32],
        ),
    )
    .submit(ctx)
    .unwrap();
    redeem(
        &good_ntt,
        init_redeem_accs(
            &good_ntt,
            &good_ntt_transceiver,
            ctx,
            test_data,
            OTHER_CHAIN,
            transfer_message.ntt_manager_payload.clone(),
        ),
        RedeemArgs {},
    )
    .submit(ctx)
    .unwrap();
    let inbox_item = good_ntt.inbox_item(OTHER_CHAIN, transfer_message.ntt_manager_payload.clone());
    let release = build_release(
        &good_ntt,
        ReleaseInbound {
            payer: ctx.payer.pubkey(),
            inbox_item,
            mint: test_data.mint,
            recipient: good_ntt.custody(&test_data.mint),
        },
        ReleaseInboundArgs {
            revert_when_not_ready: true,
        },
    );
    (release, inbox_item)
}

fn check_inbox_item_is_released(ctx: &mut ProgramTestContext, inbox_item: Pubkey) {
    let inbox_item_account: InboxItem = ctx.get_account_data_anchor(inbox_item);
    assert_eq!(inbox_item_account.release_status, ReleaseStatus::Released);
}

#[test]
fn release_inbound_unlock_to_token_authority_keeps_custody_balance() {
    let (mut ctx, test_data) = setup(Mode::Locking);
    anchor_spl::token::spl_token::instruction::transfer_checked(
        &Token::id(),
        &test_data.user_token_account,
        &test_data.mint,
        &good_ntt.custody(&test_data.mint),
        &test_data.user.pubkey(),
        &[],
        TRANSFER_AMOUNT,
        MINT_DECIMALS,
    )
    .unwrap()
    .submit_with_signers(&[&test_data.user], &mut ctx)
    .unwrap();
    let (release, inbox_item) =
        redeem_transfer_to_token_authority(&mut ctx, &test_data, release_inbound_unlock);

    release.submit(&mut ctx).unwrap();

    check_inbox_item_is_released(&mut ctx, inbox_item);
    let custody: TokenAccount = ctx.get_account_data_anchor(good_ntt.custody(&test_data.mint));
    assert_eq!(custody.amount, TRANSFER_AMOUNT);
}

#[test]
fn release_inbound_mint_to_token_authority_mints_into_custody() {
    let (mut ctx, test_data) = setup(Mode::Burning);
    let supply_before: Mint = ctx.get_account_data_anchor(test_data.mint);
    let (release, inbox_item) =
        redeem_transfer_to_token_authority(&mut ctx, &test_data, release_inbound_mint);

    release.submit(&mut ctx).unwrap();

    check_inbox_item_is_released(&mut ctx, inbox_item);
    let custody: TokenAccount = ctx.get_account_data_anchor(good_ntt.custody(&test_data.mint));
    assert_eq!(custody.amount, TRANSFER_AMOUNT);
    let supply_after: Mint = ctx.get_account_data_anchor(test_data.mint);
    assert_eq!(supply_after.supply, supply_before.supply + TRANSFER_AMOUNT);
}
