import { MAINTENANCE_SCHEMA } from "./mnt.schema.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateMaintenanceRow(screenKey: string, value: unknown): string | null {
  const schema = MAINTENANCE_SCHEMA[screenKey as keyof typeof MAINTENANCE_SCHEMA];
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

  if ("allowedValues" in schema) {
    for (const [field, values] of Object.entries(schema.allowedValues)) {
      const cell = String(value[field] ?? "").toUpperCase();
      if (!values.some(allowed => allowed.toUpperCase() === cell)) {
        return `Field "${field}" must use an allowed value.`;
      }
    }
  }

  if ("ranges" in schema) {
    for (const range of schema.ranges) {
      const number = Number(value[range.field]);
      const minimum = "min" in range ? range.min : undefined;
      const maximum = "max" in range ? range.max : undefined;
      if (
        !Number.isFinite(number) ||
        minimum !== undefined && number < minimum ||
        maximum !== undefined && number > maximum
      ) {
        return `Field "${range.field}" must be between ${minimum ?? "-infinity"} and ${maximum ?? "infinity"}.`;
      }
    }
  }
  return null;
}

export function validateMaintenanceSnapshot(
  screens: Record<string, unknown[]>
): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  for (const [screenKey, values] of Object.entries(screens)) {
    const schema = MAINTENANCE_SCHEMA[screenKey as keyof typeof MAINTENANCE_SCHEMA];
    if (!schema) continue;
    const rows = values.filter(isRecord);

    for (const fields of schema.unique) {
      const seen = new Set<string>();
      rows.forEach((row, index) => {
        const value = fields.map(field => String(row[field] ?? "").trim().toLocaleLowerCase("en-US")).join("\0");
        if (!value) return;
        if (seen.has(value)) {
          errors.push({
            screen: screenKey,
            error: `Row ${index + 1} duplicates unique field(s): ${fields.join(", ")}.`
          });
        } else seen.add(value);
      });
    }

    if ("references" in schema) {
      for (const reference of schema.references) {
        const parentRows = (screens[reference.screen] || []).filter(isRecord);
        const parentValues = new Set(
          parentRows.map(row => String(row[reference.key] ?? "").trim().toLocaleLowerCase("en-US"))
        );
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
