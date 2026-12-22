import assert from "node:assert/strict";
import test from "node:test";
import { parseAdminLoginIdentifier } from "../src/modules/auth/admin-login-input.js";
import { HttpError } from "../src/shared/errors/http-error.js";

test("admin login accepts usernames and basic email addresses", () => {
  assert.equal(parseAdminLoginIdentifier("Admin.User"), "admin.user");
  assert.equal(parseAdminLoginIdentifier("Admin@FortuneNext.com"), "admin@fortunenext.com");
});

test("admin login rejects malformed email-like identifiers", () => {
  for (const identifier of ["admin@", "@example.com", "admin@example", "admin @example.com"]) {
    assert.throws(
      () => parseAdminLoginIdentifier(identifier),
      (error: unknown) => error instanceof HttpError && error.statusCode === 400
    );
  }
});
