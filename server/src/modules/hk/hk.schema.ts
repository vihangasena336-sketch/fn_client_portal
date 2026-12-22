import type { RelationalField, RelationalScreen } from "../relational-schema.js";

export interface HousekeepingScreen extends RelationalScreen {
  displayName: string;
  maxRows: number;
  unique: string[][];
  references?: Array<{ field: string; screen: string; key: string }>;
}

function text(
  key: string,
  column: string,
  maxLength: number,
  required = false,
  minLength?: number,
  choices?: readonly string[]
): RelationalField {
  return { key, column, kind: "string", required, maxLength, minLength, choices };
}

function integer(key: string, column: string, required: boolean, min: number, max: number): RelationalField {
  return { key, column, kind: "int", required, min, max };
}

function decimal(key: string, column: string, required: boolean, min: number, max: number): RelationalField {
  return { key, column, kind: "decimal", required, min, max, precision: 18, scale: 6 };
}

export const HK_SCHEMA: Record<string, HousekeepingScreen> = {
  house_keeping_staff: {
    model: "HkHouseKeepingStaff",
    table: "hk_house_keeping_staff",
    primaryKey: ["Code"],
    displayName: "House Keeping Staff",
    maxRows: 42,
    unique: [["Code"], ["Name"]],
    fields: [
      text("Code", "code", 3, true),
      text("Name", "name", 30, true, 3)
    ]
  },
  laundry_service_types: {
    model: "HkLaundryServiceTypes",
    table: "hk_laundry_service_types",
    primaryKey: ["Code"],
    displayName: "Laundry Service Types",
    maxRows: 194,
    unique: [["Code"], ["Name"]],
    fields: [
      integer("Code", "code", true, 0, 99),
      text("Name", "name", 15, true, 3)
    ]
  },
  laundry_rate_types: {
    model: "HkLaundryRateTypes",
    table: "hk_laundry_rate_types",
    primaryKey: ["Code"],
    displayName: "Laundry Rate Types",
    maxRows: 194,
    unique: [["Code"], ["Name"]],
    fields: [
      integer("Code", "code", true, 0, 5),
      text("Name", "name", 15, true, 3),
      text("ServiceDuration", "service_duration", 2000, true)
    ]
  },
  laundry_item_master: {
    model: "HkLaundryItemMaster",
    table: "hk_laundry_item_master",
    primaryKey: ["Code"],
    displayName: "Laundry Item Master",
    maxRows: 972,
    unique: [["Code"], ["Name"], ["ShortName"]],
    fields: [
      integer("Code", "code", true, 0, 9998),
      text("Name", "name", 40, true, 3),
      text("ShortName", "short_name", 10, true, 3)
    ]
  },
  laundry_rate_master: {
    model: "HkLaundryRateMaster",
    table: "hk_laundry_rate_master",
    primaryKey: ["Code", "ServiceType", "Category", "RateType"],
    displayName: "Laundry Rate Master",
    maxRows: 4978,
    unique: [["Code", "ServiceType", "Category", "RateType"]],
    references: [
      { field: "Code", screen: "laundry_item_master", key: "Code" },
      { field: "ServiceType", screen: "laundry_service_types", key: "Code" },
      { field: "RateType", screen: "laundry_rate_types", key: "Name" }
    ],
    fields: [
      integer("Code", "code", true, 0, 9998),
      integer("ServiceType", "service_type", true, 0, 99),
      text("Category", "category", 30, true, undefined, ["Gentleman", "Ladies", "Children", "General"]),
      text("RateType", "rate_type", 15, true),
      text("Currency", "currency", 3, true, 3),
      decimal("Rate", "rate", true, 0, 10000),
      text("TaxApplicable", "tax_applicable", 3, true, undefined, ["Yes", "No"])
    ]
  }
};

export const HK_SCREEN_ORDER = Object.keys(HK_SCHEMA);
