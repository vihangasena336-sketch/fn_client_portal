import assert from "node:assert/strict";
import test from "node:test";
import {
  validateFrontOfficeRow,
  validateFrontOfficeSnapshot
} from "../src/modules/fo/fo.validation.js";

test("Front Office rows require configured fields and reject unknown fields", () => {
  assert.equal(
    validateFrontOfficeRow("meal_plans", {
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
    validateFrontOfficeRow("meal_plans", { PlanCode: "BB", Name: "Breakfast" }) || "",
    /Required field/
  );
  assert.match(
    validateFrontOfficeRow("meal_plans", { Unexpected: "value" }) || "",
    /Unknown field/
  );
});

test("dynamic room features accept bounded string values", () => {
  assert.equal(
    validateFrontOfficeRow("room_wise_features", { RoomNo: "101", "@dyn": { Balcony: "Yes" } }),
    null
  );
  assert.match(
    validateFrontOfficeRow("room_wise_features", { RoomNo: "101", "@dyn": { Balcony: { value: "Yes" } } }) || "",
    /Dynamic field values/
  );
});

test("room type totals must be non-negative whole numbers", () => {
  const row = {
    RoomTypeCode: "ST",
    DisplaySequence: "1",
    Name: "Standard",
    ShortName: "STD",
    TotalRooms: "2.5",
    MaximumPax: "2"
  };
  assert.match(validateFrontOfficeRow("room_types", row) || "", /whole number/);
});

test("room type percentages and reservation counts stay within valid ranges", () => {
  const roomType = {
    RoomTypeCode: "ST",
    DisplaySequence: "1",
    Name: "Standard",
    ShortName: "STD",
    TotalRooms: "10",
    MaximumPax: "2",
    AdvancePct: "100.01"
  };
  assert.match(validateFrontOfficeRow("room_types", roomType) || "", /between 0 and 100/);

  const reservation = {
    ReservationNumber: "1",
    RoomType: "ST",
    ArrivalDate: "2026-12-10",
    DepartureDate: "2026-12-11",
    ReservationStatus: "Confirmed",
    SingleRoomsBooked: "-1",
    MainPax: "1",
    TaxInclusiveExclusive: "Inclusive",
    RateType: "Standard",
    CurrencyCode: "INR",
    RoomRate: "100"
  };
  assert.match(validateFrontOfficeRow("reservations_1", reservation) || "", /non-negative whole number/);
});

test("snapshot validation rejects duplicate keys and broken screen references", () => {
  const errors = validateFrontOfficeSnapshot({
    room_types: [{ RoomTypeCode: "ST" }],
    room_master: [
      { RoomNo: "101", RoomType: "MISSING" },
      { RoomNo: "101", RoomType: "ST" }
    ]
  });

  assert.equal(errors.some(error => /duplicates unique field/.test(error.error)), true);
  assert.equal(errors.some(error => /references missing room_types/.test(error.error)), true);
});

test("snapshot validation rejects invalid rate and stay date ranges", () => {
  const errors = validateFrontOfficeSnapshot({
    room_rate_master: [{ ApplicableFrom: "2026-12-11", ApplicableTo: "2026-12-10" }],
    reservations_1: [{ ArrivalDate: "2026-12-12", DepartureDate: "2026-12-11" }]
  });

  assert.equal(errors.length, 2);
  assert.equal(errors.every(error => /start date must be on or before/.test(error.error)), true);
});

test("snapshot validation rejects duplicate names used as foreign keys", () => {
  const errors = validateFrontOfficeSnapshot({
    business_sources: [{ Code: "A", Name: "Direct" }, { Code: "B", Name: "Direct" }],
    market_segments: [{ Code: "A", Name: "Retail" }, { Code: "B", Name: "Retail" }],
    reservation_mode: [{ ModeCode: "A", Name: "Online" }, { ModeCode: "B", Name: "Online" }],
    billing_instructions: [{ Code: "1", Description: "Room only" }, { Code: "2", Description: "Room only" }]
  });

  assert.equal(errors.filter(error => /duplicates unique field/.test(error.error)).length, 4);
});
