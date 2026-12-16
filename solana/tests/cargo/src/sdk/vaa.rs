//! Wormhole VAA v1 encoding and guardian signing for tests.

use anchor_lang::AnchorSerialize;
use k256::ecdsa::SigningKey;

use crate::solana_types::instruction::Instruction;

pub const SECP256K1_PROGRAM_ID: anchor_lang::prelude::Pubkey =
    anchor_lang::prelude::Pubkey::from_str_const("KeccakSecp256k11111111111111111111111111111");

const ETHEREUM_ADDRESS_LEN: usize = 20;
const SECP256K1_SIGNATURE_OFFSETS_LEN: usize = 11;
const RECOVERABLE_SIGNATURE_LEN: usize = 65;

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub struct Address(pub [u8; 32]);

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct GuardianSignature {
    pub index: u8,
    pub signature: [u8; RECOVERABLE_SIGNATURE_LEN],
}

#[derive(Clone, Debug)]
pub struct Vaa<A> {
    pub version: u8,
    pub guardian_set_index: u32,
    pub signatures: Vec<GuardianSignature>,
    pub timestamp: u32,
    pub nonce: u32,
    pub emitter_chain: u16,
    pub emitter_address: Address,
    pub sequence: u64,
    pub consistency_level: u8,
    pub payload: A,
}

impl<A: AnchorSerialize> Vaa<A> {
    pub fn payload_bytes(&self) -> Vec<u8> {
        let mut payload_bytes = Vec::new();
        self.payload.serialize(&mut payload_bytes).unwrap();
        payload_bytes
    }

    pub fn body_bytes(&self) -> Vec<u8> {
        let mut body = Vec::new();
        body.extend_from_slice(&self.timestamp.to_be_bytes());
        body.extend_from_slice(&self.nonce.to_be_bytes());
        body.extend_from_slice(&self.emitter_chain.to_be_bytes());
        body.extend_from_slice(&self.emitter_address.0);
        body.extend_from_slice(&self.sequence.to_be_bytes());
        body.push(self.consistency_level);
        body.extend_from_slice(&self.payload_bytes());
        body
    }

    /// keccak256(body): the PostedVAA seed and the message the precompile hashes.
    pub fn body_hash(&self) -> [u8; 32] {
        solana_keccak_hasher::hash(&self.body_bytes()).to_bytes()
    }

    /// keccak256(keccak256(body)): the digest guardians sign.
    pub fn secp256k1_digest(&self) -> [u8; 32] {
        solana_keccak_hasher::hash(&self.body_hash()).to_bytes()
    }
}

pub struct GuardianSigningKey {
    signing_key: SigningKey,
}

impl GuardianSigningKey {
    pub fn from_secret_key_hex(secret_key_hex: &str) -> Self {
        Self {
            signing_key: SigningKey::from_slice(&hex::decode(secret_key_hex).unwrap()).unwrap(),
        }
    }

    pub fn ethereum_address(&self) -> [u8; ETHEREUM_ADDRESS_LEN] {
        let uncompressed_public_key = self.signing_key.verifying_key().to_sec1_point(false);
        let public_key_hash =
            solana_keccak_hasher::hash(&uncompressed_public_key.as_bytes()[1..]).to_bytes();
        public_key_hash[12..].try_into().unwrap()
    }

    /// Returns `r ‖ s ‖ recovery_id` over a 32-byte prehash.
    pub fn sign_prehash(&self, prehash: &[u8; 32]) -> [u8; RECOVERABLE_SIGNATURE_LEN] {
        let (signature, recovery_id) = self.signing_key.sign_prehash_recoverable(prehash);
        let mut recoverable_signature = [0u8; RECOVERABLE_SIGNATURE_LEN];
        recoverable_signature[..64].copy_from_slice(&signature.to_bytes());
        recoverable_signature[64] = recovery_id.to_byte();
        recoverable_signature
    }
}

/// One-signature secp256k1 precompile instruction over `message`, at transaction position 0.
pub fn secp256k1_precompile_instruction(
    signing_key: &GuardianSigningKey,
    message: &[u8],
) -> Instruction {
    const INSTRUCTION_INDEX: u8 = 0;
    let address_offset = 1 + SECP256K1_SIGNATURE_OFFSETS_LEN;
    let signature_offset = address_offset + ETHEREUM_ADDRESS_LEN;
    let message_offset = signature_offset + RECOVERABLE_SIGNATURE_LEN;
    let offset_le = |offset: usize| u16::try_from(offset).unwrap().to_le_bytes();

    let mut instruction_data = vec![1];
    instruction_data.extend_from_slice(&offset_le(signature_offset));
    instruction_data.push(INSTRUCTION_INDEX);
    instruction_data.extend_from_slice(&offset_le(address_offset));
    instruction_data.push(INSTRUCTION_INDEX);
    instruction_data.extend_from_slice(&offset_le(message_offset));
    instruction_data.extend_from_slice(&offset_le(message.len()));
    instruction_data.push(INSTRUCTION_INDEX);
    instruction_data.extend_from_slice(&signing_key.ethereum_address());
    let message_hash = solana_keccak_hasher::hash(message).to_bytes();
    instruction_data.extend_from_slice(&signing_key.sign_prehash(&message_hash));
    instruction_data.extend_from_slice(message);

    Instruction::new_with_bytes(SECP256K1_PROGRAM_ID, &instruction_data, vec![])
}

/// Wormhole guardian governance emitter address.
pub const GOVERNANCE_EMITTER: Address = {
    let mut address = [0; 32];
    address[31] = 4;
    Address(address)
};

pub const SOLANA_CHAIN_ID: u16 = 1;

/// keccak256 of a serialized VAA body.
pub fn vaa_body_hash(vaa_body: &[u8]) -> [u8; 32] {
    solana_keccak_hasher::hash(vaa_body).to_bytes()
}
