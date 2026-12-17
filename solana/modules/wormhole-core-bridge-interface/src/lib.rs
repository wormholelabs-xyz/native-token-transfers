//! Wormhole core bridge account layouts and the `post_message` CPI, byte-compatible with
//! `wormhole-anchor-sdk` at wormhole-scaffolding rev `1e5f6d6d`.

use anchor_lang::{prelude::*, solana_program};

#[cfg(any(
    all(feature = "mainnet", feature = "solana-devnet"),
    all(feature = "mainnet", feature = "tilt-devnet"),
    all(feature = "mainnet", feature = "bridge-address-from-env"),
    all(feature = "solana-devnet", feature = "tilt-devnet"),
    all(feature = "solana-devnet", feature = "bridge-address-from-env"),
    all(feature = "tilt-devnet", feature = "bridge-address-from-env"),
))]
compile_error!("Enable exactly one core bridge network feature");

#[cfg(not(any(
    feature = "mainnet",
    feature = "solana-devnet",
    feature = "tilt-devnet",
    feature = "bridge-address-from-env"
)))]
compile_error!("Enable one core bridge network feature: mainnet, solana-devnet, tilt-devnet or bridge-address-from-env");

#[cfg(feature = "bridge-address-from-env")]
pub const CORE_BRIDGE_PROGRAM_ID: Pubkey = Pubkey::from_str_const(env!("BRIDGE_ADDRESS"));
#[cfg(feature = "tilt-devnet")]
pub const CORE_BRIDGE_PROGRAM_ID: Pubkey =
    Pubkey::from_str_const("Bridge1p5gheXUvJ6jGWGeCsgPKgnE3YgdGKRVCMY9o");
#[cfg(feature = "solana-devnet")]
pub const CORE_BRIDGE_PROGRAM_ID: Pubkey =
    Pubkey::from_str_const("3u8hJUVTA4jH1wYAyUur7FFZVQ8H635K3tSHHF4ssjQ5");
#[cfg(feature = "mainnet")]
pub const CORE_BRIDGE_PROGRAM_ID: Pubkey =
    Pubkey::from_str_const("worm2ZoG2kUd4vFXhvjh93UUH596ayRfgQ2MgjNMTth");

pub const SEED_PREFIX_EMITTER: &[u8] = b"emitter";
pub const SEED_PREFIX_POSTED_VAA: &[u8] = b"PostedVAA";

#[derive(Debug, Clone)]
pub struct Wormhole;

impl Id for Wormhole {
    fn id() -> Pubkey {
        CORE_BRIDGE_PROGRAM_ID
    }
}

#[derive(AnchorDeserialize, AnchorSerialize, Clone, Copy, Debug, PartialEq, Eq)]
pub enum Finality {
    Confirmed,
    Finalized,
}

#[derive(Debug, Default, AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq)]
pub struct BridgeConfig {
    pub guardian_set_expiration_time: u32,
    pub fee: u64,
}

/// Core bridge `Bridge` PDA, stored without an account tag.
#[derive(Debug, Default, AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq)]
pub struct BridgeData {
    pub guardian_set_index: u32,
    pub last_lamports: u64,
    pub config: BridgeConfig,
}

impl BridgeData {
    pub const SEED_PREFIX: &'static [u8] = b"Bridge";

    pub fn fee(&self) -> u64 {
        self.config.fee
    }
}

impl AccountDeserialize for BridgeData {
    fn try_deserialize_unchecked(buf: &mut &[u8]) -> Result<Self> {
        Self::deserialize(buf).map_err(Into::into)
    }
}

impl AccountSerialize for BridgeData {}

impl Owner for BridgeData {
    fn owner() -> Pubkey {
        CORE_BRIDGE_PROGRAM_ID
    }
}

#[derive(Debug, Default, AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq)]
pub struct PostedVaaMeta {
    pub version: u8,
    pub finality: u8,
    pub timestamp: u32,
    pub signature_set: Pubkey,
    pub posted_timestamp: u32,
    pub batch_id: u32,
    pub sequence: u64,
    pub emitter_chain: u16,
    pub emitter_address: [u8; 32],
}

