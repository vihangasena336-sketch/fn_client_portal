import assert from "node:assert/strict";
import test from "node:test";
import { validateRelationalRow } from "../src/modules/shared/relational-persistence.js";
import {
  validateBanquetScreenStates,
  validateBanquetSnapshot,
  validateBanquetVenueLimit
} from "../src/modules/bqt/bqt.validation.js";

test("Banquets field validation enforces numeric ranges, choices, and multiple-email syntax", () => {
  assert.match(
    validateRelationalRow("bqt", "floor", { Code: "10000", LongName: "Main", ShortName: "Main" }) || "",
    /between 0 and 9999/
  );
  assert.match(
    validateRelationalRow("bqt", "reservation_status", { Code: "1", LongName: "Open", Type: "Unknown" }) || "",
    /configured options/
  );
  const serviceManager = {
    Code: "1",
    Name: "Manager",
    Designation: "Lead",
    Department: "Banquets",
    EmailID: "one@example.com,invalid",
    MobileNumber: "1234567890"
  };
  assert.match(validateRelationalRow("bqt", "service_managers", serviceManager) || "", /valid email addresses/);
  assert.equal(
    validateRelationalRow("bqt", "service_managers", {
      ...serviceManager,
      EmailID: "one@example.com;two@example.org"
    }),
    null
  );
});

test("Banquets snapshot validation checks uniqueness, conditional references, and range rules", () => {
  const screens: Record<string, unknown[]> = {
    floor: [{ Code: "1", LongName: "Ground", ShortName: "G" }],
    category: [{ Code: "1", CategoryName: "Furniture" }, { Code: "2", CategoryName: "Audio" }],
    sub_category: [
      { Code: "1", Category: "Furniture", SubCategoryName: "Chairs" },
      { Code: "2", Category: "Audio", SubCategoryName: "Speakers" }
    ],
    equipment_master: [{
      Code: "1",
      Category: "Furniture",
      SubCategoryName: "Speakers",
      EquipmentName: "Chair",
      InhouseQuantity: "2",
      InhouseRate: "12.5",
      TaxDetails: "GST"
    }],
    function_room_setup_style: [{
      Code: "1",
      LongName: "Theatre",
      ShortName: "TH",
      Setup: "Theatre",
      MinimumPax: "40",
      MaximumPax: "20"
    }]
  };
  const errors = validateBanquetSnapshot(screens);
  assert.ok(errors.some(error => /references missing sub_category/.test(error.error)));
  assert.ok(errors.some(error => /Maximum Pax/.test(error.error)));

  screens.equipment_master = [];
  screens.function_room_setup_style = [];
  screens.floor = [
    { Code: "1", LongName: "Ground", ShortName: "G" },
    { Code: "1", LongName: "Ground", ShortName: "GF" }
  ];
  assert.ok(validateBanquetSnapshot(screens).some(error => /duplicates unique field/.test(error.error)));
});

test("Banquets licensing and not-applicable state validation are server-checkable", () => {
  const screens = {
    function_room_1: { rows: [{ Code: "1" }, { Code: "2" }], notApplicable: false },
    category: { rows: [], notApplicable: true }
  };
  assert.equal(validateBanquetVenueLimit(screens, 1)[0].screen, "function_room_1");
  assert.deepEqual(validateBanquetScreenStates(screens), []);
  assert.match(
    validateBanquetScreenStates({ ...screens, floor: { rows: [], notApplicable: true } })[0].error,
    /optional screens/
  );
});
