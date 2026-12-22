import type { ModuleKey } from "@prisma/client";
import { HttpError } from "../../shared/errors/http-error.js";

export const ADMIN_MODULE_KEYS = ["gs", "fo", "pos", "acr", "fin", "hk", "bqt", "mm", "hr", "mnt"] as const satisfies readonly ModuleKey[];

export const ADMIN_EDITIONS = {
  Genie: ["gs", "fo", "pos", "acr", "mm"],
  Express: ["gs", "fo", "pos", "acr", "mm", "bqt", "fin", "hk", "hr"],
  Professional: ["gs", "fo", "pos", "acr", "mm", "bqt", "fin", "hk", "hr", "mnt"]
} as const satisfies Record<string, readonly ModuleKey[]>;

export type AdminEdition = keyof typeof ADMIN_EDITIONS;

export interface AdminPropertyInput {
  propertyCode?: string;
  name: string;
  edition: AdminEdition;
  activationExpiresAt: Date;
  frontOfficeRoomLimit: number;
  posOutletLimit: number | null;
  banquetVenueLimit: number | null;
  modules: ModuleKey[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isModuleKey(value: unknown): value is ModuleKey {
  return typeof value === "string" && ADMIN_MODULE_KEYS.some(moduleKey => moduleKey === value);
}

function parseLimit(value: unknown, label: string, required: boolean): number | null {
  if (value === null || value === undefined || value === "") {
    if (required) throw new HttpError(400, `${label} is required for the selected modules.`);
    return null;
  }
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 100000) {
    throw new HttpError(400, `${label} must be a whole number from 1 to 100000.`);
  }
  return value;
}

function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function parseAdminPropertyInput(value: unknown, requirePropertyCode: boolean): AdminPropertyInput {
  if (!isRecord(value)) throw new HttpError(400, "A JSON request body is required.");

  const propertyCode = typeof value.propertyCode === "string" ? value.propertyCode.trim() : "";
  const name = typeof value.name === "string" ? value.name.trim() : "";
  const editionText = typeof value.edition === "string" ? value.edition.trim() : "";
  const edition = (Object.keys(ADMIN_EDITIONS) as AdminEdition[])
    .find(candidate => candidate.toLowerCase() === editionText.toLowerCase());
  const activationExpiresAt = value.activationExpiresAt;

  if (requirePropertyCode && (!propertyCode || propertyCode.length > 30)) {
    throw new HttpError(400, "Property code is required and must be 30 characters or fewer.");
  }
  if (!name || name.length > 120) {
    throw new HttpError(400, "Property name is required and must be 120 characters or fewer.");
  }
  if (!edition) throw new HttpError(400, "Choose a supported IDS version.");
  if (!isDate(activationExpiresAt) || activationExpiresAt < new Date().toISOString().slice(0, 10)) {
    throw new HttpError(400, "Activation expiry must be a valid date from today onwards.");
  }
  if (!Array.isArray(value.modules) || !value.modules.every(isModuleKey) ||
      value.modules.length !== new Set(value.modules).size) {
    throw new HttpError(400, "Choose valid IDS modules without duplicates.");
  }

  const modules = value.modules as ModuleKey[];
  if (!ADMIN_EDITIONS[edition].every(moduleKey => modules.includes(moduleKey))) {
    throw new HttpError(400, `The ${edition} version's included modules cannot be removed.`);
  }

  const frontOfficeRoomLimit = parseLimit(value.frontOfficeRoomLimit, "Front Office room limit", modules.includes("fo"));
  const posOutletLimit = parseLimit(value.posOutletLimit, "POS outlet limit", modules.includes("pos"));
  const banquetVenueLimit = parseLimit(value.banquetVenueLimit, "Banquet venue limit", modules.includes("bqt"));
  if (frontOfficeRoomLimit === null) {
    throw new HttpError(400, "Front Office is required by every IDS version.");
  }

  return {
    ...(requirePropertyCode ? { propertyCode } : {}),
    name,
    edition,
    activationExpiresAt: new Date(`${activationExpiresAt}T00:00:00.000Z`),
    frontOfficeRoomLimit,
    posOutletLimit,
    banquetVenueLimit,
    modules
  };
}
