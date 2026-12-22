import assert from "node:assert/strict";
import test from "node:test";
import { validateHumanResourcesRow, validateHumanResourcesSnapshot } from "../src/modules/hr/hr.validation.js";
import { validateRelationalRow } from "../src/modules/shared/relational-persistence.js";

test("HR & Payroll rows enforce typed relational fields and configured value bounds", () => {
  assert.equal(validateRelationalRow("hr", "language_definition", {
    Code: "EN",
    Description: "English",
    ShortName: "Eng"
  }), null);
  assert.match(validateRelationalRow("hr", "language_definition", {
    Code: "TOOLONG",
    Description: "English",
    ShortName: "Eng"
  }) || "", /3 characters/);
  assert.match(validateHumanResourcesRow("category_code_definition", {
    TakeHome: "101"
  }) || "", /between 0 and 100/);
  assert.match(validateHumanResourcesRow("ed_code_definition", {
    EDType: "Unsupported"
  }) || "", /allowed value/);
});

test("HR & Payroll snapshots reject duplicates and missing cross-screen references", () => {
  const errors = validateHumanResourcesSnapshot({
    bank_definition: [
      { Code: "BK", Name: "Bank One" },
      { Code: "bk", Name: "Bank Two" }
    ],
    branch_code_definition: [
      { BankCode: "missing", BranchCode: "001" }
    ],
    employee_master_1: [{ EmployeeID: "12" }],
    employee_master_2: [{ EmployeeID: "13" }]
  });

  assert.equal(errors.some(error => /duplicates unique field/.test(error.error)), true);
  assert.equal(errors.some(error => /references missing bank_definition/.test(error.error)), true);
  assert.equal(errors.some(error => /references missing employee_master_1/.test(error.error)), true);
});
