import { FINANCE_SCHEMA } from "./fin.schema.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateFinanceRow(screenKey: string, value: unknown): string | null {
  const schema = FINANCE_SCHEMA[screenKey as keyof typeof FINANCE_SCHEMA];
  if (!isRecord(value)) return "Row must be a JSON object.";
  if (!schema) return "Screen does not have a server-side field schema.";

  const allowedFields = new Set<string>(schema.fields);
  for (const [key, cell] of Object.entries(value)) {
    if (!allowedFields.has(key)) return `Unknown field "${key}".`;
    if (
      cell === null ||
      typeof cell === "boolean" ||
      typeof cell === "number" && Number.isFinite(cell) ||
      typeof cell === "string" && cell.length <= 2000
    ) continue;
    return `Field "${key}" must contain a scalar value of 2000 characters or fewer.`;
  }

  for (const key of schema.required) {
    const cell = value[key];
    if (cell === null || cell === undefined || String(cell).trim() === "") {
      return `Required field "${key}" is missing.`;
    }
  }
  return null;
}

export function validateFinanceSnapshot(screens: Record<string, unknown[]>): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  for (const [screenKey, values] of Object.entries(screens)) {
    const schema = FINANCE_SCHEMA[screenKey as keyof typeof FINANCE_SCHEMA];
    if (!schema) continue;
    const rows = values.filter(isRecord);

    if ("unique" in schema) {
      for (const fields of schema.unique) {
        const seen = new Set<string>();
        rows.forEach((row, index) => {
          const value = fields.map(field => String(row[field] ?? "").trim().toLocaleLowerCase("en-US")).join("\0");
          if (!value) return;
          if (seen.has(value)) {
            errors.push({ screen: screenKey, error: `Row ${index + 1} duplicates unique field(s): ${fields.join(", ")}.` });
          } else seen.add(value);
        });
      }
    }

    if ("references" in schema) {
      for (const reference of schema.references) {
        const parentRows = (screens[reference.screen] || []).filter(isRecord);
        const parentValues = new Set(parentRows.map(row => String(row[reference.key] ?? "").trim().toLocaleLowerCase("en-US")));
        rows.forEach((row, index) => {
          const value = String(row[reference.field] ?? "").trim();
          if (value && !parentValues.has(value.toLocaleLowerCase("en-US"))) {
            errors.push({
              screen: screenKey,
              error: `Row ${index + 1} references missing ${reference.screen} value "${value}" in ${reference.field}.`
            });
          }
        });
      }
    }
  }
  return errors;
}
