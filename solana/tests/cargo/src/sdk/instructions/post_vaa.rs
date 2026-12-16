//! Posts VAAs through the core bridge: secp256k1 precompile, `verify_signatures`, `post_vaa`.

use anchor_lang::prelude::*;

use crate::{
    common::submit::{ProgramTestContext, Submittable},
    sdk::{
        accounts::Wormhole,
        vaa::{secp256k1_precompile_instruction, GuardianSignature, GuardianSigningKey, Vaa},
    },
    solana_types::{
        instruction::{AccountMeta, Instruction},
        signature::Keypair,
        signer::Signer,
        system_program, sysvar,
        transaction::Transaction,
    },
};

// NOTE: assuming guardian set index 0 which has a single guardian (who is always the signer)
pub const GUARDIAN_SET_INDEX: u32 = 0;
pub const GUARDIAN_INDEX: u8 = 0;

pub const MAX_LEN_GUARDIAN_KEYS: usize = 19;

pub const GUARDIAN_SECRET_KEY: &str =
    "cfb12303a19cde580bb4dd771639b0d26bc68353645571a8cff516ab2ee113a0";

const VERIFY_SIGNATURES_INSTRUCTION_TAG: u8 = 7;
const POST_VAA_INSTRUCTION_TAG: u8 = 2;

pub struct VerifySignatures {
    pub payer: Pubkey,
    pub signature_set: Pubkey,
}

pub fn post_vaa<A: AnchorSerialize + Clone>(
    wh: &Wormhole,
    ctx: &mut ProgramTestContext,
    vaa: Vaa<A>,
) -> Pubkey {
    let signature_set = Keypair::new();

    let (verify_tx, post_ix, posted_vaa) = verify_signatures(
        wh,
        VerifySignatures {
            payer: ctx.payer.pubkey(),
            signature_set: signature_set.pubkey(),
        },
        vaa,
    );

    verify_tx
        .submit_with_signers(&[&signature_set], ctx)
        .unwrap();

    post_ix.submit(ctx).unwrap();

    posted_vaa
}

fn verify_signatures<A: AnchorSerialize + Clone>(
    wh: &Wormhole,
    accounts: VerifySignatures,
    vaa: Vaa<A>,
) -> (Transaction, Instruction, Pubkey) {
    let mut signers: [i8; MAX_LEN_GUARDIAN_KEYS] = [-1; MAX_LEN_GUARDIAN_KEYS];
    signers[0] = 0;

    let guardian_signing_key = GuardianSigningKey::from_secret_key_hex(GUARDIAN_SECRET_KEY);
    let body_hash = vaa.body_hash();
    let secp_ix = secp256k1_precompile_instruction(&guardian_signing_key, &body_hash);

    let mut verify_signatures_data = vec![VERIFY_SIGNATURES_INSTRUCTION_TAG];
    verify_signatures_data.extend(signers.map(i8::to_le_bytes).concat());
    let verify_sigs_ix = Instruction {
        program_id: wh.program,
        accounts: vec![
            AccountMeta::new(accounts.payer, true),
            AccountMeta::new_readonly(wh.guardian_set(GUARDIAN_SET_INDEX), false),
            AccountMeta::new(accounts.signature_set, true),
            AccountMeta::new_readonly(sysvar::instructions::id(), false),
            AccountMeta::new_readonly(sysvar::rent::id(), false),
            AccountMeta::new_readonly(system_program::id(), false),
        ],
        data: verify_signatures_data,
    };

    let posted_vaa = wh.posted_vaa(&body_hash);

    let mut post_vaa_data = vec![POST_VAA_INSTRUCTION_TAG, vaa.version];
    post_vaa_data.extend_from_slice(&vaa.guardian_set_index.to_le_bytes());
    post_vaa_data.extend_from_slice(&vaa.timestamp.to_le_bytes());
    post_vaa_data.extend_from_slice(&vaa.nonce.to_le_bytes());
    post_vaa_data.extend_from_slice(&vaa.emitter_chain.to_le_bytes());
    post_vaa_data.extend_from_slice(&vaa.emitter_address.0);
    post_vaa_data.extend_from_slice(&vaa.sequence.to_le_bytes());
    post_vaa_data.push(vaa.consistency_level);
    let payload = vaa.payload_bytes();
    post_vaa_data.extend_from_slice(&u32::try_from(payload.len()).unwrap().to_le_bytes());
    post_vaa_data.extend_from_slice(&payload);

    let post_vaa_ix = Instruction {
        program_id: wh.program,
        accounts: vec![
            AccountMeta::new_readonly(wh.guardian_set(GUARDIAN_SET_INDEX), false),
            AccountMeta::new_readonly(wh.bridge(), false),
            AccountMeta::new_readonly(accounts.signature_set, false),
            AccountMeta::new(posted_vaa, false),
            AccountMeta::new(accounts.payer, true),
            AccountMeta::new_readonly(sysvar::clock::id(), false),
            AccountMeta::new_readonly(sysvar::rent::id(), false),
            AccountMeta::new_readonly(system_program::id(), false),
        ],
        data: post_vaa_data,
    };

    // TODO: for some reason submitting the verification in the same ix as the
    // post vaa does not seem to work. why?
    (
        Transaction::new_with_payer(&[secp_ix, verify_sigs_ix], Some(&accounts.payer)),
        post_vaa_ix,
        posted_vaa,
    )
}

