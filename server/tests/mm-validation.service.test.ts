import assert from "node:assert/strict";
import test from "node:test";
import { validateRelationalRow } from "../src/modules/shared/relational-persistence.js";
import {
  validateMaterialsScreenStates,
  validateMaterialsSnapshot
} from "../src/modules/mm/mm.validation.js";

test("Materials Management rows validate configured choices, lengths, ranges, and supplier prefix", () => {
  assert.match(
    validateRelationalRow("mm", "stores_creation", {
      StoreCode: "FS",
      Name: "Food Store",
      ShortName: "Food",
      StoreType: "Independent Store",
      RateCalculation: "Weighted Average"
    }) || "",
    /3 characters/
  );
  assert.match(
    validateRelationalRow("mm", "item_groups", {
      GroupCode: "1000",
      Name: "Food",
      ShortName: "Food",
      GroupType: "Food"
    }) || "",
    /between 0 and 999/
  );
  assert.match(
    validateRelationalRow("mm", "vendor_master", {
      SupplierCode: "BAD0001",
      Name: "Supplier",
      Address: "Warehouse Road",
      City: "Chennai",
      State: "Tamil Nadu",
      Country: "India",
      Currency: "INR"
    }) || "",
    /must start with "SUP"/
  );
});

test("Materials Management snapshots validate store/group references, duplicates, and item-code prefixes", () => {
  const screens: Record<string, unknown[]> = {
    stores_creation: [{
      StoreCode: "FST",
      Name: "Food Store",
      ShortName: "Food",
      StoreType: "Main Store",
      RateCalculation: "Weighted Average",
      MainStore: ""
    }],
    item_groups: [{
      GroupCode: "101",
      Name: "Fruits",
      ShortName: "Fruit",
      GroupType: "Food"
    }],
    inventory_master: [{
      ItemCode: "10100001",
      StoreName: "Food Store",
      Name: "Apple",
      ItemGroup: "Fruits",
      ItemType: "Stockable",
      ConversionFactor: "1000",
      ConvFactorUOM: "GMS",
      IssueUOM: "KG"
    }]
  };
  assert.deepEqual(validateMaterialsSnapshot(screens), []);

  screens.inventory_master = [{
    ...(screens.inventory_master[0] as Record<string, unknown>),
    ItemCode: "10200001",
    StoreName: "Missing Store"
  }];
  const errors = validateMaterialsSnapshot(screens);
  assert.ok(errors.some(error => /references missing stores_creation/.test(error.error)));
  assert.ok(errors.some(error => /first 3 digits/.test(error.error)));

  screens.item_groups = [
    { GroupCode: "101", Name: "Fruits", ShortName: "Fruit", GroupType: "Food" },
    { GroupCode: "101", Name: "Fruit", ShortName: "Fruit2", GroupType: "Food" }
  ];
  assert.ok(validateMaterialsSnapshot(screens).some(error => /duplicates unique field/.test(error.error)));
});

test("Materials Management allows not-applicable only on optional Vendor Master", () => {
  assert.deepEqual(validateMaterialsScreenStates({
    vendor_master: { rows: [], notApplicable: true },
    stores_creation: { rows: [], notApplicable: false }
  }), []);
  assert.match(
    validateMaterialsScreenStates({
      stores_creation: { rows: [], notApplicable: true }
    })[0].error,
    /optional screens/
  );
});
