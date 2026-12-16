//! Solana types under their `solana_sdk` and `solana_program` paths, for the LiteSVM tests.

pub mod bpf_loader_upgradeable {
    pub use anchor_lang::solana_program::bpf_loader_upgradeable::*;
}

pub mod clock {
    pub use anchor_lang::prelude::Clock;
}

pub mod hash {
    pub use solana_message::Hash;
}

pub mod instruction {
    pub use anchor_lang::solana_program::instruction::{
        error::InstructionError, AccountMeta, Instruction,
    };
}

pub mod pubkey {
    pub use anchor_lang::prelude::Pubkey;
}

pub mod rent {
    pub use anchor_lang::prelude::Rent;
}

pub mod signature {
    pub use solana_keypair::Keypair;
}

pub mod signer {
    pub use solana_signer::Signer;
}

pub mod signers {
    pub use solana_signer::signers::Signers;
}

pub mod system_instruction {
    pub use anchor_lang::solana_program::system_instruction::*;
}

pub mod system_program {
    pub use anchor_lang::solana_program::system_program::*;
}

pub mod sysvar {
    use anchor_lang::prelude::Pubkey;

    pub mod clock {
        pub const ID: super::Pubkey =
            super::Pubkey::from_str_const("SysvarC1ock11111111111111111111111111111111");
        pub fn id() -> super::Pubkey {
            ID
        }
    }

    pub mod rent {
        pub const ID: super::Pubkey =
            super::Pubkey::from_str_const("SysvarRent111111111111111111111111111111111");
        pub fn id() -> super::Pubkey {
            ID
        }
    }

    pub mod instructions {
        pub const ID: super::Pubkey =
            super::Pubkey::from_str_const("Sysvar1nstructions1111111111111111111111111");
        pub fn id() -> super::Pubkey {
            ID
        }
    }
}

pub mod transaction {
    pub use solana_transaction::Transaction;
    pub use solana_transaction_error::TransactionError;
}

pub mod account {
    pub use solana_account::Account;
}

pub mod system_error {
    /// `SystemError::AccountAlreadyInUse`
    pub const ACCOUNT_ALREADY_IN_USE: u32 = 0;
}
