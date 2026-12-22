import { HK_SCHEMA } from "./hk.schema.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalized(value: unknown, kind?: string): string {
  const text = String(value ?? "").trim();
  if (kind === "int" && text && Number.isSafeInteger(Number(text))) return String(Number(text));
  return text.toLocaleLowerCase("en-US");
}

export function validateHousekeepingRow(screenKey: string, value: unknown): string | null {
  const schema = HK_SCHEMA[screenKey];
  if (!schema) return "Screen does not have a Housekeeping & Laundry field schema.";
  if (!isRecord(value)) return "Row must be an object.";

  for (const field of schema.fields) {
    const cell = value[field.key];
    if (field.required && (cell === null || cell === undefined || typeof cell === "string" && !cell.trim())) {
      return `Required field "${field.key}" is missing.`;
    }
  }
  return null;
}

export function validateHousekeepingSnapshot(
  screens: Record<string, unknown[]>
): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  const rowsByScreen: Record<string, Array<Record<string, unknown>>> = {};

  for (const [screenKey, schema] of Object.entries(HK_SCHEMA)) {
    const rows = (screens[screenKey] || []).filter(isRecord);
    rowsByScreen[screenKey] = rows;
    if (rows.length > schema.maxRows) {
      errors.push({ screen: screenKey, error: `This screen allows at most ${schema.maxRows} rows.` });
    }

    for (const fields of schema.unique) {
      const seen = new Set<string>();
      rows.forEach((row, index) => {
        const values = fields.map(field => normalized(
          row[field],
          schema.fields.find(item => item.key === field)?.kind
        ));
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

  for (const [screenKey, schema] of Object.entries(HK_SCHEMA)) {
    const rows = rowsByScreen[screenKey] || [];
    for (const reference of schema.references || []) {
      const parentRows = rowsByScreen[reference.screen] || [];
      const parentSchema = HK_SCHEMA[reference.screen];
      const parentFieldKind = parentSchema.fields.find(field => field.key === reference.key)?.kind;
      const rowFieldKind = schema.fields.find(field => field.key === reference.field)?.kind;
      const parentValues = new Set(parentRows.map(row => normalized(row[reference.key], parentFieldKind)));
      rows.forEach((row, index) => {
        const value = normalized(row[reference.field], rowFieldKind || parentFieldKind);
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
