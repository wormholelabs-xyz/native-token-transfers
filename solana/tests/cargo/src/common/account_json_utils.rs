use anchor_lang::prelude::Pubkey;
use base64::Engine;
use litesvm::LiteSVM;
use serde::Deserialize;
use std::{io::Error, str::FromStr};

#[derive(Deserialize, Debug)]
#[serde(rename_all = "camelCase")]
struct JsonAccount {
    pubkey: String,
    account: JsonAccountState,
}

#[derive(Deserialize, Debug)]
#[serde(rename_all = "camelCase")]
struct JsonAccountState {
    lamports: u64,
    data: (String, String),
    owner: String,
    executable: bool,
    rent_epoch: u64,
}

fn invalid_data(message: String) -> Error {
    Error::new(std::io::ErrorKind::InvalidData, message)
}

/// Adds an account from a `solana account --output json` dump.
pub fn add_account_from_json_dump(svm: &mut LiteSVM, path: &str) -> Result<Pubkey, Error> {
    let dump = serde_json::from_str::<JsonAccount>(&std::fs::read_to_string(path)?)?;
    let (base64_data, encoding) = dump.account.data;
    if encoding != "base64" {
        return Err(invalid_data(format!(
            "{path}: expected base64 account data"
        )));
    }
    let address = Pubkey::from_str(&dump.pubkey)
        .map_err(|parse_error| invalid_data(format!("{path}: pubkey: {parse_error}")))?;
    let owner = Pubkey::from_str(&dump.account.owner)
        .map_err(|parse_error| invalid_data(format!("{path}: owner: {parse_error}")))?;
    let data = base64::engine::general_purpose::STANDARD
        .decode(base64_data.as_bytes())
        .map_err(|decode_error| invalid_data(format!("{path}: base64: {decode_error}")))?;
    svm.set_account(
        address,
        solana_account::Account {
            lamports: dump.account.lamports,
            data,
            owner,
            executable: dump.account.executable,
            rent_epoch: dump.account.rent_epoch,
        },
    )
    .map_err(|set_error| invalid_data(format!("{path}: {set_error}")))?;
    Ok(address)
}
