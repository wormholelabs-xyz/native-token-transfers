//! Wire parity with the committed Anchor 0.29 IDL: instruction and account discriminators,
//! Borsh layouts of arguments and accounts, and error codes.

use anchor_lang::{
    prelude::{borsh, AnchorDeserialize},
    AccountDeserialize, AccountSerialize, InstructionData,
};
use example_native_token_transfers::{error::NTTError, instruction};
use serde_json::Value;
use std::collections::BTreeMap;

const COMMITTED_IDL_JSON: &str =
    include_str!("../../../ts/idl/3_0_0/json/example_native_token_transfers.json");
const SAMPLE_SEEDS: [u64; 3] = [1, 2, 3];

struct CommittedIdl {
    idl: Value,
    type_definitions: BTreeMap<String, Value>,
}

impl CommittedIdl {
    fn load() -> Self {
        let idl: Value = serde_json::from_str(COMMITTED_IDL_JSON).unwrap();
        let type_definitions = idl["types"]
            .as_array()
            .unwrap()
            .iter()
            .chain(idl["accounts"].as_array().unwrap())
            .map(|type_definition| {
                (
                    type_definition["name"].as_str().unwrap().to_owned(),
                    type_definition["type"].clone(),
                )
            })
            .collect();
        Self {
            idl,
            type_definitions,
        }
    }

    fn named_entries(&self, section: &str) -> Vec<Value> {
        self.idl[section].as_array().unwrap().clone()
    }

    fn entry(&self, section: &str, name: &str) -> Value {
        self.named_entries(section)
            .into_iter()
            .find(|entry| entry["name"] == name)
            .ok_or_else(|| format!("{section} entry {name} in committed IDL"))
            .unwrap()
    }
}

/// Deterministic Borsh sample bytes for an IDL type.
struct IdlSampleEncoder<'idl> {
    committed_idl: &'idl CommittedIdl,
    sample_counter: u64,
}

impl IdlSampleEncoder<'_> {
    fn next_sample_value(&mut self) -> u64 {
        self.sample_counter = self
            .sample_counter
            .wrapping_mul(6_364_136_223_846_793_005)
            .wrapping_add(1_442_695_040_888_963_407);
        self.sample_counter >> 11
    }

    fn encode_type(&mut self, idl_type: &Value, encoded: &mut Vec<u8>) {
        if let Some(primitive_name) = idl_type.as_str() {
            self.encode_primitive(primitive_name, encoded);
            return;
        }
        let type_object = idl_type.as_object().unwrap();
        if let Some(defined_name) = type_object.get("defined") {
            let type_definition =
                self.committed_idl.type_definitions[defined_name.as_str().unwrap()].clone();
            self.encode_type_definition(&type_definition, encoded);
        } else if let Some(option_inner) = type_object.get("option") {
            let is_some = self.next_sample_value().is_multiple_of(2);
            encoded.push(u8::from(is_some));
            if is_some {
                self.encode_type(option_inner, encoded);
            }
        } else {
            let array_spec = type_object
                .get("array")
                .ok_or_else(|| format!("unsupported IDL type {idl_type}"))
                .unwrap();
            let element_count = array_spec[1].as_u64().unwrap();
            for _ in 0..element_count {
                self.encode_type(&array_spec[0], encoded);
            }
        }
    }

    fn encode_type_definition(&mut self, type_definition: &Value, encoded: &mut Vec<u8>) {
        match type_definition["kind"].as_str().unwrap() {
            "struct" => {
                for field in type_definition["fields"].as_array().unwrap() {
                    self.encode_type(&field["type"], encoded);
                }
            }
            kind => {
                assert_eq!(kind, "enum", "unsupported IDL type kind");
                let variants = type_definition["variants"].as_array().unwrap();
                let variant_index = self.next_sample_value() % variants.len() as u64;
                encoded.push(u8::try_from(variant_index).unwrap());
                let variant = &variants[usize::try_from(variant_index).unwrap()];
                for variant_field in variant["fields"].as_array().into_iter().flatten() {
                    let variant_field_type = variant_field.get("type").unwrap_or(variant_field);
                    self.encode_type(variant_field_type, encoded);
                }
            }
        }
    }

    fn encode_primitive(&mut self, primitive_name: &str, encoded: &mut Vec<u8>) {
        let sample_bytes = self.next_sample_value().to_le_bytes();
        match primitive_name {
            "bool" => encoded.push(u8::from(sample_bytes[0] % 2 == 1)),
            "u8" => encoded.push(sample_bytes[0]),
            "u16" => encoded.extend_from_slice(&sample_bytes[..2]),
            "u32" => encoded.extend_from_slice(&sample_bytes[..4]),
            "u64" | "i64" => encoded.extend_from_slice(&sample_bytes),
            "u128" => {
                encoded.extend_from_slice(&sample_bytes);
                encoded.extend_from_slice(&self.next_sample_value().to_le_bytes());
            }
            primitive_name => {
                assert_eq!(primitive_name, "publicKey", "unsupported IDL primitive");
                for _ in 0..4 {
                    encoded.extend_from_slice(&self.next_sample_value().to_le_bytes());
                }
            }
        }
    }
}