/// Core bridge `PostedVAA` account: the `vaa` tag, [`PostedVaaMeta`], then a `u32`
/// length-prefixed payload decoded as `D`. Bytes after `D` are ignored.
#[derive(Debug, Default, AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq)]
pub struct PostedVaa<D: AnchorDeserialize + AnchorSerialize> {
    pub meta: PostedVaaMeta,
    pub payload: (u32, D),
}

impl<D: AnchorDeserialize + AnchorSerialize> PostedVaa<D> {
    pub const ACCOUNT_TAG: [u8; 3] = *b"vaa";

    pub fn emitter_chain(&self) -> u16 {
        self.meta.emitter_chain
    }

    pub fn emitter_address(&self) -> &[u8; 32] {
        &self.meta.emitter_address
    }

    pub fn sequence(&self) -> u64 {
        self.meta.sequence
    }

    pub fn data(&self) -> &D {
        &self.payload.1
    }

    pub fn message(&self) -> &D {
        self.data()
    }
}

impl<D: AnchorDeserialize + AnchorSerialize> AccountDeserialize for PostedVaa<D> {
    fn try_deserialize(buf: &mut &[u8]) -> Result<Self> {
        require!(buf.len() >= 3, ErrorCode::AccountDiscriminatorNotFound);
        require!(
            buf[..3] == Self::ACCOUNT_TAG,
            ErrorCode::AccountDiscriminatorMismatch
        );
        Self::try_deserialize_unchecked(buf)
    }

    fn try_deserialize_unchecked(buf: &mut &[u8]) -> Result<Self> {
        let mut tagless_data: &[u8] = &buf[3..];
        AnchorDeserialize::deserialize(&mut tagless_data).map_err(Into::into)
    }
}

impl<D: AnchorDeserialize + AnchorSerialize> AccountSerialize for PostedVaa<D> {}

impl<D: AnchorDeserialize + AnchorSerialize> Owner for PostedVaa<D> {
    fn owner() -> Pubkey {
        CORE_BRIDGE_PROGRAM_ID
    }
}

/// Core bridge instruction data for `post_message` (instruction tag 1).
#[derive(AnchorSerialize)]
struct PostMessageInstructionData {
    batch_id: u32,
    payload: Vec<u8>,
    finality: Finality,
}

pub const POST_MESSAGE_INSTRUCTION_TAG: u8 = 1;

pub fn post_message_instruction_data(
    batch_id: u32,
    payload: Vec<u8>,
    finality: Finality,
) -> Result<Vec<u8>> {
    let mut instruction_data = vec![POST_MESSAGE_INSTRUCTION_TAG];
    PostMessageInstructionData {
        batch_id,
        payload,
        finality,
    }
    .serialize(&mut instruction_data)?;
    Ok(instruction_data)
}

pub struct PostMessage<'info> {
    pub config: AccountInfo<'info>,
    pub message: AccountInfo<'info>,
    pub emitter: AccountInfo<'info>,
    pub sequence: AccountInfo<'info>,
    pub payer: AccountInfo<'info>,
    pub fee_collector: AccountInfo<'info>,
    pub clock: AccountInfo<'info>,
    pub rent: AccountInfo<'info>,
    pub system_program: AccountInfo<'info>,
}

impl PostMessage<'_> {
    /// Account order of the core bridge `post_message` instruction.
    pub fn post_message_account_metas(&self) -> Vec<AccountMeta> {
        vec![
            AccountMeta::new(self.config.key(), false),
            AccountMeta::new(self.message.key(), true),
            AccountMeta::new_readonly(self.emitter.key(), true),
            AccountMeta::new(self.sequence.key(), false),
            AccountMeta::new(self.payer.key(), true),
            AccountMeta::new(self.fee_collector.key(), false),
            AccountMeta::new_readonly(self.clock.key(), false),
            AccountMeta::new_readonly(self.system_program.key(), false),
            AccountMeta::new_readonly(self.rent.key(), false),
        ]
    }
}

impl ToAccountMetas for PostMessage<'_> {
    fn to_account_metas(&self, _is_signer: Option<bool>) -> Vec<AccountMeta> {
        self.post_message_account_metas()
    }
}

