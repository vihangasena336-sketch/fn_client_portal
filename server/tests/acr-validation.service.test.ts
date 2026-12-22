import assert from "node:assert/strict";
import test from "node:test";
import { validateAccountReceivablesRow, validateAccountReceivablesSnapshot } from "../src/modules/acr/acr.validation.js";
import { validateRelationalRow } from "../src/modules/shared/relational-persistence.js";

test("ACR rows validate required fields, configured choices, email, and numeric limits", () => {
  const companyType = { Code: "COM", Description: "Company", Type: "Receivable" };
  assert.equal(validateAccountReceivablesRow("company_types", companyType), null);
  assert.equal(validateRelationalRow("acr", "company_types", companyType), null);
  assert.match(validateRelationalRow("acr", "company_types", { ...companyType, Type: "Other" }) || "", /configured options/);
  assert.match(validateAccountReceivablesRow("company_types", { ...companyType, Code: "  " }) || "", /Required field "Code"/);

  const openingBalance = {
    Type: "Debit",
    CompanyCode: "COMC001",
    BillReceiptNumber: "458",
    BillReceiptDate: "2026-12-08",
    Description: "Opening amount",
    Currency: "INR",
    TransactionAmount: "1572.125"
  };
  assert.equal(validateRelationalRow("acr", "opening_balance", openingBalance), null);
  assert.match(validateRelationalRow("acr", "opening_balance", { ...openingBalance, TransactionAmount: "1572.1234" }) || "", /precision/);
  assert.match(validateRelationalRow("acr", "opening_balance", { ...openingBalance, CompanyCode: "COM" }) || "", /at least 7 characters/);
  assert.match(validateRelationalRow("acr", "opening_balance", { ...openingBalance, BillReceiptDate: "2026-02-30" }) || "", /valid YYYY-MM-DD date/);

  assert.match(validateRelationalRow("acr", "company_profile", {
    Name: "Example Company",
    Classification: "Companies",
    Address: "1 Main Street",
    City: "Chennai",
    State: "Tamil Nadu",
    Country: "India",
    Email: "not-an-email",
    CreditAllowed: "Yes",
    Currency: "INR",
    CreditLimit: "1000"
  }) || "", /valid email address/);
});

test("ACR validation checks aging ranges and duplicate configured keys", () => {
  assert.match(validateAccountReceivablesRow("aging_details", {
    FromDays: "31",
    ToDays: "30",
    AgingDescription: "30 days"
  }) || "", /To Days must be the same as or more than From Days/);

  const errors = validateAccountReceivablesSnapshot({
    company_types: [
      { Code: "COM", Description: "Company", Type: "Receivable" },
      { Code: "com", Description: "Other", Type: "Payable" }
    ],
    aging_details: [
      { FromDays: "0", ToDays: "30", AgingDescription: "30 days" },
      { FromDays: "31", ToDays: "30", AgingDescription: "Other" }
    ]
  });
  assert.equal(errors.some(error => /duplicates unique field\(s\): Code/.test(error.error)), true);
  assert.equal(errors.some(error => /duplicates unique field\(s\): ToDays/.test(error.error)), true);
});