fn anchor_discriminator(namespace: &str, name: &str) -> [u8; 8] {
    solana_sha256_hasher::hash(format!("{namespace}:{name}").as_bytes()).to_bytes()[..8]
        .try_into()
        .unwrap()
}

fn snake_case(camel_case_name: &str) -> String {
    let mut snake_case_name = String::new();
    for character in camel_case_name.chars() {
        if character.is_ascii_uppercase() {
            snake_case_name.push('_');
            snake_case_name.push(character.to_ascii_lowercase());
        } else {
            snake_case_name.push(character);
        }
    }
    snake_case_name
}

fn idl_instruction_sample_data(
    committed_idl: &CommittedIdl,
    idl_instruction_name: &str,
    seed: u64,
) -> Vec<u8> {
    let idl_instruction = committed_idl.entry("instructions", idl_instruction_name);
    let mut instruction_data =
        anchor_discriminator("global", &snake_case(idl_instruction_name)).to_vec();
    let mut encoder = IdlSampleEncoder {
        committed_idl,
        sample_counter: seed,
    };
    for argument in idl_instruction["args"].as_array().unwrap() {
        encoder.encode_type(&argument["type"], &mut instruction_data);
    }
    instruction_data
}

fn idl_account_sample_data(committed_idl: &CommittedIdl, account_name: &str, seed: u64) -> Vec<u8> {
    let mut account_data = anchor_discriminator("account", account_name).to_vec();
    let mut encoder = IdlSampleEncoder {
        committed_idl,
        sample_counter: seed,
    };
    encoder.encode_type_definition(
        &committed_idl.type_definitions[account_name],
        &mut account_data,
    );
    account_data
}

fn check_instruction_round_trips<I: AnchorDeserialize + InstructionData>(
    committed_idl: &CommittedIdl,
    idl_instruction_name: &str,
) {
    for seed in SAMPLE_SEEDS {
        let idl_instruction_data =
            idl_instruction_sample_data(committed_idl, idl_instruction_name, seed);
        let mut argument_bytes = &idl_instruction_data[8..];
        let decoded_instruction = I::deserialize(&mut argument_bytes)
            .map_err(|error| format!("{idl_instruction_name} decode: {error}"))
            .unwrap();
        assert!(
            argument_bytes.is_empty(),
            "{idl_instruction_name}: {} argument bytes left after decode",
            argument_bytes.len()
        );
        assert_eq!(
            decoded_instruction.data(),
            idl_instruction_data,
            "{idl_instruction_name} seed {seed}"
        );
    }
}

fn check_account_round_trips<A: AccountDeserialize + AccountSerialize>(
    committed_idl: &CommittedIdl,
    account_name: &str,
) {
    for seed in SAMPLE_SEEDS {
        let idl_account_data = idl_account_sample_data(committed_idl, account_name, seed);
        let decoded_account = A::try_deserialize(&mut idl_account_data.as_slice())
            .map_err(|error| format!("{account_name} decode: {error}"))
            .unwrap();
        let mut reencoded_account_data = Vec::new();
        decoded_account
            .try_serialize(&mut reencoded_account_data)
            .unwrap();
        assert_eq!(
            reencoded_account_data, idl_account_data,
            "{account_name} seed {seed}"
        );
    }
}

macro_rules! check_all_instructions {
    ($committed_idl:expr, $($idl_name:literal => $instruction_type:ty),+ $(,)?) => {{
        let checked_instruction_names = vec![$($idl_name),+];
        $(check_instruction_round_trips::<$instruction_type>($committed_idl, $idl_name);)+
        checked_instruction_names
    }};
}

#[test]
fn instructions_match_committed_idl_discriminators_and_argument_layouts() {
    let committed_idl = CommittedIdl::load();
    let checked_instruction_names = check_all_instructions!(
        &committed_idl,
        "initialize" => instruction::Initialize,
        "initializeLut" => instruction::InitializeLut,
        "version" => instruction::Version,
        "transferBurn" => instruction::TransferBurn,
        "transferLock" => instruction::TransferLock,
        "redeem" => instruction::Redeem,
        "releaseInboundMint" => instruction::ReleaseInboundMint,
        "releaseInboundUnlock" => instruction::ReleaseInboundUnlock,
        "transferOwnership" => instruction::TransferOwnership,
        "transferOwnershipOneStepUnchecked" => instruction::TransferOwnershipOneStepUnchecked,
        "claimOwnership" => instruction::ClaimOwnership,
        "acceptTokenAuthority" => instruction::AcceptTokenAuthority,
        "acceptTokenAuthorityFromMultisig" => instruction::AcceptTokenAuthorityFromMultisig,
        "setTokenAuthorityOneStepUnchecked" => instruction::SetTokenAuthorityOneStepUnchecked,
        "setTokenAuthority" => instruction::SetTokenAuthority,
        "revertTokenAuthority" => instruction::RevertTokenAuthority,
        "claimTokenAuthority" => instruction::ClaimTokenAuthority,
        "claimTokenAuthorityToMultisig" => instruction::ClaimTokenAuthorityToMultisig,
        "setPaused" => instruction::SetPaused,
        "setPeer" => instruction::SetPeer,
        "registerTransceiver" => instruction::RegisterTransceiver,
        "deregisterTransceiver" => instruction::DeregisterTransceiver,
        "setOutboundLimit" => instruction::SetOutboundLimit,
        "setInboundLimit" => instruction::SetInboundLimit,
        "markOutboxItemAsReleased" => instruction::MarkOutboxItemAsReleased,
        "setThreshold" => instruction::SetThreshold,
        "setWormholePeer" => instruction::SetWormholePeer,
        "receiveWormholeMessage" => instruction::ReceiveWormholeMessage,
        "releaseWormholeOutbound" => instruction::ReleaseWormholeOutbound,
        "broadcastWormholeId" => instruction::BroadcastWormholeId,
        "broadcastWormholePeer" => instruction::BroadcastWormholePeer,
    );
    let idl_instruction_names: Vec<String> = committed_idl
        .named_entries("instructions")
        .iter()
        .map(|idl_instruction| idl_instruction["name"].as_str().unwrap().to_owned())
        .collect();
    assert_eq!(idl_instruction_names, checked_instruction_names);
}

