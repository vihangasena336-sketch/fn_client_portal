import assert from "node:assert/strict";
import test from "node:test";
import { validateRelationalRow } from "../src/modules/shared/relational-persistence.js";
import { validateHousekeepingRow, validateHousekeepingSnapshot } from "../src/modules/hk/hk.validation.js";

const emptyScreens = (): Record<string, unknown[]> => ({
  house_keeping_staff: [],
  laundry_service_types: [],
  laundry_rate_types: [],
  laundry_item_master: [],
  laundry_rate_master: []
});

test("Housekeeping rows validate required fields and numeric bounds", () => {
  assert.match(validateHousekeepingRow("laundry_service_types", { Code: "", Name: "Laundry" }) || "", /Required field "Code"/);
  assert.equal(validateHousekeepingRow("laundry_service_types", { Code: "2", Name: "Laundry" }), null);
  assert.match(
    validateRelationalRow("hk", "laundry_service_types", { Code: "100", Name: "Laundry" }) || "",
    /between 0 and 99/
  );
  assert.match(
    validateRelationalRow("hk", "laundry_item_master", { Code: "1", Name: "Shirt", ShortName: "VeryLongShortName" }) || "",
    /ShortName.*10 characters/
  );
  assert.match(
    validateRelationalRow("hk", "laundry_rate_master", {
      Code: "1",
      ServiceType: "1",
      Category: "Visitor",
      RateType: "Standard",
      Currency: "USD",
      Rate: "12.5",
      TaxApplicable: "No"
    }) || "",
    /configured options/
  );
  assert.match(
    validateRelationalRow("hk", "laundry_rate_master", {
      Code: "1",
      ServiceType: "1",
      Category: "General",
      RateType: "Standard",
      Currency: "USD",
      Rate: "10000.01",
      TaxApplicable: "No"
    }) || "",
    /between 0 and 10000/
  );
  const tooManyStaff = Array.from({ length: 43 }, (_, index) => ({ Code: `A${index}`, Name: `Staff ${index}` }));
  assert.ok(validateHousekeepingSnapshot({ ...emptyScreens(), house_keeping_staff: tooManyStaff })
    .some(error => /at most 42 rows/.test(error.error)));
});

test("Laundry rate rows reject duplicate keys and broken cross-screen references", () => {
  const screens = emptyScreens();
  screens.laundry_rate_master = [
    { Code: 1, ServiceType: 1, Category: "General", RateType: "Standard", Currency: "USD", Rate: "12.5", TaxApplicable: "No" },
    { Code: 1, ServiceType: 1, Category: "General", RateType: "Standard", Currency: "USD", Rate: "13", TaxApplicable: "Yes" }
  ];
  assert.equal(
    validateHousekeepingRow("laundry_rate_master", screens.laundry_rate_master[0]),
    null
  );
  const errors = validateHousekeepingSnapshot(screens);
  assert.ok(errors.some(error => /duplicates unique field/.test(error.error)));
  assert.ok(errors.some(error => /references missing laundry_item_master/.test(error.error)));
  assert.ok(errors.some(error => /references missing laundry_service_types/.test(error.error)));
  assert.ok(errors.some(error => /references missing laundry_rate_types/.test(error.error)));
});

test("Laundry rate references pass when their source rows exist", () => {
  const screens = emptyScreens();
  screens.laundry_service_types = [{ Code: 1, Name: "Laundry" }];
  screens.laundry_rate_types = [{ Code: 1, Name: "Standard", ServiceDuration: "24 Hrs" }];
  screens.laundry_item_master = [{ Code: 1, Name: "Shirt", ShortName: "Shirt" }];
  screens.laundry_rate_master = [
    { Code: "01", ServiceType: "01", Category: "General", RateType: "Standard", Currency: "USD", Rate: "12.5", TaxApplicable: "No" }
  ];
  assert.deepEqual(validateHousekeepingSnapshot(screens), []);
});
