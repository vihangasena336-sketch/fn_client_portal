import { Prisma } from "@prisma/client";
import type { RelationalField, RelationalScreen } from "../relational-schema.js";
import { RELATIONAL_SCREENS, RELATIONAL_SCREEN_ORDER } from "../relational-schema.js";
import { HttpError } from "../../shared/errors/http-error.js";
import { decryptSecret, encryptSecret } from "../../shared/services/secret-encryption.service.js";
import { env } from "../../shared/config/env.js";

type ModuleKey = "fo" | "fin" | "hr" | "mnt" | "pos" | "acr" | "hk" | "bqt" | "mm" | "gs";
type DataRow = Record<string, unknown>;

function isRecord(value: unknown): value is DataRow {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isEmpty(value: unknown): boolean {
  return value === null || value === undefined || value === "";
}

function identifier(value: string): string {
  if (env.databaseProvider === "mysql") {
    return `\`${value.replace(/`/g, "``")}\``;
  }
  return `"${value.replace(/"/g, '""')}"`;
}

function schemaFor(moduleKey: ModuleKey, screenKey: string): RelationalScreen {
  const schema = RELATIONAL_SCREENS[`${moduleKey}/${screenKey}`];
  if (!schema) throw new HttpError(500, `No relational schema is configured for ${moduleKey}/${screenKey}.`);
  return schema;
}

function stringValue(value: unknown): string | null {
  if (typeof value === "string") return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}

function decimalValue(value: unknown): string | null {
  const candidate = stringValue(value);
  if (candidate === null || !/^-?\d+(?:\.\d+)?$/.test(candidate)) return null;
  return candidate;
}

function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validateField(field: RelationalField, value: unknown): string | null {
  if (isEmpty(value)) {
    return field.required ? `Required field "${field.key}" is missing.` : null;
  }

  if (field.kind === "string") {
    const text = stringValue(value);
    if (text === null) return `Field "${field.key}" must be text.`;
    if (field.maxLength !== undefined && text.length > field.maxLength) {
      return `Field "${field.key}" must be ${field.maxLength} characters or fewer.`;
    }
    if (field.minLength !== undefined && text.length < field.minLength) {
      return `Field "${field.key}" must be at least ${field.minLength} characters.`;
    }
    if (field.startsWith && !text.startsWith(field.startsWith)) {
      return `Field "${field.key}" must start with "${field.startsWith}".`;
    }
    if (field.choices && !field.choices.includes(text)) {
      return `Field "${field.key}" must be one of the configured options.`;
    }
    if (field.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) {
      return `Field "${field.key}" must be a valid email address.`;
    }
    if (field.emails && !text.split(/[;,]\s*/).every(email => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))) {
      return `Field "${field.key}" must contain valid email addresses separated by commas or semicolons.`;
    }
    const number = Number(text);
    if (field.min !== undefined && number < field.min || field.max !== undefined && number > field.max) {
      return `Field "${field.key}" must be between ${field.min ?? "-infinity"} and ${field.max ?? "infinity"}.`;
    }
    return null;
  }

  if (field.kind === "int") {
    const text = stringValue(value);
    if (text === null || !/^-?\d+$/.test(text) || !Number.isSafeInteger(Number(text))) {
      return `Field "${field.key}" must be a whole number.`;
    }
    const number = Number(text);
    if (field.min !== undefined && number < field.min || field.max !== undefined && number > field.max) {
      return `Field "${field.key}" must be between ${field.min ?? "-infinity"} and ${field.max ?? "infinity"}.`;
    }
    return null;
  }

  if (field.kind === "decimal") {
    const text = decimalValue(value);
    if (text === null) return `Field "${field.key}" must be a number.`;
    const [integerPart = "", fractionPart = ""] = text.replace(/^-/, "").split(".");
    const significantInteger = integerPart.replace(/^0+/, "");
    if (
      field.scale !== undefined && fractionPart.length > field.scale ||
      field.precision !== undefined &&
        significantInteger.length + fractionPart.length > field.precision
    ) {
      return `Field "${field.key}" exceeds its supported precision.`;
    }
    const number = Number(text);
    if (field.min !== undefined && number < field.min || field.max !== undefined && number > field.max) {
      return `Field "${field.key}" must be between ${field.min ?? "-infinity"} and ${field.max ?? "infinity"}.`;
    }
    return null;
  }

  if (field.kind === "date") {
    const text = stringValue(value);
    if (text === null || !validDate(text)) return `Field "${field.key}" must be a valid YYYY-MM-DD date.`;
    return null;
  }

  if (field.kind === "time") {
    const text = stringValue(value);
    if (text === null || !/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(text)) {
      return `Field "${field.key}" must be a valid time.`;
    }
    return null;
  }

  if (field.kind === "boolean") {
    if (value === true || value === "Yes") return null;
    return `Field "${field.key}" must be Yes or blank.`;
  }

  return `Field "${field.key}" has an unsupported type.`;
}

