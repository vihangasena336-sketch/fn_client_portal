import { HR_SCHEMA } from "./hr.schema.js";

type DataRow = Record<string, unknown>;

function isRecord(value: unknown): value is DataRow {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateHumanResourcesRow(screenKey: string, value: unknown): string | null {
  const schema = HR_SCHEMA[screenKey];
  if (!schema || !isRecord(value)) return null;

  for (const field of schema.fields) {
    const cell = value[field.key];
    if (cell === null || cell === undefined || cell === "") continue;
    const text = String(cell);

    if (field.minLength !== undefined && text.length < field.minLength) {
      return `Field "${field.key}" must be at least ${field.minLength} characters.`;
    }
    if (field.choices && !field.choices.includes(text)) {
      return `Field "${field.key}" must use an allowed value.`;
    }
    if (field.min !== undefined || field.max !== undefined) {
      const number = Number(cell);
      if (
        !Number.isFinite(number) ||
        field.min !== undefined && number < field.min ||
        field.max !== undefined && number > field.max
      ) {
        return `Field "${field.key}" must be between ${field.min ?? "-infinity"} and ${field.max ?? "infinity"}.`;
      }
    }
  }
  return null;
}

export function validateHumanResourcesSnapshot(
  screens: Record<string, unknown[]>
): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  const normalized = (value: unknown) => String(value ?? "").trim().toLocaleLowerCase("en-US");

  for (const [screenKey, schema] of Object.entries(HR_SCHEMA)) {
    const rows = (screens[screenKey] || []).filter(isRecord);
    if (rows.length > schema.maxRows) {
      errors.push({
        screen: screenKey,
        error: `This screen allows at most ${schema.maxRows} rows.`
      });
    }

    for (const fields of schema.unique) {
      const seen = new Set<string>();
      rows.forEach((row, index) => {
        const value = fields.map(field => normalized(row[field])).join("\0");
        if (!value.replace(/\0/g, "")) return;
        if (seen.has(value)) {
          errors.push({
            screen: screenKey,
            error: `Row ${index + 1} duplicates unique field(s): ${fields.join(", ")}.`
          });
        } else {
          seen.add(value);
        }
      });
    }

    for (const reference of schema.references || []) {
      const parentRows = (screens[reference.screen] || []).filter(isRecord);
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
