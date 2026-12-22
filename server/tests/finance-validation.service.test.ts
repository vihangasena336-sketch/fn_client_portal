import assert from "node:assert/strict";
import test from "node:test";
import { validateFinanceRow, validateFinanceSnapshot } from "../src/modules/fin/fin.validation.js";

test("Finance rows require configured fields and reject unknown fields", () => {
  assert.equal(
    validateFinanceRow("main_heads", {
      MainHeadCode: "100",
      Category: "Assets",
      Name: "Fixed Assets",
      ShortName: "Fixed"
    }),
    null
  );
  assert.match(validateFinanceRow("main_heads", { MainHeadCode: "100" }) || "", /Required field/);
  assert.match(validateFinanceRow("main_heads", { Unexpected: "value" }) || "", /Unknown field/);
});

test("Finance snapshot validation rejects duplicates and missing references", () => {
  const errors = validateFinanceSnapshot({
    main_heads: [{ Name: "Fixed Assets" }],
    sub_heads: [
      { SubHeadCode: "101", Name: "Buildings", MainHead: "Missing" },
      { SubHeadCode: "101", Name: "Buildings", MainHead: "Fixed Assets" }
    ]
  });
  assert.equal(errors.some(error => /duplicates unique field/.test(error.error)), true);
  assert.equal(errors.some(error => /references missing main_heads/.test(error.error)), true);
});
