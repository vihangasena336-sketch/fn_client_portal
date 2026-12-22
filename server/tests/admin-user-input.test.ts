import assert from "node:assert/strict";
import test from "node:test";
import {
  assertSelectedModulesEnabled,
  assertUserExpiryWithinActivation,
  parseAdminPropertyUserInput
} from "../src/modules/users/admin-user-input.js";
import { HttpError } from "../src/shared/errors/http-error.js";

const validInput = {
  username: "FrontDesk1",
  password: "A private user password",
  firstName: "Asha",
  lastName: "Rao",
  propertyCode: "HOTEL-01",
  moduleKeys: ["fo"],
  restrictedAt: "2099-12-31"
};

test("admin property user input normalizes username and assigns one property", () => {
  const user = parseAdminPropertyUserInput(validInput);
  assert.equal(user.username, "frontdesk1");
  assert.equal(user.propertyCode, "HOTEL-01");
  assert.deepEqual(user.moduleKeys, ["fo"]);
});

test("admin property user input requires unique supported module grants", () => {
  assert.throws(
    () => parseAdminPropertyUserInput({ ...validInput, moduleKeys: [] }),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
  assert.throws(
    () => parseAdminPropertyUserInput({ ...validInput, moduleKeys: ["unknown"] }),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
  assert.throws(
    () => parseAdminPropertyUserInput({ ...validInput, moduleKeys: ["fo", "fo"] }),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
});

test("user grants must be a subset of modules enabled for their property", () => {
  assert.doesNotThrow(() => assertSelectedModulesEnabled(["fo", "gs"], ["fo", "gs", "pos"]));
  assert.throws(
    () => assertSelectedModulesEnabled(["pos"], ["fo", "gs"]),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
});

test("admin property user input accepts valid email addresses as login names", () => {
  const user = parseAdminPropertyUserInput({ ...validInput, username: "Asha@Example.com" });
  assert.equal(user.username, "asha@example.com");
  assert.throws(
    () => parseAdminPropertyUserInput({ ...validInput, username: "asha@example" }),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
});

test("admin property user input rejects a missing property assignment", () => {
  assert.throws(
    () => parseAdminPropertyUserInput({ ...validInput, propertyCode: "" }),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
});

test("admin property user input enforces account credentials and access expiry", () => {
  assert.throws(
    () => parseAdminPropertyUserInput({ ...validInput, password: "short" }),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
  assert.throws(
    () => parseAdminPropertyUserInput({ ...validInput, restrictedAt: "2099-02-31" }),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
});

test("user access expiry cannot extend beyond the property's activation expiry", () => {
  const activationExpiry = new Date("2099-12-31T00:00:00.000Z");
  assert.doesNotThrow(() => assertUserExpiryWithinActivation(
    new Date("2099-12-30T00:00:00.000Z"),
    activationExpiry
  ));
  assert.doesNotThrow(() => assertUserExpiryWithinActivation(activationExpiry, activationExpiry));
  assert.doesNotThrow(() => assertUserExpiryWithinActivation(
    new Date("2099-12-31T00:00:00.000Z"),
    null
  ));
  assert.doesNotThrow(() => assertUserExpiryWithinActivation(
    new Date("2099-12-31T00:00:00.000Z"),
    new Date("2000-01-01T00:00:00.000Z")
  ));
  assert.throws(
    () => assertUserExpiryWithinActivation(new Date("2100-01-01T00:00:00.000Z"), activationExpiry),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
});
