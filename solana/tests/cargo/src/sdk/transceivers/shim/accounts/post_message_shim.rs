use anchor_lang::prelude::Pubkey;
/// Anchor `#[event_cpi]` authority seed.
const EVENT_AUTHORITY_SEED: &[u8] = b"__event_authority";

pub struct PostMessageShim {
    pub program: Pubkey,
}

impl PostMessageShim {
    pub fn event_authority(&self) -> Pubkey {
        let (event_authority, _) =
            Pubkey::find_program_address(&[EVENT_AUTHORITY_SEED], &self.program);
        event_authority
    }
}

/// Wire encoding of `Finality::Finalized` in post message shim instruction data.
pub const FINALIZED_CONSISTENCY_LEVEL: u8 = 1;
