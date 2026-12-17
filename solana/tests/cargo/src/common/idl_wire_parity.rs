//! Wire parity with committed Anchor 0.29 IDLs: discriminators, Borsh layouts and error codes.

use anchor_lang::{
    prelude::AnchorDeserialize, AccountDeserialize, AccountSerialize, InstructionData,
};
use serde_json::Value;
use std::collections::BTreeMap;

pub const SAMPLE_SEEDS: [u64; 3] = [1, 2, 3];

pub struct CommittedIdl {
    idl: Value,
    pub type_definitions: BTreeMap<String, Value>,
}

impl CommittedIdl {
    pub fn parse(committed_idl_json: &str) -> Self {
        let idl: Value = serde_json::from_str(committed_idl_json).unwrap();
        let type_definitions = idl["types"]
            .as_array()
            .into_iter()
            .flatten()
            .chain(idl["accounts"].as_array().into_iter().flatten())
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

    pub fn named_entries(&self, section: &str) -> Vec<Value> {
        self.idl[section].as_array().cloned().unwrap_or_default()
    }

    pub fn entry(&self, section: &str, name: &str) -> Value {
        self.named_entries(section)
            .into_iter()
            .find(|entry| entry["name"] == name)
            .ok_or_else(|| format!("{section} entry {name} in committed IDL"))
            .unwrap()
    }
}

/// Deterministic Borsh sample bytes for an IDL type.
pub struct IdlSampleEncoder<'idl> {
    pub committed_idl: &'idl CommittedIdl,
    pub sample_counter: u64,
}

impl IdlSampleEncoder<'_> {
    fn next_sample_value(&mut self) -> u64 {
        self.sample_counter = self
            .sample_counter
            .wrapping_mul(6_364_136_223_846_793_005)
            .wrapping_add(1_442_695_040_888_963_407);
        self.sample_counter >> 11
    }

    pub fn encode_type(&mut self, idl_type: &Value, encoded: &mut Vec<u8>) {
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

    pub fn encode_type_definition(&mut self, type_definition: &Value, encoded: &mut Vec<u8>) {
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
            "bytes" => {
                let byte_count = 1 + sample_bytes[0] % 4;
                encoded.extend_from_slice(&u32::from(byte_count).to_le_bytes());
                encoded.extend((0..byte_count).map(|offset| sample_bytes[1].wrapping_add(offset)));
            }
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

pub fn anchor_discriminator(namespace: &str, name: &str) -> [u8; 8] {
    solana_sha256_hasher::hash(format!("{namespace}:{name}").as_bytes()).to_bytes()[..8]
        .try_into()
        .unwrap()
}

pub fn snake_case(camel_case_name: &str) -> String {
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

pub fn idl_instruction_sample_data(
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

pub fn idl_account_sample_data(
    committed_idl: &CommittedIdl,
    account_name: &str,
    seed: u64,
) -> Vec<u8> {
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

pub fn check_instruction_round_trips<I: AnchorDeserialize + InstructionData>(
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

pub fn check_account_round_trips<A: AccountDeserialize + AccountSerialize>(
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

/// Names of the IDL section, in IDL order.
pub fn idl_entry_names(committed_idl: &CommittedIdl, section: &str) -> Vec<String> {
    committed_idl
        .named_entries(section)
        .iter()
        .map(|entry| entry["name"].as_str().unwrap().to_owned())
        .collect()
}

/// `(name, code, message)` of every IDL error, in IDL order.
pub fn idl_errors(committed_idl: &CommittedIdl) -> Vec<(String, u32, String)> {
    committed_idl
        .named_entries("errors")
        .iter()
        .map(|idl_error| {
            (
                idl_error["name"].as_str().unwrap().to_owned(),
                u32::try_from(idl_error["code"].as_u64().unwrap()).unwrap(),
                idl_error["msg"].as_str().unwrap().to_owned(),
            )
        })
        .collect()
}

#[macro_export]
macro_rules! check_all_idl_instructions {
    ($committed_idl:expr, $($idl_name:literal => $instruction_type:ty),+ $(,)?) => {{
        $($crate::common::idl_wire_parity::check_instruction_round_trips::<$instruction_type>($committed_idl, $idl_name);)+
        assert_eq!(
            $crate::common::idl_wire_parity::idl_entry_names($committed_idl, "instructions"),
            vec![$($idl_name),+]
        );
    }};
}

#[macro_export]
macro_rules! anchor_error_codes {
    ($error_enum:path, $($error_variant:ident),+ $(,)?) => {{
        use $error_enum as ErrorEnum;
        vec![$((stringify!($error_variant).to_owned(), u32::from(ErrorEnum::$error_variant), ErrorEnum::$error_variant.to_string())),+]
    }};
}
