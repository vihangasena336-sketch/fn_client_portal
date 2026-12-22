import type { RelationalFieldKind } from "../relational-schema.js";

export interface PosField {
  key: string;
  column: string;
  kind: RelationalFieldKind;
  required: boolean;
  maxLength?: number;
  precision?: number;
  scale?: number;
  minLength?: number;
  min?: number;
  max?: number;
  choices?: readonly string[];
}

export interface PosReference {
  field: string;
  screen: string;
  key: string;
  scopeField?: string;
  scopeKey?: string;
}

export interface PosScreen {
  model: string;
  table: string;
  primaryKey: string[];
  displayName: string;
  maxRows: number;
  fields: PosField[];
  unique: string[][];
  references?: PosReference[];
}

function snakeCase(value: string): string {
  return value
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2")
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/([A-Za-z])([0-9])/g, "$1_$2")
    .toLowerCase();
}

function text(key: string, maxLength: number, required = false, minLength?: number): PosField {
  return { key, column: snakeCase(key), kind: "string", required, maxLength, minLength };
}

function integer(key: string, required = false, min?: number, max?: number): PosField {
  return { key, column: snakeCase(key), kind: "int", required, min, max };
}

function decimal(key: string, required = false, min?: number, max?: number, precision = 18): PosField {
  return { key, column: snakeCase(key), kind: "decimal", required, min, max, precision, scale: 2 };
}

function time(key: string, required = false): PosField {
  return { key, column: snakeCase(key), kind: "time", required };
}

function choice(key: string, choices: readonly string[], required = false): PosField {
  return { key, column: snakeCase(key), kind: "string", required, maxLength: 30, choices };
}