export function validateRelationalRow(moduleKey: ModuleKey, screenKey: string, value: unknown): string | null {
  if (!isRecord(value)) return "Row must be an object.";
  const schema = schemaFor(moduleKey, screenKey);
  const allowedFields = new Set(schema.fields.map(field => field.key));

  for (const [key, cell] of Object.entries(value)) {
    if (key === "@dyn" && moduleKey === "fo" && screenKey === "room_wise_features") {
      if (!isRecord(cell)) return 'Field "@dyn" must be an object.';
      for (const [name, dynamicValue] of Object.entries(cell)) {
        if (!name.trim() || name.length > 80 || typeof dynamicValue !== "string" || dynamicValue.length > 2000) {
          return "Dynamic feature names must be 1-80 characters and values must be strings of 2000 characters or fewer.";
        }
      }
      continue;
    }
    if (key === "@dyn" && moduleKey === "gs" && screenKey === "tax_structures") {
      if (!isRecord(cell)) return 'Field "@dyn" must be an object.';
      for (const [taxCode, dynamicValue] of Object.entries(cell)) {
        if (dynamicValue === "" || dynamicValue === null || dynamicValue === undefined) continue;
        const text = decimalValue(dynamicValue);
        const integerPart = text?.split(".")[0] || "";
        if (
          !taxCode.trim() ||
          taxCode.length > 3 ||
          text === null ||
          !/^\d+(?:\.\d{1,2})?$/.test(text) ||
          integerPart.replace(/^0+/, "").length > 2 ||
          Number(text) > 99.99
        ) {
          return "Tax rates must be between 0 and 99.99 with at most two decimal places, keyed by a tax code.";
        }
      }
      continue;
    }
    if (!allowedFields.has(key)) return `Unknown field "${key}".`;
    const field = schema.fields.find(item => item.key === key);
    const error = field ? validateField(field, cell) : null;
    if (error) return error;
  }

  for (const field of schema.fields) {
    if (value[field.key] === undefined && field.required) {
      return `Required field "${field.key}" is missing.`;
    }
    const error = validateField(field, value[field.key]);
    if (error) return error;
  }
  return null;
}

function toDatabaseValue(field: RelationalField, value: unknown): unknown {
  if (isEmpty(value)) return null;
  if (field.secret) return encryptSecret(String(value));
  switch (field.kind) {
    case "string":
    case "time":
      return String(value);
    case "int":
      return Number(value);
    case "decimal":
      return new Prisma.Decimal(String(value));
    case "date":
      return new Date(`${String(value)}T00:00:00.000Z`);
    case "boolean":
      return value === true || value === "Yes";
  }
}

function fromDatabaseValue(field: RelationalField, value: unknown): unknown {
  if (value === null || value === undefined) return "";
  if (field.secret) return decryptSecret(String(value));
  if (field.kind === "date") {
    return value instanceof Date ? value.toISOString().slice(0, 10) : String(value).slice(0, 10);
  }
  if (field.kind === "boolean") {
    if (typeof value === "boolean") return value ? "Yes" : "";
    if (value instanceof Uint8Array) return value[0] === 1 ? "Yes" : "";
    return value ? "Yes" : "";
  }
  return String(value);
}

