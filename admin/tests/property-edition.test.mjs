import assert from "node:assert/strict";
import test from "node:test";
import { getPropertyEdition } from "../js/pages/properties.js";

test("uses the configured IDS edition", () => {
  assert.equal(getPropertyEdition({ edition: "Express", modules: [] }), "Express");
});

test("shows a known IDS edition for legacy properties from their exact enabled module set", () => {
  const modules = ["gs", "fo", "pos", "acr", "mm"].map(key => ({ key, enabled: true }));
  assert.equal(getPropertyEdition({ edition: null, modules }), "Genie");
});

test("does not guess an edition when a legacy module set is ambiguous", () => {
  const modules = [
    { key: "gs", enabled: true },
    { key: "fo", enabled: true },
    { key: "pos", enabled: true },
    { key: "acr", enabled: true },
    { key: "mm", enabled: true },
    { key: "hr", enabled: true }
  ];
  assert.equal(getPropertyEdition({ edition: null, modules }), "Not configured");
});
