import assert from "node:assert/strict";
import test from "node:test";
import { filterProperties } from "../js/pages/properties.js";

const properties = [
  {
    name: "Harbour Hotel",
    propertyCode: "HARBOUR",
    edition: "Genie",
    activationExpiresAt: "2030-04-30",
    modules: []
  },
  {
    name: "City Suites",
    propertyCode: "CITY",
    edition: "Express",
    activationExpiresAt: "2029-12-31",
    modules: []
  },
  {
    name: "Garden Inn",
    propertyCode: "GARDEN",
    edition: null,
    activationExpiresAt: null,
    modules: []
  }
];

test("filters properties by activation status and inclusive expiry date range", () => {
  const result = filterProperties(properties, {
    search: "",
    activation: "active",
    edition: "",
    expiryFrom: "2030-04-30",
    expiryTo: "2030-04-30"
  }, "2030-01-01");

  assert.deepEqual(result.map(property => property.propertyCode), ["HARBOUR"]);
});

test("filters properties by IDS version and case-insensitive name or code", () => {
  const result = filterProperties(properties, {
    search: "city",
    activation: "",
    edition: "Express",
    expiryFrom: "",
    expiryTo: ""
  }, "2030-01-01");

  assert.deepEqual(result.map(property => property.propertyCode), ["CITY"]);
});

test("filters expired and unconfigured activation separately", () => {
  const expired = filterProperties(properties, {
    search: "",
    activation: "expired",
    edition: "",
    expiryFrom: "",
    expiryTo: ""
  }, "2030-01-01");
  const notSet = filterProperties(properties, {
    search: "",
    activation: "not-set",
    edition: "",
    expiryFrom: "",
    expiryTo: ""
  }, "2030-01-01");

  assert.deepEqual(expired.map(property => property.propertyCode), ["CITY"]);
  assert.deepEqual(notSet.map(property => property.propertyCode), ["GARDEN"]);
});
