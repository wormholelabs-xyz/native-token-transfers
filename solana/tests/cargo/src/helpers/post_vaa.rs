use crate::common::submit::ProgramTestContext;
use crate::sdk::vaa::{Address, Vaa};
use crate::solana_types::pubkey::Pubkey;
use anchor_lang::AnchorSerialize;
use std::sync::atomic::AtomicU64;

cfg_if! {
    if #[cfg(feature = "shim")] {
        use crate::sdk::{transceivers::accounts::NTTTransceiver,
            instructions::post_vaa::{
                get_guardian_signature, post_signatures, GUARDIAN_INDEX, GUARDIAN_SET_INDEX,
            }
        };
        use crate::solana_types::{signature::Keypair, signer::Signer};

        pub fn post_vaa_helper<A: AnchorSerialize + Clone>(
            ntt_transceiver: &NTTTransceiver,
            emitter_chain: u16,
            emitter_address: Address,
            msg: A,
            ctx: &mut ProgramTestContext,
        ) -> (Pubkey, u32, Vec<u8>) {
            static I: AtomicU64 = AtomicU64::new(0);

            let sequence = I.fetch_add(1, std::sync::atomic::Ordering::Acquire);

            let mut vaa = Vaa {
                version: 1,
                guardian_set_index: GUARDIAN_SET_INDEX,
                signatures: vec![],
                timestamp: 123232,
                nonce: 0,
                emitter_chain,
                emitter_address,
                sequence,
                consistency_level: 0,
                payload: msg,
            };
            vaa.signatures
                .push(get_guardian_signature(vaa.clone(), GUARDIAN_INDEX));

            let guardian_signatures = Keypair::new();
            post_signatures(ntt_transceiver, ctx, &guardian_signatures, &vaa);

            (
                guardian_signatures.pubkey(),
                GUARDIAN_SET_INDEX,
                vaa_body(&vaa),
            )
        }

        fn vaa_body<A: AnchorSerialize + Clone>(vaa: &Vaa<A>) -> Vec<u8> {
            vaa.body_bytes()
        }
    } else {
        use crate::sdk::{instructions::post_vaa::post_vaa, accounts::NTT};

        pub fn post_vaa_helper<A: AnchorSerialize + Clone>(
            ntt: &NTT,
            emitter_chain: u16,
            emitter_address: Address,
            msg: A,
            ctx: &mut ProgramTestContext,
        ) -> Pubkey {
            static I: AtomicU64 = AtomicU64::new(0);

            let sequence = I.fetch_add(1, std::sync::atomic::Ordering::Acquire);

            let vaa = Vaa {
                version: 1,
                guardian_set_index: 0,
                signatures: vec![],
                timestamp: 123232,
                nonce: 0,
                emitter_chain,
                emitter_address,
                sequence,
                consistency_level: 0,
                payload: msg,
            };

            post_vaa(&ntt.wormhole(), ctx, vaa)
        }
    }
}
