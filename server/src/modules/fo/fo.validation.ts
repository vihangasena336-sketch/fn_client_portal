import { FRONT_OFFICE_SCHEMA } from "./fo.schema.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateFrontOfficeRow(screenKey: string, value: unknown): string | null {
  const schema = FRONT_OFFICE_SCHEMA[screenKey as keyof typeof FRONT_OFFICE_SCHEMA];
  if (!isRecord(value)) return "Row must be a JSON object.";
  if (!schema) return "Screen does not have a server-side field schema.";

  const allowedFields = new Set<string>(schema.fields);
  for (const [key, cell] of Object.entries(value)) {
    if (key === "@dyn" && "dynamicFields" in schema && schema.dynamicFields) {
      if (!isRecord(cell) || !Object.values(cell).every(item => typeof item === "string" && item.length <= 2000)) {
        return "Dynamic field values must be strings of 2000 characters or fewer.";
      }
      continue;
    }
    if (!allowedFields.has(key)) return `Unknown field "${key}".`;
    if (
      cell === null ||
      typeof cell === "string" && cell.length <= 2000 ||
      typeof cell === "boolean" ||
      typeof cell === "number" && Number.isFinite(cell)
    ) continue;
    return `Field "${key}" must contain a scalar value of 2000 characters or fewer.`;
  }

  for (const key of schema.required) {
    const cell = value[key];
    if (cell === null || cell === undefined || String(cell).trim() === "") {
      return `Required field "${key}" is missing.`;
    }
  }

  if (screenKey === "room_types") {
    for (const key of ["TotalRooms", "MaximumPax", "GroupCount"]) {
      if (value[key] === null || value[key] === undefined || value[key] === "") continue;
      const count = Number(value[key]);
      if (!Number.isInteger(count) || count < 0) {
        return `Field "${key}" must be a non-negative whole number.`;
      }
    }

    for (const key of ["OverBookingPct", "AdvancePct", "CancellationPct", "RetentionChargePct"]) {
      if (value[key] === null || value[key] === undefined || value[key] === "") continue;
      const percentage = Number(value[key]);
      if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
        return `Field "${key}" must be between 0 and 100.`;
      }
    }
  }

  if (screenKey === "room_master" && value.MaxPax !== null && value.MaxPax !== undefined && value.MaxPax !== "") {
    const maxPax = Number(value.MaxPax);
    if (!Number.isInteger(maxPax) || maxPax < 0) {
      return 'Field "MaxPax" must be a non-negative whole number.';
    }
  }

  if (screenKey === "reservations_1") {
    for (const key of [
      "SingleRoomsBooked",
      "DoubleRoomsBooked",
      "TripleRoomsBooked",
      "QuadrupleRoomsBooked",
      "MainPax",
      "ExtraPax"
    ]) {
      if (value[key] === null || value[key] === undefined || value[key] === "") continue;
      const count = Number(value[key]);
      if (!Number.isInteger(count) || count < 0) {
        return `Field "${key}" must be a non-negative whole number.`;
      }
    }

    if (value.DiscountPct !== null && value.DiscountPct !== undefined && value.DiscountPct !== "") {
      const discount = Number(value.DiscountPct);
      if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
        return 'Field "DiscountPct" must be between 0 and 100.';
      }
    }
  }
  return null;
}

export function validateFrontOfficeSnapshot(screens: Record<string, unknown[]>): Array<{ screen: string; error: string }> {
  const errors: Array<{ screen: string; error: string }> = [];
  for (const [screenKey, values] of Object.entries(screens)) {
    const schema = FRONT_OFFICE_SCHEMA[screenKey as keyof typeof FRONT_OFFICE_SCHEMA];
    if (!schema) continue;
    const rows = values.filter(isRecord);

    if ("unique" in schema) {
      for (const fields of schema.unique) {
        const seen = new Set<string>();
        rows.forEach((row, index) => {
          const value = fields.map(field => String(row[field] ?? "").trim().toLocaleLowerCase("en-US")).join("\u0000");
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
        const parentValues = new Set(parentRows.map(row =>
          String(row[reference.key] ?? "").trim().toLocaleLowerCase("en-US")
        ));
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

  for (const [screenKey, fromField, toField, label] of [
    ["room_rate_master", "ApplicableFrom", "ApplicableTo", "rate applicability"],
    ["reservations_1", "ArrivalDate", "DepartureDate", "reservation stay"]
  ] as const) {
    (screens[screenKey] || []).filter(isRecord).forEach((row, index) => {
      const from = String(row[fromField] ?? "");
      const to = String(row[toField] ?? "");
      if (from && to && from > to) {
        errors.push({
          screen: screenKey,
          error: `Row ${index + 1}: ${label} start date must be on or before its end date.`
        });
      }
    });
  }

  return errors;
}
