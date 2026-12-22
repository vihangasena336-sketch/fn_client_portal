import assert from "node:assert/strict";
import test from "node:test";
import { validateMaintenanceRow, validateMaintenanceSnapshot } from "../src/modules/mnt/mnt.validation.js";

test("Maintenance rows validate configured fields and numeric bounds", () => {
  assert.equal(
    validateMaintenanceRow("shifts", {
      Code: "DAY",
      LongName: "Day Shift",
      ShortName: "Day",
      StartTime: "08:00",
      EndTime: "16:00",
      Order: "2"
    }),
    null
  );
  assert.match(validateMaintenanceRow("shifts", {
    Code: "DAY",
    LongName: "Day Shift",
    ShortName: "Day",
    StartTime: "08:00",
    EndTime: "16:00",
    Order: "101"
  }) || "", /between/);
  assert.match(validateMaintenanceRow("locations", { Code: "A", Unexpected: "value" }) || "", /Unknown field/);
  assert.match(validateMaintenanceRow("complaint_priorities", {
    Code: "URG",
    LongName: "Urgent",
    ShortName: "Urgent",
    PriorityOrder: "1",
    Color: "#FFFFFF"
  }) || "", /allowed value/);
});

test("Maintenance snapshots reject duplicate values and broken references", () => {
  const errors = validateMaintenanceSnapshot({
    skills: [{ Code: "PL", LongName: "Plumbing" }],
    employees: [
      { EmployeeNumber: "12", Skill: "Electrical" },
      { EmployeeNumber: "12", Skill: "Plumbing" }
    ],
    locations: [{ Code: "GF", LongName: "Ground Floor" }],
    equipment_category: [{ Code: "EL", LongName: "Electrical" }],
    equipment_master: [{ Code: "GEN01", Category: "Missing", Location: "Unknown" }]
  });
  assert.equal(errors.some(error => /duplicates unique field/.test(error.error)), true);
  assert.equal(errors.filter(error => /references missing/.test(error.error)).length, 3);
});