pub fn get_guardian_signature<A: AnchorSerialize + Clone>(
    vaa: Vaa<A>,
    index: u8,
) -> GuardianSignature {
    let guardian_signing_key = GuardianSigningKey::from_secret_key_hex(GUARDIAN_SECRET_KEY);
    GuardianSignature {
        index,
        signature: guardian_signing_key.sign_prehash(&vaa.secp256k1_digest()),
    }
}

cfg_if! {
    if #[cfg(feature = "shim")] {
        use crate::sdk::transceivers::accounts::NTTTransceiver;

        /// `sha256("global:post_signatures")[..8]`
        const POST_SIGNATURES_DISCRIMINATOR: [u8; 8] = [138, 2, 53, 166, 45, 77, 137, 51];
        /// `sha256("global:close_signatures")[..8]`
        const CLOSE_SIGNATURES_DISCRIMINATOR: [u8; 8] = [192, 65, 63, 117, 213, 138, 179, 190];

        pub fn post_signatures<A: AnchorSerialize + Clone>(
            ntt_transceiver: &NTTTransceiver,
            ctx: &mut ProgramTestContext,
            guardian_signatures: &Keypair,
            vaa: &Vaa<A>,
        ) {
            let mut instruction_data = POST_SIGNATURES_DISCRIMINATOR.to_vec();
            instruction_data.extend_from_slice(&vaa.guardian_set_index.to_le_bytes());
            instruction_data.push(u8::try_from(vaa.signatures.len()).unwrap());
            instruction_data
                .extend_from_slice(&u32::try_from(vaa.signatures.len()).unwrap().to_le_bytes());
            for guardian_signature in &vaa.signatures {
                instruction_data.push(guardian_signature.index);
                instruction_data.extend_from_slice(&guardian_signature.signature);
            }
            Instruction {
                program_id: ntt_transceiver.verify_vaa_shim_shim(),
                accounts: vec![
                    AccountMeta::new(ctx.payer.pubkey(), true),
                    AccountMeta::new(guardian_signatures.pubkey(), true),
                    AccountMeta::new_readonly(system_program::id(), false),
                ],
                data: instruction_data,
            }
            .submit_with_signers(&[guardian_signatures], ctx)
            .unwrap();
        }

        pub fn close_signatures(
            ntt_transceiver: &NTTTransceiver,
            ctx: &mut ProgramTestContext,
            guardian_signatures: &Pubkey,
        ) {
            Instruction {
                program_id: ntt_transceiver.verify_vaa_shim_shim(),
                accounts: vec![
                    AccountMeta::new(*guardian_signatures, false),
                    AccountMeta::new(ctx.payer.pubkey(), true),
                ],
                data: CLOSE_SIGNATURES_DISCRIMINATOR.to_vec(),
            }
            .submit(ctx)
            .unwrap();
        }
    }
}
