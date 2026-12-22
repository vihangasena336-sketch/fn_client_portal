import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const SECRET_PREFIX = "enc:v1:";
const NONCE_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;
const KEY_LENGTH = 32;

function encryptionKey(): Buffer {
  const encoded = process.env.GS_EMAIL_ENCRYPTION_KEY?.trim();
  if (!encoded) {
    throw new Error("GS_EMAIL_ENCRYPTION_KEY must be configured to read or write email credentials.");
  }

  const key = Buffer.from(encoded, "base64");
  if (key.length !== KEY_LENGTH || key.toString("base64") !== encoded) {
    throw new Error("GS_EMAIL_ENCRYPTION_KEY must be a base64-encoded 32-byte key.");
  }
  return key;
}

export function isEncryptedSecret(value: string): boolean {
  return value.startsWith("enc:");
}

export function encryptSecret(plaintext: string): string {
  const nonce = randomBytes(NONCE_LENGTH);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), nonce);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const payload = Buffer.concat([nonce, cipher.getAuthTag(), ciphertext]).toString("base64");
  return `${SECRET_PREFIX}${payload}`;
}

export function decryptSecret(encoded: string): string {
  if (!encoded.startsWith(SECRET_PREFIX)) {
    throw new Error("An unencrypted email credential was found; run the credential-encryption migration first.");
  }

  const payload = Buffer.from(encoded.slice(SECRET_PREFIX.length), "base64");
  if (payload.length < NONCE_LENGTH + AUTH_TAG_LENGTH) {
    throw new Error("The encrypted email credential has an invalid format.");
  }

  const nonce = payload.subarray(0, NONCE_LENGTH);
  const authTag = payload.subarray(NONCE_LENGTH, NONCE_LENGTH + AUTH_TAG_LENGTH);
  const ciphertext = payload.subarray(NONCE_LENGTH + AUTH_TAG_LENGTH);
  const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), nonce);
  decipher.setAuthTag(authTag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
}
