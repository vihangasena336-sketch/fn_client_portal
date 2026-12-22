import assert from "node:assert/strict";
import test from "node:test";
import {
  decryptSecret,
  encryptSecret,
  isEncryptedSecret
} from "../src/shared/services/secret-encryption.service.js";

test("SMTP secrets are encrypted with authenticated encryption and can be decrypted", () => {
  const previousKey = process.env.GS_EMAIL_ENCRYPTION_KEY;
  process.env.GS_EMAIL_ENCRYPTION_KEY = Buffer.alloc(32, 7).toString("base64");

  try {
    const plaintext = "smtp-password-value";
    const encrypted = encryptSecret(plaintext);

    assert.notEqual(encrypted, plaintext);
    assert.equal(isEncryptedSecret(encrypted), true);
    assert.equal(decryptSecret(encrypted), plaintext);
    assert.notEqual(encryptSecret(plaintext), encrypted);

    const payload = encrypted.slice("enc:v1:".length).split("");
    payload[8] = payload[8] === "A" ? "B" : "A";
    assert.throws(() => decryptSecret(`enc:v1:${payload.join("")}`));
  } finally {
    if (previousKey === undefined) delete process.env.GS_EMAIL_ENCRYPTION_KEY;
    else process.env.GS_EMAIL_ENCRYPTION_KEY = previousKey;
  }
});

test("plaintext secrets are rejected instead of silently returned", () => {
  assert.equal(isEncryptedSecret("plain-secret"), false);
  assert.throws(() => decryptSecret("plain-secret"), /unencrypted email credential/);
});
