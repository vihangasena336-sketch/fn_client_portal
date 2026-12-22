import { ACR_SCHEMA } from "./acr.schema.js";

type DataRow = Record<string, unknown>;

function isRecord(value: unknown): value is DataRow {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalized(value: unknown): string {
  return String(value ?? "").trim().toLocaleLowerCase("en-US");
}

export function validateAccountReceivablesRow(screenKey: string, value: unknown): string | null {
  const schema = ACR_SCHEMA[screenKey];
  if (!schema) return "Screen does not have an Accounts Receivables field schema.";
  if (!isRecord(value)) return "Row must be an object.";

  for (const field of schema.fields) {
    const cell = value[field.key];
    if (field.required && (cell === null || cell === undefined || typeof cell === "string" && !cell.trim())) {
      return `Required field "${field.key}" is missing.`;
    }
  }

  if (screenKey === "aging_details") {
    const from = Number(value.FromDays);
    const to = Number(value.ToDays);
    if (Number.isFinite(from) && Number.isFinite(to) && from > to) {
      return "To Days must be the same as or more than From Days.";
    }
  }
  return null;
}

export function validateAccountReceivablesSnapshot(
  screens: Record<string, unknown[]>
): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  const rowsByScreen: Record<string, DataRow[]> = {};

  for (const [screenKey, schema] of Object.entries(ACR_SCHEMA)) {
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

  for (const [screenKey, schema] of Object.entries(ACR_SCHEMA)) {
    const rows = rowsByScreen[screenKey] || [];
    for (const reference of schema.references || []) {
      const parentRows = rowsByScreen[reference.screen] || [];
      const parentValues = new Set(parentRows.map(row => normalized(row[reference.key])));
      rows.forEach((row, index) => {
        const value = normalized(row[reference.field]);
        if (value && !parentValues.has(value)) {
          errors.push({
            screen: screenKey,
            error: `Row ${index + 1} references missing ${reference.screen} value "${String(row[reference.field])}" in ${reference.field}.`
          });
        }
      });
    }
  }

  return errors;
}
