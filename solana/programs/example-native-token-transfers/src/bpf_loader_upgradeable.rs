//! Upgradeable loader program marker and the authority CPIs of `wormhole-solana-utils`
//! 0.2.0-alpha.15.

use anchor_lang::{prelude::*, solana_program::bpf_loader_upgradeable as loader_v3};

#[derive(Debug, Clone)]
pub struct BpfLoaderUpgradeable;

impl Id for BpfLoaderUpgradeable {
    fn id() -> Pubkey {
        loader_v3::ID
    }
}

pub fn set_upgrade_authority<'info>(
    program_data: AccountInfo<'info>,
    current_authority: AccountInfo<'info>,
    new_authority: Option<AccountInfo<'info>>,
    program_id: &Pubkey,
) -> Result<()> {
    let instruction = loader_v3::set_upgrade_authority(
        program_id,
        current_authority.key,
        new_authority.as_ref().map(|authority| authority.key),
    );
    let mut account_infos = vec![program_data, current_authority];
    account_infos.extend(new_authority);
    anchor_lang::solana_program::program::invoke(&instruction, &account_infos).map_err(Into::into)
}

pub fn set_upgrade_authority_checked<'info>(
    program_data: AccountInfo<'info>,
    current_authority: AccountInfo<'info>,
    new_authority: AccountInfo<'info>,
    program_id: &Pubkey,
    signer_seeds: &[&[&[u8]]],
) -> Result<()> {
    let instruction = loader_v3::set_upgrade_authority_checked(
        program_id,
        current_authority.key,
        new_authority.key,
    );
    anchor_lang::solana_program::program::invoke_signed(
        &instruction,
        &[program_data, current_authority, new_authority],
        signer_seeds,
    )
    .map_err(Into::into)
}
