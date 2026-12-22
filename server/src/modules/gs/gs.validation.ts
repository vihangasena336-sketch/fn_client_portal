import { GS_SCHEMA, GS_SCREEN_ORDER } from "./gs.schema.js";

type DataRow = Record<string, unknown>;

function isRecord(value: unknown): value is DataRow {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalized(value: unknown, kind?: string): string {
  const text = String(value ?? "").trim();
  if (kind === "int" && text && Number.isSafeInteger(Number(text))) return String(Number(text));
  if (kind === "decimal" && /^-?\d+(?:\.\d+)?$/.test(text)) {
    const [integer = "", fraction = ""] = text.replace(/^-/, "").split(".");
    const normalizedInteger = integer.replace(/^0+(?=\d)/, "");
    const normalizedFraction = fraction.replace(/0+$/, "");
    if (normalizedInteger === "0" && !normalizedFraction) return "0";
    return `${text.startsWith("-") ? "-" : ""}${normalizedInteger}.${normalizedFraction}`.replace(/\.$/, "");
  }
  return text.toLocaleLowerCase("en-US");
}

export function validateGeneralSetupRow(screenKey: string, value: unknown): string | null {
  if (!GS_SCHEMA[screenKey]) return "Screen does not have a General Setup field schema.";
  if (!isRecord(value)) return "Row must be an object.";
  return null;
}

export function validateGeneralSetupSnapshot(
  screens: Record<string, unknown[]>
): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  const rowsByScreen: Record<string, DataRow[]> = {};

  for (const screenKey of GS_SCREEN_ORDER) {
    const schema = GS_SCHEMA[screenKey];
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

  for (const screenKey of GS_SCREEN_ORDER) {
    const schema = GS_SCHEMA[screenKey];
    const rows = rowsByScreen[screenKey] || [];
    for (const reference of schema.references) {
      const parentSchema = GS_SCHEMA[reference.screen];
      const parentRows = rowsByScreen[reference.screen] || [];
      const childField = schema.fields.find(field => field.key === reference.field);
      const parentField = parentSchema?.fields.find(field => field.key === reference.key);
      const parentValues = new Set(parentRows.map(row => normalized(row[reference.key], parentField?.kind)));
      rows.forEach((row, index) => {
        const value = normalized(row[reference.field], childField?.kind || parentField?.kind);
        if (value && !parentValues.has(value)) {
          errors.push({
            screen: screenKey,
            error: `Row ${index + 1} references missing ${reference.screen} value "${String(row[reference.field])}" in ${reference.field}.`
          });
        }
      });
    }
  }

  const taxCodes = new Set((rowsByScreen.tax_codes || []).map(row => normalized(row.TaxCode)));
  (rowsByScreen.tax_structures || []).forEach((row, index) => {
    const dynamic = row["@dyn"];
    if (!isRecord(dynamic)) return;
    for (const taxCode of Object.keys(dynamic)) {
      if (!taxCodes.has(normalized(taxCode))) {
        errors.push({
          screen: "tax_structures",
          error: `Row ${index + 1} references missing tax code "${taxCode}" in its tax rates.`
        });
      }
    }
  });

  return errors;
}

export function validateGeneralSetupScreenStates(
  screens: Record<string, { rows: DataRow[]; notApplicable: boolean }>
): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  for (const screenKey of GS_SCREEN_ORDER) {
    const state = screens[screenKey];
    if (!state?.notApplicable) continue;
    if (!GS_SCHEMA[screenKey].optional) {
      errors.push({ screen: screenKey, error: "Only optional screens can be marked not applicable." });
    }
    if (state.rows.length) {
      errors.push({ screen: screenKey, error: "A screen marked not applicable cannot contain rows." });
    }
  }
  return errors;
}
