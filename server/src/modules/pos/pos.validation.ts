import { POS_SCHEMA } from "./pos.schema.js";

type DataRow = Record<string, unknown>;

function isRecord(value: unknown): value is DataRow {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalized(value: unknown): string {
  return String(value ?? "").trim().toLocaleLowerCase("en-US");
}

function minutes(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const match = /^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(value);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

export function validatePointOfSaleRow(screenKey: string, value: unknown): string | null {
  const schema = POS_SCHEMA[screenKey];
  if (!schema) return "Screen does not have a POS field schema.";
  if (!isRecord(value)) return "Row must be an object.";

  for (const field of schema.fields) {
    const cell = value[field.key];
    if (field.required && typeof cell === "string" && !cell.trim()) {
      return `Required field "${field.key}" is missing.`;
    }
  }

  if (screenKey === "link_outlet_sessions") {
    const start = minutes(value.StartingTime);
    const end = minutes(value.EndingTime);
    if (start !== null && end !== null && end <= start) {
      return "Ending time must be later than the starting time.";
    }
  }
  return null;
}

export function validatePointOfSaleSnapshot(
  screens: Record<string, unknown[]>
): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  const rowsByScreen: Record<string, DataRow[]> = {};

  for (const [screenKey, schema] of Object.entries(POS_SCHEMA)) {
    const rows = (screens[screenKey] || []).filter(isRecord);
    rowsByScreen[screenKey] = rows;
    if (rows.length > schema.maxRows) {
      errors.push({
        screen: screenKey,
        error: `This screen allows at most ${schema.maxRows} rows.`
      });
    }

    for (const fields of schema.unique) {
      const seen = new Set<string>();
      rows.forEach((row, index) => {
        const values = fields.map(field => normalized(row[field]));
        if (!values.some(Boolean)) return;
        const key = values.join("\0");
        if (seen.has(key)) {
          errors.push({
            screen: screenKey,
            error: `Row ${index + 1} duplicates unique field(s): ${fields.join(", ")}.`
          });
        } else {
          seen.add(key);
        }
      });
    }
  }

  for (const [screenKey, schema] of Object.entries(POS_SCHEMA)) {
    const rows = rowsByScreen[screenKey] || [];
    for (const reference of schema.references || []) {
      const parentRows = rowsByScreen[reference.screen] || [];
      rows.forEach((row, index) => {
        const value = normalized(row[reference.field]);
        if (!value) return;
        const found = parentRows.some(parent =>
          normalized(parent[reference.key]) === value &&
          (!reference.scopeField || normalized(row[reference.scopeField]) === normalized(parent[reference.scopeKey || ""]))
        );
        if (!found) {
          errors.push({
            screen: screenKey,
            error: `Row ${index + 1} references missing ${reference.screen} value "${String(row[reference.field])}" in ${reference.field}.`
          });
        }
      });
    }
  }

  const menuNames = new Map<string, string>();
  (rowsByScreen.menu_master || []).forEach((row, index) => {
    const outlet = normalized(row.OutletCode);
    const itemCode = normalized(row.ItemCode);
    if (!outlet || !itemCode) return;
    const key = `${outlet}\0${itemCode}`;
    const name = normalized(row.Name);
    const firstName = menuNames.get(key);
    if (firstName !== undefined && firstName !== name) {
      errors.push({
        screen: "menu_master",
        error: `Row ${index + 1} uses an item code already assigned to a different item name in this outlet.`
      });
    } else if (firstName === undefined) {
      menuNames.set(key, name);
    }
  });

  return errors;
}
