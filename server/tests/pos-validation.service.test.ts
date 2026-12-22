import assert from "node:assert/strict";
import test from "node:test";
import { validatePointOfSaleRow, validatePointOfSaleSnapshot } from "../src/modules/pos/pos.validation.js";
import { validateRelationalRow } from "../src/modules/shared/relational-persistence.js";

test("POS relational rows enforce configured choices, lengths, and numeric ranges", () => {
  const outlet = {
    OutletCode: "R01",
    Name: "Restaurant",
    ShortName: "Rest",
    OutletType: "Normal",
    LinkToFO: "Yes",
    LinkToFinance: "No",
    RoundOffType: "Nearer",
    RoundOffAmount: "5",
    Department: "F&B",
    CostCenter: "Dining",
    TaxInclusive: "No",
    MultiCurrency: "No",
    FBOutlet: "Yes"
  };
  assert.equal(validateRelationalRow("pos", "setup_outlets", outlet), null);
  assert.match(validateRelationalRow("pos", "setup_outlets", { ...outlet, OutletType: "Unknown" }) || "", /configured options/);
  assert.match(validateRelationalRow("pos", "setup_outlets", { ...outlet, RoundOffAmount: "100" }) || "", /between 0 and 99/);
  assert.match(validateRelationalRow("pos", "setup_outlets", { ...outlet, OutletCode: "R" }) || "", /at least 3 characters/);
  assert.match(validatePointOfSaleRow("setup_outlets", { ...outlet, Name: " " }) || "", /Required field "Name"/);
});

test("POS validation checks session time order and scoped menu references", () => {
  assert.match(validatePointOfSaleRow("link_outlet_sessions", {
    StartingTime: "22:00",
    EndingTime: "06:00"
  }) || "", /Ending time must be later/);

  const errors = validatePointOfSaleSnapshot({
    setup_outlets: [{ OutletCode: "R01" }],
    menu_groups: [{ Description: "Food" }],
    kitchens: [{ Code: "K01" }],
    touch_screen_groups: [{ Description: "Dining" }],
    group_modifiers: [{ Description: "Extras" }],
    menu_master: [
      {
        OutletCode: "R01",
        ItemCode: "12",
        Name: "Burger",
        MenuGroup: "Food",
        KitchenCode: "K01",
        TouchScreenGroup: "Dining",
        Description: "Single"
      },
      {
        OutletCode: "R01",
        ItemCode: "12",
        Name: "Cheeseburger",
        MenuGroup: "Food",
        KitchenCode: "K01",
        TouchScreenGroup: "Dining",
        Description: "Double"
      }
    ],
    link_items_groups: [
      { OutletCode: "R01", ItemCode: "99", Group: "Extras" }
    ]
  });

  assert.equal(errors.some(error => /different item name/.test(error.error)), true);
  assert.equal(errors.some(error => /references missing menu_master/.test(error.error)), true);
});
