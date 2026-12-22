import assert from "node:assert/strict";
import test from "node:test";

const previousEncryptionKey = process.env.GS_EMAIL_ENCRYPTION_KEY;
process.env.GS_EMAIL_ENCRYPTION_KEY = Buffer.alloc(32, 8).toString("base64");
const { isSessionUserScopeValid } = await import("../src/shared/middleware/require-auth.js");
if (previousEncryptionKey === undefined) delete process.env.GS_EMAIL_ENCRYPTION_KEY;
else process.env.GS_EMAIL_ENCRYPTION_KEY = previousEncryptionKey;

test("property-user sessions must match the user's property and FK marker", () => {
  const user = { id: "user-1", propertyCode: "HOTEL-1", role: "property_user" as const };

  assert.equal(
    isSessionUserScopeValid(user, { propertyCode: "HOTEL-1", propertyUserId: "user-1" }),
    true
  );
  assert.equal(
    isSessionUserScopeValid(user, { propertyCode: "HOTEL-2", propertyUserId: "user-1" }),
    false
  );
  assert.equal(
    isSessionUserScopeValid(user, { propertyCode: "HOTEL-1", propertyUserId: null }),
    false
  );
});

test("global-admin sessions remain property-independent", () => {
  const user = { id: "admin-1", propertyCode: null, role: "ids_admin" as const };

  assert.equal(
    isSessionUserScopeValid(user, { propertyCode: null, propertyUserId: null }),
    true
  );
  assert.equal(
    isSessionUserScopeValid(user, { propertyCode: "HOTEL-1", propertyUserId: null }),
    true
  );
  assert.equal(
    isSessionUserScopeValid(user, { propertyCode: "HOTEL-1", propertyUserId: "admin-1" }),
    false
  );
});
