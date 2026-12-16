//! Post Message Shim and Verify VAA Shim CPIs, byte-compatible with the Anchor interface crates
//! of wormhole rev `325cca4b`.

use anchor_lang::{prelude::*, solana_program};

pub const POST_MESSAGE_SHIM_PROGRAM_ID: Pubkey =
    Pubkey::from_str_const("EtZMZM22ViKMo4r5y4Anovs3wKQ2owUmDpjygnMMcdEX");
pub const VERIFY_VAA_SHIM_PROGRAM_ID: Pubkey =
    Pubkey::from_str_const("EFaNWErqAtVWufdNb7yofSHHfWFos843DFpu4JBw24at");

/// `sha256("global:post_message")[..8]`
pub const POST_MESSAGE_DISCRIMINATOR: [u8; 8] = [214, 50, 100, 209, 38, 34, 7, 76];
/// `sha256("global:verify_hash")[..8]`
pub const VERIFY_HASH_DISCRIMINATOR: [u8; 8] = [22, 152, 160, 69, 241, 148, 14, 124];

#[derive(Debug, Clone)]
pub struct WormholePostMessageShim;

impl Id for WormholePostMessageShim {
    fn id() -> Pubkey {
        POST_MESSAGE_SHIM_PROGRAM_ID
    }
}

#[derive(Debug, Clone)]
pub struct WormholeVerifyVaaShim;

impl Id for WormholeVerifyVaaShim {
    fn id() -> Pubkey {
        VERIFY_VAA_SHIM_PROGRAM_ID
    }
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, Debug, PartialEq, Eq)]
pub enum Finality {
    Confirmed,
    Finalized,
}

#[derive(AnchorSerialize)]
struct PostMessageArgs {
    nonce: u32,
    consistency_level: Finality,
    payload: Vec<u8>,
}

pub fn post_message_instruction_data(
    nonce: u32,
    consistency_level: Finality,
    payload: Vec<u8>,
) -> Result<Vec<u8>> {
    let mut instruction_data = POST_MESSAGE_DISCRIMINATOR.to_vec();
    PostMessageArgs {
        nonce,
        consistency_level,
        payload,
    }
    .serialize(&mut instruction_data)?;
    Ok(instruction_data)
}

pub fn verify_hash_instruction_data(guardian_set_bump: u8, digest: [u8; 32]) -> Vec<u8> {
    let mut instruction_data = VERIFY_HASH_DISCRIMINATOR.to_vec();
    instruction_data.push(guardian_set_bump);
    instruction_data.extend_from_slice(&digest);
    instruction_data
}

pub struct PostMessageShimAccounts<'info> {
    pub bridge: AccountInfo<'info>,
    pub message: AccountInfo<'info>,
    pub emitter: AccountInfo<'info>,
    pub sequence: AccountInfo<'info>,
    pub payer: AccountInfo<'info>,
    pub fee_collector: AccountInfo<'info>,
    pub clock: AccountInfo<'info>,
    pub system_program: AccountInfo<'info>,
    pub wormhole_program: AccountInfo<'info>,
    pub event_authority: AccountInfo<'info>,
    pub program: AccountInfo<'info>,
}

impl<'info> PostMessageShimAccounts<'info> {
    fn post_message_account_metas(&self) -> Vec<AccountMeta> {
        vec![
            AccountMeta::new(self.bridge.key(), false),
            AccountMeta::new(self.message.key(), false),
            AccountMeta::new_readonly(self.emitter.key(), true),
            AccountMeta::new(self.sequence.key(), false),
            AccountMeta::new(self.payer.key(), true),
            AccountMeta::new(self.fee_collector.key(), false),
            AccountMeta::new_readonly(self.clock.key(), false),
            AccountMeta::new_readonly(self.system_program.key(), false),
            AccountMeta::new_readonly(self.wormhole_program.key(), false),
            AccountMeta::new_readonly(self.event_authority.key(), false),
            AccountMeta::new_readonly(self.program.key(), false),
        ]
    }