export const POS_SCHEMA: Record<string, PosScreen> = {
  setup_outlets: {
    model: "PosSetupOutlets",
    table: "pos_setup_outlets",
    primaryKey: ["OutletCode"],
    displayName: "Setup Outlets",
    maxRows: 33,
    unique: [["OutletCode"], ["Name"]],
    fields: [
      text("OutletCode", 3, true, 3),
      text("Name", 30, true),
      text("ShortName", 10, true),
      choice("OutletType", ["Normal", "Room Service", "Fast Food", "Banquets", "Shops", "Bakery Module"], true),
      choice("LinkToFO", ["Yes", "No"], true),
      choice("LinkToFinance", ["Yes", "No"], true),
      choice("RoundOffType", ["None", "Nearer", "Higher", "Lower"], true),
      integer("RoundOffAmount", true, 0, 99),
      text("Department", 100, true),
      text("CostCenter", 100, true),
      choice("TaxInclusive", ["Yes", "No"], true),
      choice("MultiCurrency", ["Yes", "No"], true),
      choice("FBOutlet", ["Yes", "No"], true)
    ]
  },
  outlet_sessions: {
    model: "PosOutletSessions",
    table: "pos_outlet_sessions",
    primaryKey: ["Code"],
    displayName: "Outlet Sessions",
    maxRows: 25,
    unique: [["Code"], ["Description"]],
    fields: [
      text("Code", 2, true, 2),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  outlet_order_types: {
    model: "PosOutletOrderTypes",
    table: "pos_outlet_order_types",
    primaryKey: ["Code"],
    displayName: "Outlet Order Types",
    maxRows: 25,
    unique: [["Code"], ["Description"]],
    fields: [
      integer("Code", true, 0, 99),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  link_outlet_sessions: {
    model: "PosLinkOutletSessions",
    table: "pos_link_outlet_sessions",
    primaryKey: ["Outlet", "Session"],
    displayName: "Link Outlet Sessions",
    maxRows: 194,
    unique: [["Outlet", "Session"]],
    references: [
      { field: "Outlet", screen: "setup_outlets", key: "OutletCode" },
      { field: "Session", screen: "outlet_sessions", key: "Code" }
    ],
    fields: [
      text("Outlet", 3, true),
      text("Session", 2, true),
      integer("Order", true, 0, 99),
      time("StartingTime", true),
      time("EndingTime", true)
    ]
  },
  link_outlet_order_types: {
    model: "PosLinkOutletOrderTypes",
    table: "pos_link_outlet_order_types",
    primaryKey: ["OutletCode", "KOTType"],
    displayName: "Link Outlet Order Types",
    maxRows: 194,
    unique: [["OutletCode", "KOTType"]],
    references: [
      { field: "OutletCode", screen: "setup_outlets", key: "OutletCode" },
      { field: "KOTType", screen: "outlet_order_types", key: "Code" }
    ],
    fields: [
      text("OutletCode", 3, true),
      integer("KOTType", true, 0, 99),
      choice("KOTTypeMode", ["Auto Generation", "Validate KOT Book", "Manual Entry"], true)
    ]
  },
  nc_departments: {
    model: "PosNCDepartments",
    table: "pos_nc_departments",
    primaryKey: ["Code"],
    displayName: "Departments for NC",
    maxRows: 25,
    unique: [["Code"], ["Description"]],
    fields: [
      text("Code", 3, true),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  menu_groups: {
    model: "PosMenuGroups",
    table: "pos_menu_groups",
    primaryKey: ["Code"],
    displayName: "Menu Groups",
    maxRows: 294,
    unique: [["Code"], ["Description"]],
    fields: [
      integer("Code", true, 0, 999),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  servers: {
    model: "PosServers",
    table: "pos_servers",
    primaryKey: ["Code"],
    displayName: "Servers or Stewards",
    maxRows: 94,
    unique: [["Code"], ["Description"]],
    fields: [
      text("Code", 3, true),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  touch_screen_groups: {
    model: "PosTouchScreenGroups",
    table: "pos_touch_screen_groups",
    primaryKey: ["Code"],
    displayName: "Touch Screen Groups",
    maxRows: 294,
    unique: [["Code"], ["Description"]],
    fields: [
      integer("Code", true, 0, 999),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  table_master: {
    model: "PosTableMaster",
    table: "pos_table_master",
    primaryKey: ["Outlet", "Table"],
    displayName: "Restaurant Table Master",
    maxRows: 25,
    unique: [["Outlet", "Table"]],
    references: [{ field: "Outlet", screen: "setup_outlets", key: "OutletCode" }],
    fields: [
      text("Outlet", 3, true),
      text("Table", 5, true),
      integer("MaximumCovers", true, 0, 99),
      text("LocationView", 30, true)
    ]
  },
  kitchens: {
    model: "PosKitchens",
    table: "pos_kitchens",
    primaryKey: ["Code"],
    displayName: "Kitchens",
    maxRows: 25,
    unique: [["Code"], ["Description"]],
    fields: [
      text("Code", 3, true),
      text("Description", 30, true, 3),
      text("ShortName", 10, true, 3)
    ]
  },
  open_item_definition: {
    model: "PosOpenItemDefinitions",
    table: "pos_open_item_definitions",
    primaryKey: [],
    displayName: "Open Item Definition",
    maxRows: 25,
    unique: [["MenuType"]],
    fields: [
      choice("MenuType", ["Food", "Liquor", "Soft Drink", "Tobacco", "Others"], true),
      decimal("NCCost", true, 0, 100, 5),
      choice("DiscountAllowed", ["Yes", "No"], true),
      integer("DefaultBill", true, 0, 99)
    ]
  },
  menu_master: {
    model: "PosMenuMaster",
    table: "pos_menu_master",
    primaryKey: [],
    displayName: "Menu Master",
    maxRows: 4981,
    unique: [["OutletCode", "ItemCode", "Description"]],
    references: [
      { field: "OutletCode", screen: "setup_outlets", key: "OutletCode" },
      { field: "MenuGroup", screen: "menu_groups", key: "Description" },
      { field: "KitchenCode", screen: "kitchens", key: "Code" },
      { field: "TouchScreenGroup", screen: "touch_screen_groups", key: "Description" }
    ],
    fields: [
      text("OutletCode", 3, true),
      integer("ItemCode", true, 0, 9999),
      text("Name", 30, true),
      text("ShortName", 10, true),
      text("MenuGroup", 30, true),
      text("KitchenCode", 3, true),
      text("TouchScreenGroup", 30, true),
      decimal("Cost", true, 0, 100, 5),
      choice("MenuType", ["Food", "Liquor", "Soft Drink", "Tobacco", "Others"], true),
      integer("DefaultBill", true, 0, 100),
      integer("PrintOrder", true, 0, 100),
      choice("DiscountFlag", ["Yes", "No"], true),
      choice("NCFlag", ["Yes", "No"], true),
      text("Description", 10, false, 3),
      text("UOM", 30, true),
      text("Currency", 3, true, 3),
      decimal("Rate", true, 0, 9999999.99)
    ]
  },
  group_modifiers: {
    model: "PosGroupModifiers",
    table: "pos_group_modifiers",
    primaryKey: ["Code"],
    displayName: "Group Modifiers",
    maxRows: 25,
    unique: [["Code"], ["Description"]],
    fields: [
      integer("Code", true, 0, 998),
      text("Description", 30, true, 3)
    ]
  },
  modifier_master: {
    model: "PosModifierMaster",
    table: "pos_modifier_master",
    primaryKey: ["ModifierCode"],
    displayName: "Modifier Master",
    maxRows: 194,
    unique: [["ModifierCode"], ["ModifierName"]],
    references: [{ field: "Group", screen: "group_modifiers", key: "Description" }],
    fields: [
      integer("ModifierCode", true, 0, 9998),
      text("ModifierName", 20, true, 3),
      decimal("Charge", true, 0),
      text("Group", 30, true)
    ]
  },
  link_items_groups: {
    model: "PosLinkItemsGroups",
    table: "pos_link_items_groups",
    primaryKey: ["OutletCode", "ItemCode", "Group"],
    displayName: "Link Items Groups",
    maxRows: 194,
    unique: [["OutletCode", "ItemCode", "Group"]],
    references: [
      { field: "OutletCode", screen: "setup_outlets", key: "OutletCode" },
      { field: "ItemCode", screen: "menu_master", key: "ItemCode", scopeField: "OutletCode", scopeKey: "OutletCode" },
      { field: "Group", screen: "group_modifiers", key: "Description" }
    ],
    fields: [
      text("OutletCode", 3, true),
      integer("ItemCode", true, 0, 9999),
      text("Group", 30, true)
    ]
  }
};

export const POS_SCREEN_ORDER = Object.keys(POS_SCHEMA);
