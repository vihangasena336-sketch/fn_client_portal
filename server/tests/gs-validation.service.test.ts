import assert from "node:assert/strict";
import test from "node:test";
import { validateRelationalRow } from "../src/modules/shared/relational-persistence.js";
import {
  validateGeneralSetupScreenStates,
  validateGeneralSetupSnapshot
} from "../src/modules/gs/gs.validation.js";

test("General Setup validates typed field lengths, choices, numeric limits, and dynamic tax rates", () => {
  assert.match(
    validateRelationalRow("gs", "currencies", {
      CurrencyCode: "US",
      Name: "US Dollar",
      ShortName: "USD",
      Type: "Currency",
      LocalForeign: "Foreign",
      StandardRate: "1",
      MillionLakh: "Millions",
      TextBeforeDecimal: "$",
      TextAfterDecimal: "Cents",
      DecimalLength: "2"
    }) || "",
    /at least 3 characters/
  );
  assert.match(
    validateRelationalRow("gs", "auto_email", {
      EmailID: "mail@example.com",
      Password: "password",
      SMTPAddress: "smtp.example.com",
      PortNumber: "65536",
      SSLTrueFalse: "True"
    }) || "",
    /between 1 and 65535/
  );
  assert.match(
    validateRelationalRow("gs", "tax_codes", {
      TaxCode: "GST",
      Name: "GST",
      ShortName: "GST",
      FOM: "Maybe",
      POS: "Yes",
      BQT: "Yes",
      PUR: "Yes"
    }) || "",
    /configured options/
  );
  assert.match(
    validateRelationalRow("gs", "tax_structures", {
      RevenueName: "Food",
      "@dyn": { GST: "100.00" }
    }) || "",
    /between 0 and 99.99/
  );
  assert.match(
    validateRelationalRow("gs", "tax_structures", {
      RevenueName: "Food",
      "@dyn": { GST: "6.125" }
    }) || "",
    /two decimal places/
  );
});

test("General Setup checks duplicates and cross-screen references", () => {
  const screens: Record<string, unknown[]> = {
    departments: [
      { Description: "Rooms", Code: "1", ShortName: "Rooms" },
      { Description: "Rooms", Code: "2", ShortName: "Rooms2" }
    ],
    currencies: [{
      CurrencyCode: "USD",
      Name: "US Dollar",
      ShortName: "USD",
      Type: "Currency",
      LocalForeign: "Foreign",
      StandardRate: "1",
      MillionLakh: "Millions",
      TextBeforeDecimal: "$",
      TextAfterDecimal: "Cents",
      DecimalLength: "2"
    }],
    exchange_rates: [{ CurrencyCode: "CAD", ExchangeRate: "1.25" }],
    tax_codes: [{
      TaxCode: "GST",
      Name: "GST",
      ShortName: "GST",
      FOM: "Yes",
      POS: "Yes",
      BQT: "Yes",
      PUR: "Yes"
    }],
    tax_structures: [{ RevenueName: "Food", "@dyn": { MISSING: "6.00" } }]
  };
  const errors = validateGeneralSetupSnapshot(screens);
  assert.ok(errors.some(error => /duplicates unique field/.test(error.error)));
  assert.ok(errors.some(error => /references missing currencies/.test(error.error)));
  assert.ok(errors.some(error => /references missing tax code/.test(error.error)));
});

test("General Setup validates linked user designations and optional screen states", () => {
  const screens: Record<string, unknown[]> = {
    designations: [{ Code: "MGR", Description: "Manager", ShortName: "Manager", Type: "Front Office" }],
    user_creation_1: [{
      Name: "Front Desk",
      ShortName: "Desk",
      Designation: "Missing",
      FOM: "Yes",
      HSK: "Yes",
      POS: "Yes",
      ACR: "Yes",
      TEL: "Yes",
      SM: "Yes",
      BNQ: "Yes",
      MEM: "Yes",
      FAS: "Yes",
      INV: "Yes",
      CST: "Yes",
      PAY: "Yes",
      ENG: "Yes",
      GEN: "Yes"
    }],
    user_creation_2: [{
      Name: "Orphan",
      OperationAccess: "Yes",
      ReportsAccess: "Yes",
      LookupAccess: "Yes",
      SetupAccess: "Yes",
      CreationOfNewUsersGiveAccessToUsers: "Yes"
    }]
  };
  const errors = validateGeneralSetupSnapshot(screens);
  assert.ok(errors.some(error => /references missing designations/.test(error.error)));
  assert.ok(errors.some(error => /references missing user_creation_1/.test(error.error)));

  assert.deepEqual(validateGeneralSetupScreenStates({
    auto_email: { rows: [], notApplicable: true },
    property_details: { rows: [], notApplicable: false }
  }), []);
  assert.match(
    validateGeneralSetupScreenStates({
      property_details: { rows: [], notApplicable: true }
    })[0].error,
    /optional screens/
  );
});