#[test]
fn accounts_match_committed_idl_discriminators_and_layouts() {
    use example_native_token_transfers::{
        config::Config,
        instructions::LUT,
        peer::NttManagerPeer,
        pending_token_authority::PendingTokenAuthority,
        queue::{
            inbox::{InboxItem, InboxRateLimit},
            outbox::{OutboxItem, OutboxRateLimit},
        },
        registered_transceiver::RegisteredTransceiver,
        transceivers::accounts::peer::TransceiverPeer,
    };

    let committed_idl = CommittedIdl::load();
    check_account_round_trips::<Config>(&committed_idl, "Config");
    check_account_round_trips::<LUT>(&committed_idl, "LUT");
    check_account_round_trips::<NttManagerPeer>(&committed_idl, "NttManagerPeer");
    check_account_round_trips::<PendingTokenAuthority>(&committed_idl, "PendingTokenAuthority");
    check_account_round_trips::<InboxItem>(&committed_idl, "InboxItem");
    check_account_round_trips::<InboxRateLimit>(&committed_idl, "InboxRateLimit");
    check_account_round_trips::<OutboxItem>(&committed_idl, "OutboxItem");
    check_account_round_trips::<OutboxRateLimit>(&committed_idl, "OutboxRateLimit");
    check_account_round_trips::<RegisteredTransceiver>(&committed_idl, "RegisteredTransceiver");
    check_account_round_trips::<TransceiverPeer>(&committed_idl, "TransceiverPeer");

    let mut bridge_data_encoder = IdlSampleEncoder {
        committed_idl: &committed_idl,
        sample_counter: SAMPLE_SEEDS[0],
    };
    let mut idl_bridge_data = Vec::new();
    bridge_data_encoder.encode_type_definition(
        &committed_idl.type_definitions["BridgeData"],
        &mut idl_bridge_data,
    );
    let bridge_data = wormhole_core_bridge_interface::BridgeData::try_deserialize(
        &mut idl_bridge_data.as_slice(),
    )
    .unwrap();
    assert_eq!(borsh::to_vec(&bridge_data).unwrap(), idl_bridge_data);
}

macro_rules! ntt_error_codes {
    ($($error_variant:ident),+ $(,)?) => {
        vec![$((stringify!($error_variant).to_owned(), u32::from(NTTError::$error_variant), NTTError::$error_variant.to_string())),+]
    };
}

#[test]
fn errors_match_committed_idl_names_and_codes() {
    let committed_idl = CommittedIdl::load();
    let idl_errors: Vec<(String, u32, String)> = committed_idl
        .named_entries("errors")
        .iter()
        .map(|idl_error| {
            (
                idl_error["name"].as_str().unwrap().to_owned(),
                u32::try_from(idl_error["code"].as_u64().unwrap()).unwrap(),
                idl_error["msg"].as_str().unwrap().to_owned(),
            )
        })
        .collect();
    let program_errors = ntt_error_codes![
        CantReleaseYet,
        InvalidPendingOwner,
        InvalidChainId,
        InvalidRecipientAddress,
        InvalidTransceiverPeer,
        InvalidNttManagerPeer,
        InvalidRecipientNttManager,
        TransferAlreadyRedeemed,
        TransferCannotBeRedeemed,
        TransferNotApproved,
        MessageAlreadySent,
        InvalidMode,
        InvalidMintAuthority,
        TransferExceedsRateLimit,
        Paused,
        DisabledTransceiver,
        InvalidDeployer,
        BadAmountAfterTransfer,
        BadAmountAfterBurn,
        ZeroThreshold,
        OverflowExponent,
        OverflowScaledAmount,
        BitmapIndexOutOfBounds,
        NoRegisteredTransceivers,
        NotPaused,
        InvalidPendingTokenAuthority,
        IncorrectRentPayer,
        InvalidMultisig,
        ThresholdTooHigh,
        InvalidTransceiverProgram,
    ];
    assert_eq!(program_errors, idl_errors);
}
