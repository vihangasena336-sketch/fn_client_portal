import assert from "node:assert/strict";
import test from "node:test";
import { validateRelationalRow } from "../src/modules/shared/relational-persistence.js";

test("relational validation enforces screen column lengths and numeric precision", () => {
  assert.equal(
    validateRelationalRow("fo", "meal_plans", {
      PlanCode: "BB",
      Name: "Bed and Breakfast",
      ShortName: "B&B",
      Breakfast: "Yes",
      Lunch: "No",
      Dinner: "No"
    }),
    null
  );
  assert.match(
    validateRelationalRow("fo", "meal_plans", {
      PlanCode: "TOOLONG",
      Name: "Breakfast",
      ShortName: "B",
      Breakfast: "Yes",
      Lunch: "No",
      Dinner: "No"
    }) || "",
    /3 characters/
  );
  assert.match(
    validateRelationalRow("fo", "plan_rate_master", {
      PlanCode: "BB",
      Currency: "USD",
      SingleRate: "12.345",
      DoubleRate: "20.00"
    }) || "",
    /precision/
  );
});

test("relational validation checks date, integer, boolean, and dynamic feature values", () => {
  assert.match(
    validateRelationalRow("fo", "room_rate_master", {
      RateCode: "1",
      RateType: "Standard",
      ApplicableFrom: "2025-02-30",
      ApplicableTo: "2025-03-01",
      CurrencyCode: "USD",
      RoomType: "ST",
      MealPlan: "BB",
      SingleRate: "12.00",
      DblRate: "20.00",
      SrNo: "1"
    }) || "",
    /valid YYYY-MM-DD/
  );
  assert.match(
    validateRelationalRow("fo", "room_wise_features", { RoomNo: "101", Feature01: "No" }) || "",
    /Yes or blank/
  );
  assert.equal(
    validateRelationalRow("fo", "room_wise_features", { RoomNo: "101", Feature01: "Yes", "@dyn": { Balcony: "Yes" } }),
    null
  );
  assert.match(
    validateRelationalRow("fo", "room_wise_features", { RoomNo: "101", "@dyn": { Balcony: 1 } }) || "",
    /Dynamic feature names/
  );
});

test("Maintenance equipment rows validate typed date and decimal fields", () => {
  const row = {
    Code: "GEN01",
    Name: "Generator",
    Category: "Electrical",
    Location: "Ground Floor",
    RoomNo: "101",
    Manufacturer: "Generac",
    MakeModelNo: "ABU8734V",
    SerialNo: "34253534",
    InstalaltionDate: "2024-06-15",
    VendorName: "Equipment Supplier",
    Address: "MG Road",
    City: "Chennai",
    Country: "India",
    Currency: "USD",
    Value: "1500.50",
    Remarks: "Main backup"
  };
  assert.equal(validateRelationalRow("mnt", "equipment_master", row), null);
  assert.match(
    validateRelationalRow("mnt", "equipment_master", { ...row, InstalaltionDate: "2024-02-30" }) || "",
    /valid YYYY-MM-DD/
  );
  assert.match(
    validateRelationalRow("mnt", "equipment_master", { ...row, Value: "1500.999" }) || "",
    /precision/
  );
});
