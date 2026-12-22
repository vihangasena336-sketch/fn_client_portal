import assert from "node:assert/strict";
import test from "node:test";
import { ADMIN_EDITIONS, parseAdminPropertyInput } from "../src/modules/property/admin-property-input.js";
import { HttpError } from "../src/shared/errors/http-error.js";

const baseInput = {
  propertyCode: "HOTEL-01",
  name: "Harbour Hotel",
  edition: "Genie",
  activationExpiresAt: "2099-12-31",
  frontOfficeRoomLimit: 80,
  posOutletLimit: 4,
  banquetVenueLimit: null,
  modules: [...ADMIN_EDITIONS.Genie]
};

test("admin property input accepts edition modules and configured licensing", () => {
  const property = parseAdminPropertyInput(baseInput, true);
  assert.equal(property.propertyCode, "HOTEL-01");
  assert.equal(property.edition, "Genie");
  assert.equal(property.frontOfficeRoomLimit, 80);
  assert.equal(property.posOutletLimit, 4);
  assert.equal(property.banquetVenueLimit, null);
});

test("admin property input requires edition modules and selected-module licence counts", () => {
  assert.throws(
    () => parseAdminPropertyInput({ ...baseInput, modules: ["fo"] }, true),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
  assert.throws(
    () => parseAdminPropertyInput({
      ...baseInput,
      edition: "Express",
      modules: [...ADMIN_EDITIONS.Express],
      banquetVenueLimit: null
    }, true),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
});

test("admin property input rejects invalid activation dates and duplicate module assignments", () => {
  assert.throws(
    () => parseAdminPropertyInput({ ...baseInput, activationExpiresAt: "2099-02-31" }, true),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
  assert.throws(
    () => parseAdminPropertyInput({ ...baseInput, modules: [...ADMIN_EDITIONS.Genie, "fo"] }, true),
    (error: unknown) => error instanceof HttpError && error.statusCode === 400
  );
});