type StoredRow = Record<string, unknown> & { row_index: number };

function selectSql(schema: RelationalScreen): Prisma.Sql {
  const columns = ["row_index", ...schema.fields.map(field => field.column)].map(identifier).join(", ");
  return Prisma.raw(`SELECT ${columns} FROM ${identifier(schema.table)} WHERE ${identifier("property_code")} = `);
}

async function loadScreenRows(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  moduleKey: ModuleKey,
  screenKey: string
): Promise<DataRow[]> {
  const schema = schemaFor(moduleKey, screenKey);
  const query = Prisma.sql`${selectSql(schema)}${propertyCode} ORDER BY ${Prisma.raw(identifier("row_index"))}`;
  const storedRows = await tx.$queryRaw<StoredRow[]>(query);
  return storedRows.map(stored => {
    const row: DataRow = {};
    for (const field of schema.fields) row[field.key] = fromDatabaseValue(field, stored[field.column]);
    return row;
  });
}

export async function loadDynamicRoomFeatures(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  rows: DataRow[]
): Promise<void> {
  if (!rows.length) return;
  const values = await tx.$queryRaw<Array<{ room_no: string; feature_name: string; value: string }>>`
    SELECT room_no, feature_name, value
    FROM fo_room_wise_feature_values
    WHERE property_code = ${propertyCode}
    ORDER BY room_no, feature_name
  `;
  const byRoom = new Map(rows.map(row => [String(row.RoomNo), row]));
  for (const value of values) {
    const row = byRoom.get(value.room_no);
    if (!row) continue;
    const dynamic = isRecord(row["@dyn"]) ? row["@dyn"] : {};
    dynamic[value.feature_name] = value.value;
    row["@dyn"] = dynamic;
  }
}

export async function loadDynamicTaxStructureRates(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  rows: DataRow[]
): Promise<void> {
  if (!rows.length) return;
  const rates = await tx.$queryRaw<Array<{ revenue_name: string; tax_code: string; rate: Prisma.Decimal }>>`
    SELECT revenue_name, tax_code, rate
    FROM gs_tax_structure_rates
    WHERE property_code = ${propertyCode}
    ORDER BY revenue_name, tax_code
  `;
  const byRevenue = new Map(rows.map(row => [String(row.RevenueName), row]));
  for (const rate of rates) {
    const row = byRevenue.get(rate.revenue_name);
    if (!row) continue;
    const dynamic = isRecord(row["@dyn"]) ? row["@dyn"] : {};
    dynamic[rate.tax_code] = String(rate.rate);
    row["@dyn"] = dynamic;
  }
}

export async function loadRelationalScreen(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  moduleKey: ModuleKey,
  screenKey: string
): Promise<DataRow[]> {
  const rows = await loadScreenRows(tx, propertyCode, moduleKey, screenKey);
  if (moduleKey === "fo" && screenKey === "room_wise_features") {
    await loadDynamicRoomFeatures(tx, propertyCode, rows);
  }
  if (moduleKey === "gs" && screenKey === "tax_structures") {
    await loadDynamicTaxStructureRates(tx, propertyCode, rows);
  }
  return rows;
}

async function deleteModuleRows(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  moduleKey: ModuleKey
): Promise<void> {
  if (moduleKey === "fo") {
    await tx.$executeRaw`DELETE FROM fo_room_wise_feature_values WHERE property_code = ${propertyCode}`;
  }
  if (moduleKey === "gs") {
    await tx.$executeRaw`DELETE FROM gs_tax_structure_rates WHERE property_code = ${propertyCode}`;
  }
  const screenKeys = RELATIONAL_SCREEN_ORDER[moduleKey];
  for (const screenKey of [...screenKeys].reverse()) {
    const schema = schemaFor(moduleKey, screenKey);
    await tx.$executeRaw(
      Prisma.sql`DELETE FROM ${Prisma.raw(identifier(schema.table))} WHERE ${Prisma.raw(identifier("property_code"))} = ${propertyCode}`
    );
  }
}

