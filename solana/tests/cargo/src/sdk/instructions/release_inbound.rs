use crate::solana_types::instruction::Instruction;
use anchor_lang::{prelude::*, InstructionData};
use anchor_spl::token::Token;
use example_native_token_transfers::{accounts::NotPausedConfig, instructions::ReleaseInboundArgs};

use crate::sdk::accounts::NTT;

pub struct ReleaseInbound {
    pub payer: Pubkey,
    pub inbox_item: Pubkey,
    pub mint: Pubkey,
    pub recipient: Pubkey,
}

fn release_inbound_common_accounts(
    ntt: &NTT,
    accounts: ReleaseInbound,
) -> example_native_token_transfers::accounts::ReleaseInbound {
    example_native_token_transfers::accounts::ReleaseInbound {
        payer: accounts.payer,
        config: NotPausedConfig {
            config: ntt.config(),
        },
        inbox_item: accounts.inbox_item,
        recipient: accounts.recipient,
        token_authority: ntt.token_authority(),
        mint: accounts.mint,
        token_program: Token::id(),
        custody: ntt.custody(&accounts.mint),
    }
}

pub fn release_inbound_mint(
    ntt: &NTT,
    accounts: ReleaseInbound,
    args: ReleaseInboundArgs,
) -> Instruction {
    let data = example_native_token_transfers::instruction::ReleaseInboundMint { args };
    let accounts = example_native_token_transfers::accounts::ReleaseInboundMint {
        common: release_inbound_common_accounts(ntt, accounts),
        multisig_token_authority: None,
    };
    Instruction {
        program_id: ntt.program(),
        accounts: accounts.to_account_metas(None),
        data: data.data(),
    }
}

pub fn release_inbound_unlock(
    ntt: &NTT,
    accounts: ReleaseInbound,
    args: ReleaseInboundArgs,
) -> Instruction {
    let data = example_native_token_transfers::instruction::ReleaseInboundUnlock { args };
    let accounts = example_native_token_transfers::accounts::ReleaseInboundUnlock {
        common: release_inbound_common_accounts(ntt, accounts),
    };
    Instruction {
        program_id: ntt.program(),
        accounts: accounts.to_account_metas(None),
        data: data.data(),
    }
}
