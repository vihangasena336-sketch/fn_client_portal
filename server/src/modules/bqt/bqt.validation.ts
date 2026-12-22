import { BQT_SCHEMA } from "./bqt.schema.js";

type DataRow = Record<string, unknown>;

function isRecord(value: unknown): value is DataRow {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalized(value: unknown, kind?: string): string {
  const text = String(value ?? "").trim();
  if (kind === "int" && text && Number.isSafeInteger(Number(text))) return String(Number(text));
  if (kind === "decimal" && /^-?\d+(?:\.\d+)?$/.test(text)) {
    const [integer = "", fraction = ""] = text.replace(/^-/, "").split(".");
    const sign = text.startsWith("-") ? "-" : "";
    const normalizedInteger = integer.replace(/^0+(?=\d)/, "");
    const normalizedFraction = fraction.replace(/0+$/, "");
    if (normalizedInteger === "0" && !normalizedFraction) return "0";
    return `${sign}${normalizedInteger}.${normalizedFraction}`.replace(/\.$/, "");
  }
  return text.toLocaleLowerCase("en-US");
}

export function validateBanquetRow(screenKey: string, value: unknown): string | null {
  if (!BQT_SCHEMA[screenKey]) return "Screen does not have a Banquets field schema.";
  if (!isRecord(value)) return "Row must be an object.";
  return null;
}

export function validateBanquetSnapshot(
  screens: Record<string, unknown[]>
): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  const rowsByScreen: Record<string, DataRow[]> = {};

  for (const [screenKey, schema] of Object.entries(BQT_SCHEMA)) {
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

  for (const [screenKey, schema] of Object.entries(BQT_SCHEMA)) {
    const rows = rowsByScreen[screenKey] || [];
    for (const reference of schema.references) {
      const parentSchema = BQT_SCHEMA[reference.screen];
      const parentRows = rowsByScreen[reference.screen] || [];
      const childField = schema.fields.find(field => field.key === reference.field);
      const parentField = parentSchema.fields.find(field => field.key === reference.key);

      rows.forEach((row, index) => {
        const value = normalized(row[reference.field], childField?.kind || parentField?.kind);
        if (!value) return;
        const matchBy = reference.matchBy;
        const candidateParents = matchBy
          ? parentRows.filter(parent => normalized(
              parent[matchBy.parentField],
              parentSchema.fields.find(field => field.key === matchBy.parentField)?.kind
            ) === normalized(
              row[matchBy.field],
              schema.fields.find(field => field.key === matchBy.field)?.kind
            ))
          : parentRows;
        const exists = candidateParents.some(parent => normalized(parent[reference.key], parentField?.kind) === value);
        if (!exists) {
          errors.push({
            screen: screenKey,
            error: `Row ${index + 1} references missing ${reference.screen} value "${String(row[reference.field])}" in ${reference.field}.`
          });
        }
      });
    }

    for (const rule of schema.rules) {
      rows.forEach((row, index) => {
        const left = row[rule.a];
        const right = row[rule.b];
        if (left === null || left === undefined || left === "" || right === null || right === undefined || right === "") return;
        if (Number(left) > Number(right)) errors.push({ screen: screenKey, error: `Row ${index + 1}: ${rule.message}` });
      });
    }
  }

  return errors;
}

export function validateBanquetScreenStates(
  screens: Record<string, { rows: DataRow[]; notApplicable: boolean }>
): Array<{ screen: string; error: string }> {
  return Object.entries(screens)
    .filter(([screenKey, state]) => state.notApplicable && !BQT_SCHEMA[screenKey]?.optional)
    .map(([screen]) => ({ screen, error: "Only optional screens can be marked not applicable." }));
}

export function validateBanquetVenueLimit(
  screens: Record<string, { rows: DataRow[]; notApplicable: boolean }>,
  limit: number
): Array<{ screen: string; error: string }> {
  const venueRows = screens.function_room_1?.rows || [];
  if (venueRows.length <= limit) return [];
  return [{
    screen: "function_room_1",
    error: `This property is licensed for ${limit} banquet venues; ${venueRows.length} are entered.`
  }];
}