impl<'info> ToAccountInfos<'info> for PostMessage<'info> {
    fn to_account_infos(&self) -> Vec<AccountInfo<'info>> {
        vec![
            self.config.clone(),
            self.message.clone(),
            self.emitter.clone(),
            self.sequence.clone(),
            self.payer.clone(),
            self.fee_collector.clone(),
            self.clock.clone(),
            self.rent.clone(),
            self.system_program.clone(),
        ]
    }
}

pub fn post_message<'info>(
    ctx: CpiContext<'_, '_, '_, 'info, PostMessage<'info>>,
    batch_id: u32,
    payload: Vec<u8>,
    finality: Finality,
) -> Result<()> {
    let instruction = solana_program::instruction::Instruction {
        program_id: ctx.program_id,
        accounts: ctx.accounts.post_message_account_metas(),
        data: post_message_instruction_data(batch_id, payload, finality)?,
    };

    solana_program::program::invoke_signed(
        &instruction,
        &ToAccountInfos::to_account_infos(&ctx),
        ctx.signer_seeds,
    )
    .map_err(Into::into)
}

#[cfg(test)]
mod tests {
    use super::*;

    const POSTED_VAA_SIGNATURE_SET: Pubkey = Pubkey::new_from_array([7; 32]);
    const POSTED_VAA_EMITTER_ADDRESS: [u8; 32] = [9; 32];

    #[derive(AnchorSerialize, AnchorDeserialize, Debug, PartialEq, Eq)]
    struct TestPayload {
        amount: u64,
        flag: bool,
    }

    fn posted_vaa_account_bytes(payload: &[u8]) -> Vec<u8> {
        let mut account_bytes = b"vaa".to_vec();
        account_bytes.push(1);
        account_bytes.push(32);
        account_bytes.extend_from_slice(&0x0a0b_0c0d_u32.to_le_bytes());
        account_bytes.extend_from_slice(POSTED_VAA_SIGNATURE_SET.as_ref());
        account_bytes.extend_from_slice(&0x1112_1314_u32.to_le_bytes());
        account_bytes.extend_from_slice(&0x2122_2324_u32.to_le_bytes());
        account_bytes.extend_from_slice(&0x3132_3334_3536_3738_u64.to_le_bytes());
        account_bytes.extend_from_slice(&2u16.to_le_bytes());
        account_bytes.extend_from_slice(&POSTED_VAA_EMITTER_ADDRESS);
        account_bytes.extend_from_slice(&u32::try_from(payload.len()).unwrap().to_le_bytes());
        account_bytes.extend_from_slice(payload);
        account_bytes
    }

    #[test]
    fn mainnet_core_bridge_program_id_is_worm2zo() {
        #[cfg(feature = "mainnet")]
        assert_eq!(
            CORE_BRIDGE_PROGRAM_ID.to_string(),
            "worm2ZoG2kUd4vFXhvjh93UUH596ayRfgQ2MgjNMTth"
        );
        assert_eq!(Wormhole::id(), CORE_BRIDGE_PROGRAM_ID);
    }

