import type { RelationalFieldKind, RelationalScreen } from "../relational-schema.js";

export interface AcrField {
  key: string;
  column: string;
  kind: RelationalFieldKind;
  required: boolean;
  maxLength?: number;
  minLength?: number;
  min?: number;
  max?: number;
  precision?: number;
  scale?: number;
  choices?: readonly string[];
  email?: boolean;
}

export interface AcrScreen extends RelationalScreen {
  displayName: string;
  maxRows: number;
  unique: string[][];
  references?: Array<{ field: string; screen: string; key: string }>;
}

function snakeCase(value: string): string {
  return value
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2")
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/([A-Za-z])([0-9])/g, "$1_$2")
    .toLowerCase();
}

function text(
  key: string,
  maxLength: number,
  required = false,
  minLength?: number,
  email = false
): AcrField {
  return { key, column: snakeCase(key), kind: "string", required, maxLength, minLength, email };
}

function integer(key: string, required = false, min?: number, max?: number): AcrField {
  return { key, column: snakeCase(key), kind: "int", required, min, max };
}

function decimal(
  key: string,
  required: boolean,
  min: number,
  max: number,
  precision: number,
  scale: number
): AcrField {
  return { key, column: snakeCase(key), kind: "decimal", required, min, max, precision, scale };
}

function choice(key: string, choices: readonly string[], required = false): AcrField {
  return { key, column: snakeCase(key), kind: "string", required, maxLength: 30, choices };
}

function date(key: string, required = false): AcrField {
  return { key, column: snakeCase(key), kind: "date", required };
}

export const ACR_SCHEMA: Record<string, AcrScreen> = {
  company_types: {
    model: "AcrCompanyTypes",
    table: "acr_company_types",
    primaryKey: ["Code"],
    displayName: "Company Types",
    maxRows: 44,
    unique: [["Code"], ["Description"]],
    fields: [
      text("Code", 3, true, 3),
      text("Description", 30, true, 3),
      choice("Type", ["Receivable", "Payable"], true)
    ]
  },
  aging_details: {
    model: "AcrAgingDetails",
    table: "acr_aging_details",
    primaryKey: ["FromDays", "ToDays"],
    displayName: "Aging Details",
    maxRows: 44,
    unique: [["FromDays"], ["ToDays"]],
    fields: [
      integer("FromDays", true, 0, 9999),
      integer("ToDays", true, 0, 9999),
      text("AgingDescription", 15, true, 1)
    ]
  },
  collection_executives: {
    model: "AcrCollectionExecutives",
    table: "acr_collection_executives",
    primaryKey: ["Code"],
    displayName: "Collection Executives",
    maxRows: 44,
    unique: [["Code"], ["ExecutiveName"]],
    fields: [
      text("ExecutiveName", 30, true, 3),
      text("Code", 3, true, 1),
      text("ShortName", 10, true, 1)
    ]
  },
  company_profile: {
    model: "AcrCompanyProfiles",
    table: "acr_company_profiles",
    primaryKey: ["Name", "Address"],
    displayName: "Company Profile",
    maxRows: 5000,
    unique: [["Name", "Address"]],
    fields: [
      text("Title", 10),
      text("Name", 60, true, 3),
      choice("Classification", [
        "Companies",
        "Credit Card",
        "Travel Agent",
        "Staff",
        "Government",
        "Airlines",
        "Others",
        "Tour Operators",
        "Individuals",
        "Membership"
      ], true),
      text("GSTNumber", 30),
      text("Address", 200, true, 3),
      text("City", 50, true),
      text("State", 50, true),
      text("Country", 50, true),
      text("Zip", 30),
      text("Phone", 30),
      text("Mobile", 30),
      text("Fax", 30),
      text("Email", 200, false, undefined, true),
      text("Web", 30),
      text("ContactTitle", 10),
      text("ContactName", 30, false, 3),
      text("ContactDesignation", 30, false, 3),
      text("ContactEmailID", 200, false, undefined, true),
      text("ContactMobile", 30),
      choice("CreditAllowed", ["Yes", "No"], true),
      integer("CreditDays", false, 0, 365),
      text("Currency", 3, true, 3),
      decimal("CreditLimit", true, 0, 999999999.99, 18, 2)
    ]
  },
  opening_balance: {
    model: "AcrOpeningBalances",
    table: "acr_opening_balances",
    primaryKey: [],
    displayName: "Opening Balance",
    maxRows: 5000,
    unique: [],
    fields: [
      choice("Type", ["Debit", "Credit"], true),
      text("CompanyCode", 7, true, 7),
      text("Outlet", 30, false, 3),
      integer("BillReceiptNumber", false, 0, 999999),
      date("BillReceiptDate"),
      text("Description", 50, true, 1),
      text("Currency", 3, true, 3),
      decimal("TransactionAmount", true, 1, 999999999999.999, 15, 3)
    ]
  }
};

export const ACR_SCREEN_ORDER = Object.keys(ACR_SCHEMA);
