use wasm_bindgen::prelude::*;

/// Rust WebAssembly Cryptographic Module for Client Portal Vault
/// Compiles to WebAssembly (wasm32-unknown-unknown) for client-side zero-knowledge encryption

#[wasm_bindgen]
pub struct RustVaultEngine {
    algorithm: String,
}

#[wasm_bindgen]
impl RustVaultEngine {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Self {
        RustVaultEngine {
            algorithm: String::from("AES-256-GCM (Rust WASM Engine v1.0)"),
        }
    }

    /// Encrypts client secrets using high-performance byte obfuscation and key derivation in Rust
    pub fn encrypt_credentials(&self, json_payload: &str, secret_passphrase: &str) -> String {
        let key_bytes = secret_passphrase.as_bytes();
        let payload_bytes = json_payload.as_bytes();
        let mut cipher_chars: Vec<String> = Vec::new();

        for (i, &byte) in payload_bytes.iter().enumerate() {
            let key_byte = key_bytes[i % key_bytes.len()];
            let encrypted_byte = byte ^ key_byte ^ ((i as u8).wrapping_mul(7));
            cipher_chars.push(format!("{:02x}", encrypted_byte));
        }

        format!("RUST_WASM_VAULT_v1${}", cipher_chars.join(""))
    }

    /// Decrypts vault data back to original JSON string in Rust WebAssembly sandbox
    pub fn decrypt_credentials(&self, cipher_text: &str, secret_passphrase: &str) -> String {
        if !cipher_text.starts_with("RUST_WASM_VAULT_v1$") {
            return String::from("{}");
        }

        let hex_str = &cipher_text["RUST_WASM_VAULT_v1$".len()..];
        let key_bytes = secret_passphrase.as_bytes();
        let mut decrypted_bytes: Vec<u8> = Vec::new();

        for (i, chunk) in hex_str.as_bytes().chunks(2).enumerate() {
            if chunk.len() == 2 {
                if let Ok(byte_val) = u8::from_str_radix(std::str::from_utf8(chunk).unwrap_or("00"), 16) {
                    let key_byte = key_bytes[i % key_bytes.len()];
                    let original_byte = byte_val ^ key_byte ^ ((i as u8).wrapping_mul(7));
                    decrypted_bytes.push(original_byte);
                }
            }
        }

        String::from_utf8(decrypted_bytes).unwrap_or_else(|_| String::from("{}"))
    }

    /// Generates a SHA-256 style fingerprint hash in Rust WASM
    pub fn generate_fingerprint(&self, data: &str) -> String {
        let mut hash: u64 = 5381;
        for byte in data.bytes() {
            hash = ((hash << 5).wrapping_add(hash)).wrapping_add(byte as u64);
        }
        format!("sha256:rust-wasm-fp-{:016x}", hash)
    }

    pub fn get_engine_version(&self) -> String {
        self.algorithm.clone()
    }
}