function rowValues(
  propertyCode: string,
  moduleKey: ModuleKey,
  rowIndex: number,
  schema: RelationalScreen,
  row: DataRow
): unknown[] {
  return [propertyCode, moduleKey, rowIndex, ...schema.fields.map(field => toDatabaseValue(field, row[field.key]))];
}

async function insertRows(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  moduleKey: ModuleKey,
  screenKey: string,
  rows: DataRow[]
): Promise<void> {
  const schema = schemaFor(moduleKey, screenKey);
  const columns = ["property_code", "module_key", "row_index", ...schema.fields.map(field => field.column)];
  const quotedColumns = columns.map(identifier).join(", ");
  for (let offset = 0; offset < rows.length; offset += 100) {
    const batch = rows.slice(offset, offset + 100);
    const tuples = batch.map((row, index) =>
      Prisma.sql`(${Prisma.join(rowValues(propertyCode, moduleKey, offset + index + 1, schema, row))})`
    );
    await tx.$executeRaw(
      Prisma.sql`INSERT INTO ${Prisma.raw(identifier(schema.table))} (${Prisma.raw(quotedColumns)}) VALUES ${Prisma.join(tuples)}`
    );
  }
}

async function insertDynamicRoomFeatures(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  rows: DataRow[]
): Promise<void> {
  const values: Array<{ roomNo: string; name: string; value: string }> = [];
  for (const row of rows) {
    const dynamic = row["@dyn"];
    if (!isRecord(dynamic)) continue;
    for (const [name, value] of Object.entries(dynamic)) {
      if (value !== "") values.push({ roomNo: String(row.RoomNo), name, value: String(value) });
    }
  }
  const moduleKey: ModuleKey = "fo";
  for (let offset = 0; offset < values.length; offset += 250) {
    const batch = values.slice(offset, offset + 250);
    const tuples = batch.map(item =>
      Prisma.sql`(${propertyCode}, ${moduleKey}, ${item.roomNo}, ${item.name}, ${item.value})`
    );
    await tx.$executeRaw(
      Prisma.sql`INSERT INTO fo_room_wise_feature_values (property_code, module_key, room_no, feature_name, value) VALUES ${Prisma.join(tuples)}`
    );
  }
}

async function insertDynamicTaxStructureRates(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  rows: DataRow[]
): Promise<void> {
  const values: Array<{ revenueName: string; taxCode: string; rate: string }> = [];
  for (const row of rows) {
    const dynamic = row["@dyn"];
    if (!isRecord(dynamic)) continue;
    for (const [taxCode, rate] of Object.entries(dynamic)) {
      if (!isEmpty(rate)) {
        values.push({ revenueName: String(row.RevenueName), taxCode, rate: String(rate) });
      }
    }
  }
  const moduleKey: ModuleKey = "gs";
  for (let offset = 0; offset < values.length; offset += 250) {
    const batch = values.slice(offset, offset + 250);
    const tuples = batch.map(item =>
      Prisma.sql`(${propertyCode}, ${moduleKey}, ${item.revenueName}, ${item.taxCode}, ${item.rate})`
    );
    await tx.$executeRaw(
      Prisma.sql`INSERT INTO gs_tax_structure_rates (property_code, module_key, revenue_name, tax_code, rate) VALUES ${Prisma.join(tuples)}`
    );
  }
}

export async function replaceRelationalModuleRows(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  moduleKey: ModuleKey,
  screens: Record<string, { rows: DataRow[] }>
): Promise<void> {
  await deleteModuleRows(tx, propertyCode, moduleKey);
  const screenKeys = RELATIONAL_SCREEN_ORDER[moduleKey];
  for (const screenKey of screenKeys) {
    const rows = screens[screenKey].rows;
    await insertRows(tx, propertyCode, moduleKey, screenKey, rows);
    if (moduleKey === "fo" && screenKey === "room_wise_features") {
      await insertDynamicRoomFeatures(tx, propertyCode, rows);
    }
    if (moduleKey === "gs" && screenKey === "tax_structures") {
      await insertDynamicTaxStructureRates(tx, propertyCode, rows);
    }
  }
}

