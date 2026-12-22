import { Router } from "express";
import type { ModuleKey } from "@prisma/client";
import { prisma } from "../../shared/db/prisma.js";
import { HttpError } from "../../shared/errors/http-error.js";
import { requireAuth, requireIdsAdmin } from "../../shared/middleware/require-auth.js";
import { ADMIN_EDITIONS, ADMIN_MODULE_KEYS, type AdminEdition } from "./admin-property-input.js";
import { setPropertyModules } from "./property-modules.service.js";

const propertyRouter = Router();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isModuleKey(value: unknown): value is ModuleKey {
  return typeof value === "string" && ADMIN_MODULE_KEYS.some(moduleKey => moduleKey === value);
}

function requiredLimit(value: unknown, label: string): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 100000) {
    throw new HttpError(400, `${label} must be an integer from 1 to 100000.`);
  }
  return value;
}

propertyRouter.put("/property/settings", requireAuth, requireIdsAdmin, async (req, res) => {
  if (!isRecord(req.body)) throw new HttpError(400, "A JSON request body is required.");
  const editionText = typeof req.body.edition === "string" ? req.body.edition.trim() : "";
  const edition = (Object.keys(ADMIN_EDITIONS) as AdminEdition[])
    .find(candidate => candidate.toLowerCase() === editionText.toLowerCase());
  const activationExpiresAt = req.body.activationExpiresAt;
  const modulesValue = req.body.modules;

  if (!edition) throw new HttpError(400, "Choose a supported IDS version.");
  let modules: ModuleKey[];
  if (modulesValue === undefined) {
    modules = [...ADMIN_EDITIONS[edition]];
  } else {
    if (!Array.isArray(modulesValue) || !modulesValue.every(isModuleKey) ||
        modulesValue.length !== new Set(modulesValue).size) {
      throw new HttpError(400, "Choose valid IDS modules without duplicates.");
    }
    modules = modulesValue;
  }
  if (!ADMIN_EDITIONS[edition].every(moduleKey => modules.includes(moduleKey))) {
    throw new HttpError(400, `The ${edition} version's included modules cannot be removed.`);
  }
  const roomLimit = requiredLimit(req.body.frontOfficeRoomLimit, "Front Office room limit");
  const posOutletLimit = modules.includes("pos") ? requiredLimit(req.body.posOutletLimit, "POS outlet limit") : null;
  const banquetVenueLimit = modules.includes("bqt") ? requiredLimit(req.body.banquetVenueLimit, "Banquet venue limit") : null;
  if (!isDate(activationExpiresAt) || activationExpiresAt < new Date().toISOString().slice(0, 10)) {
    throw new HttpError(400, "Activation expiry must be a valid date from today onwards.");
  }

  const code = req.auth?.propertyCode;
  if (!code) throw new HttpError(401, "Session is invalid or expired.");
  const property = await prisma.$transaction(async tx => {
    const saved = await tx.property.update({
      where: { propertyCode: code },
      data: {
        edition,
        frontOfficeRoomLimit: roomLimit,
        posOutletLimit,
        banquetVenueLimit,
        activationExpiresAt: new Date(`${activationExpiresAt}T00:00:00.000Z`)
      }
    });
    await setPropertyModules(tx, code, modules);
    return saved;
  });

  res.status(200).json({
    edition: property.edition,
    frontOfficeRoomLimit: property.frontOfficeRoomLimit,
    posOutletLimit: property.posOutletLimit,
    banquetVenueLimit: property.banquetVenueLimit,
    activationExpiresAt: property.activationExpiresAt?.toISOString().slice(0, 10) ?? null,
    modules
  });
});

export default propertyRouter;
