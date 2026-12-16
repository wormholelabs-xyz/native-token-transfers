use anchor_lang::{prelude::Pubkey, AccountDeserialize};

use crate::common::submit::ProgramTestContext;

pub trait GetAccountDataAnchor {
    fn get_account_data_anchor<T: AccountDeserialize>(&mut self, pubkey: Pubkey) -> T;

    fn get_account_data_anchor_unchecked<T: AccountDeserialize>(&mut self, pubkey: Pubkey) -> T;
}

impl GetAccountDataAnchor for ProgramTestContext {
    fn get_account_data_anchor<T: AccountDeserialize>(&mut self, pubkey: Pubkey) -> T {
        let account = self.banks_client.get_account(pubkey).unwrap();
        T::try_deserialize(&mut account.data.as_ref()).unwrap()
    }

    fn get_account_data_anchor_unchecked<T: AccountDeserialize>(&mut self, pubkey: Pubkey) -> T {
        let account = self.banks_client.get_account(pubkey).unwrap();
        T::try_deserialize_unchecked(&mut account.data.as_ref()).unwrap()
    }
}
