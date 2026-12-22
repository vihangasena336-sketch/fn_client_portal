import assert from "node:assert/strict";
import test from "node:test";
import { hashPassword, verifyPassword } from "../src/shared/services/password.service.js";

test("password hashes verify only the original password", async () => {
  const hash = await hashPassword("correct horse battery staple");

  assert.notEqual(hash, "correct horse battery staple");
  assert.equal(await verifyPassword("correct horse battery staple", hash), true);
  assert.equal(await verifyPassword("incorrect password", hash), false);
});

test("password verifier rejects malformed stored hashes", async () => {
  assert.equal(await verifyPassword("password", "not-a-scrypt-hash"), false);
});