    #[test]
    fn post_message_instruction_data_matches_core_bridge_layout() {
        let instruction_data =
            post_message_instruction_data(0x0102_0304, vec![0xaa, 0xbb], Finality::Finalized)
                .unwrap();
        assert_eq!(
            instruction_data,
            [1, 0x04, 0x03, 0x02, 0x01, 2, 0, 0, 0, 0xaa, 0xbb, 1]
        );

        let confirmed_instruction_data =
            post_message_instruction_data(0, vec![], Finality::Confirmed).unwrap();
        assert_eq!(confirmed_instruction_data, [1, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    }

    #[test]
    fn post_message_account_metas_match_core_bridge_order() {
        let keys: Vec<Pubkey> = (1..=9)
            .map(|seed| Pubkey::new_from_array([seed; 32]))
            .collect();
        let mut lamports: Vec<u64> = vec![0; keys.len()];
        let mut account_data: Vec<Vec<u8>> = vec![vec![]; keys.len()];
        let owner = Pubkey::default();
        let account_infos: Vec<AccountInfo> = keys
            .iter()
            .zip(lamports.iter_mut())
            .zip(account_data.iter_mut())
            .map(|((key, lamports), data)| {
                AccountInfo::new(key, false, false, lamports, data, &owner, false)
            })
            .collect();
        let post_message_accounts = PostMessage {
            config: account_infos[0].clone(),
            message: account_infos[1].clone(),
            emitter: account_infos[2].clone(),
            sequence: account_infos[3].clone(),
            payer: account_infos[4].clone(),
            fee_collector: account_infos[5].clone(),
            clock: account_infos[6].clone(),
            rent: account_infos[7].clone(),
            system_program: account_infos[8].clone(),
        };

        assert_eq!(
            post_message_accounts.post_message_account_metas(),
            vec![
                AccountMeta::new(keys[0], false),
                AccountMeta::new(keys[1], true),
                AccountMeta::new_readonly(keys[2], true),
                AccountMeta::new(keys[3], false),
                AccountMeta::new(keys[4], true),
                AccountMeta::new(keys[5], false),
                AccountMeta::new_readonly(keys[6], false),
                AccountMeta::new_readonly(keys[8], false),
                AccountMeta::new_readonly(keys[7], false),
            ]
        );
    }

    #[test]
    fn bridge_data_decodes_untagged_layout() {
        let mut account_bytes = 4u32.to_le_bytes().to_vec();
        account_bytes.extend_from_slice(&5_000u64.to_le_bytes());
        account_bytes.extend_from_slice(&86_400u32.to_le_bytes());
        account_bytes.extend_from_slice(&100u64.to_le_bytes());

        let bridge_data = BridgeData::try_deserialize(&mut account_bytes.as_slice()).unwrap();
        assert_eq!(
            bridge_data,
            BridgeData {
                guardian_set_index: 4,
                last_lamports: 5_000,
                config: BridgeConfig {
                    guardian_set_expiration_time: 86_400,
                    fee: 100,
                },
            }
        );
        assert_eq!(bridge_data.fee(), 100);
    }

    #[test]
    fn posted_vaa_decodes_meta_and_length_prefixed_payload() {
        let payload = TestPayload {
            amount: 0x4142_4344_4546_4748,
            flag: true,
        };
        let account_bytes =
            posted_vaa_account_bytes(&anchor_lang::prelude::borsh::to_vec(&payload).unwrap());

        let posted_vaa =
            PostedVaa::<TestPayload>::try_deserialize(&mut account_bytes.as_slice()).unwrap();
        assert_eq!(
            posted_vaa.meta,
            PostedVaaMeta {
                version: 1,
                finality: 32,
                timestamp: 0x0a0b_0c0d,
                signature_set: POSTED_VAA_SIGNATURE_SET,
                posted_timestamp: 0x1112_1314,
                batch_id: 0x2122_2324,
                sequence: 0x3132_3334_3536_3738,
                emitter_chain: 2,
                emitter_address: POSTED_VAA_EMITTER_ADDRESS,
            }
        );
        assert_eq!(posted_vaa.payload.0, 9);
        assert_eq!(posted_vaa.data(), &payload);
        assert_eq!(posted_vaa.emitter_chain(), 2);
        assert_eq!(posted_vaa.emitter_address(), &POSTED_VAA_EMITTER_ADDRESS);
        assert_eq!(posted_vaa.sequence(), 0x3132_3334_3536_3738);
    }

    #[test]
    fn posted_vaa_rejects_wrong_and_missing_account_tag() {
        let mut posted_message_bytes = posted_vaa_account_bytes(&[0; 9]);
        posted_message_bytes[..3].copy_from_slice(b"msg");
        assert_eq!(
            PostedVaa::<TestPayload>::try_deserialize(&mut posted_message_bytes.as_slice())
                .unwrap_err(),
            ErrorCode::AccountDiscriminatorMismatch.into()
        );

        assert_eq!(
            PostedVaa::<TestPayload>::try_deserialize(&mut b"va".as_slice()).unwrap_err(),
            ErrorCode::AccountDiscriminatorNotFound.into()
        );
    }
}