    fn into_account_infos(self) -> Vec<AccountInfo<'info>> {
        vec![
            self.bridge,
            self.message,
            self.emitter,
            self.sequence,
            self.payer,
            self.fee_collector,
            self.clock,
            self.system_program,
            self.wormhole_program,
            self.event_authority,
            self.program,
        ]
    }
}

pub fn post_message<'info>(
    accounts: PostMessageShimAccounts<'info>,
    signer_seeds: &[&[&[u8]]],
    nonce: u32,
    consistency_level: Finality,
    payload: Vec<u8>,
) -> Result<()> {
    let instruction = solana_program::instruction::Instruction {
        program_id: POST_MESSAGE_SHIM_PROGRAM_ID,
        accounts: accounts.post_message_account_metas(),
        data: post_message_instruction_data(nonce, consistency_level, payload)?,
    };
    solana_program::program::invoke_signed(
        &instruction,
        &accounts.into_account_infos(),
        signer_seeds,
    )
    .map_err(Into::into)
}

pub fn verify_hash<'info>(
    guardian_set: AccountInfo<'info>,
    guardian_signatures: AccountInfo<'info>,
    guardian_set_bump: u8,
    digest: [u8; 32],
) -> Result<()> {
    let instruction = solana_program::instruction::Instruction {
        program_id: VERIFY_VAA_SHIM_PROGRAM_ID,
        accounts: vec![
            AccountMeta::new_readonly(guardian_set.key(), false),
            AccountMeta::new_readonly(guardian_signatures.key(), false),
        ],
        data: verify_hash_instruction_data(guardian_set_bump, digest),
    };
    solana_program::program::invoke(&instruction, &[guardian_set, guardian_signatures])
        .map_err(Into::into)
}

/// keccak256(keccak256(body)), the digest guardians sign.
pub fn vaa_body_secp256k1_digest(vaa_body: &[u8]) -> [u8; 32] {
    solana_keccak_hasher::hash(&solana_keccak_hasher::hash(vaa_body).to_bytes()).to_bytes()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn anchor_instruction_discriminator(instruction_name: &str) -> [u8; 8] {
        let preimage = format!("global:{instruction_name}");
        solana_sha256_hasher::hash(preimage.as_bytes()).to_bytes()[..8]
            .try_into()
            .unwrap()
    }

    #[test]
    fn shim_program_ids_match_mainnet_deployments() {
        assert_eq!(
            POST_MESSAGE_SHIM_PROGRAM_ID.to_string(),
            "EtZMZM22ViKMo4r5y4Anovs3wKQ2owUmDpjygnMMcdEX"
        );
        assert_eq!(
            VERIFY_VAA_SHIM_PROGRAM_ID.to_string(),
            "EFaNWErqAtVWufdNb7yofSHHfWFos843DFpu4JBw24at"
        );
    }

    #[test]
    fn shim_discriminators_are_anchor_global_selectors() {
        assert_eq!(
            POST_MESSAGE_DISCRIMINATOR,
            anchor_instruction_discriminator("post_message")
        );
        assert_eq!(
            VERIFY_HASH_DISCRIMINATOR,
            anchor_instruction_discriminator("verify_hash")
        );
    }

    #[test]
    fn post_message_instruction_data_matches_shim_layout() {
        let instruction_data =
            post_message_instruction_data(0x0102_0304, Finality::Finalized, vec![0xaa, 0xbb])
                .unwrap();
        let mut expected_instruction_data = POST_MESSAGE_DISCRIMINATOR.to_vec();
        expected_instruction_data.extend_from_slice(&[0x04, 0x03, 0x02, 0x01, 1, 2, 0, 0, 0]);
        expected_instruction_data.extend_from_slice(&[0xaa, 0xbb]);
        assert_eq!(instruction_data, expected_instruction_data);
    }

    #[test]
    fn verify_hash_instruction_data_matches_shim_layout() {
        let instruction_data = verify_hash_instruction_data(254, [3; 32]);
        let mut expected_instruction_data = VERIFY_HASH_DISCRIMINATOR.to_vec();
        expected_instruction_data.push(254);
        expected_instruction_data.extend_from_slice(&[3; 32]);
        assert_eq!(instruction_data, expected_instruction_data);
    }
}
