import { Prisma, type ModuleKey } from "@prisma/client";
import { Router } from "express";
import { prisma } from "../../shared/db/prisma.js";
import { HttpError } from "../../shared/errors/http-error.js";
import { requireAuth, requireIdsAdmin } from "../../shared/middleware/require-auth.js";
import { RELATIONAL_SCREEN_ORDER } from "../relational-schema.js";
import { loadRelationalScreen } from "../shared/relational-persistence.js";
import { ADMIN_MODULE_KEYS, parseAdminPropertyInput, type AdminPropertyInput } from "./admin-property-input.js";
import { setPropertyModules } from "./property-modules.service.js";

const adminPropertyRouter = Router();
const propertyInclude = { modules: { orderBy: { moduleKey: "asc" as const } } };
const relationalModuleKeys = Object.keys(RELATIONAL_SCREEN_ORDER) as ModuleKey[];

function isRelationalModuleKey(value: string): value is ModuleKey {
  return relationalModuleKeys.some(moduleKey => moduleKey === value);
}

function propertyView(property: {
  propertyCode: string;
  name: string;
  edition: string | null;
  activationExpiresAt: Date | null;
  frontOfficeRoomLimit: number | null;
  posOutletLimit: number | null;
  banquetVenueLimit: number | null;
  modules: Array<{ moduleKey: ModuleKey; enabled: boolean }>;
}) {
  return {
    propertyCode: property.propertyCode,
    name: property.name,
    edition: property.edition,
    activationExpiresAt: property.activationExpiresAt?.toISOString().slice(0, 10) ?? null,
    frontOfficeRoomLimit: property.frontOfficeRoomLimit,
    posOutletLimit: property.posOutletLimit,
    banquetVenueLimit: property.banquetVenueLimit,
    modules: property.modules.map(module => ({ key: module.moduleKey, enabled: module.enabled }))
  };
}

function propertyData(input: AdminPropertyInput) {
  return {
    name: input.name,
    edition: input.edition,
    activationExpiresAt: input.activationExpiresAt,
    frontOfficeRoomLimit: input.frontOfficeRoomLimit,
    posOutletLimit: input.posOutletLimit,
    banquetVenueLimit: input.banquetVenueLimit
  };
}

adminPropertyRouter.use("/admin", requireAuth, requireIdsAdmin);

adminPropertyRouter.get("/admin/properties", async (_req, res) => {
  const properties = await prisma.property.findMany({
    include: propertyInclude,
    orderBy: [{ name: "asc" }, { propertyCode: "asc" }]
  });
  res.status(200).json({ properties: properties.map(propertyView) });
});

adminPropertyRouter.get("/admin/properties/:propertyCode/export/:moduleKey", async (req, res) => {
  const propertyCode = req.params.propertyCode;
  if (!isRelationalModuleKey(req.params.moduleKey)) {
    throw new HttpError(404, "Module export is not available.");
  }
  const moduleKey = req.params.moduleKey;

  const property = await prisma.property.findUnique({
    where: { propertyCode },
    select: { propertyCode: true, name: true }
  });
  if (!property) throw new HttpError(404, "Property not found.");

  const module = await prisma.propertyModule.findUnique({
    where: { propertyCode_moduleKey: { propertyCode, moduleKey } },
    select: { version: true }
  });
  if (!module) throw new HttpError(404, "Module data is not configured for this property.");

  const states = await prisma.propertyScreenState.findMany({
    where: { propertyCode, moduleKey },
    select: { screenKey: true, notApplicable: true }
  });
  const stateByScreen = new Map(states.map(state => [state.screenKey, state.notApplicable]));
  const screens: Record<string, { rows: Record<string, unknown>[]; notApplicable: boolean }> = {};
  for (const screenKey of RELATIONAL_SCREEN_ORDER[moduleKey]) {
    screens[screenKey] = {
      rows: await loadRelationalScreen(prisma, propertyCode, moduleKey, screenKey),
      notApplicable: stateByScreen.get(screenKey) ?? false
    };
  }

  res.status(200).json({
    property,
    moduleKey,
    revision: module.version,
    screens
  });
});

adminPropertyRouter.post("/admin/properties", async (req, res) => {
  const input = parseAdminPropertyInput(req.body, true);
  const propertyCode = input.propertyCode;
  if (!propertyCode) throw new HttpError(400, "Property code is required.");
  try {
    const property = await prisma.$transaction(async tx => {
      await tx.property.create({ data: { propertyCode, ...propertyData(input) } });
      await tx.propertyModule.createMany({
        data: ADMIN_MODULE_KEYS.map(moduleKey => ({
          propertyCode,
          moduleKey,
          enabled: input.modules.includes(moduleKey)
        }))
      });
      return tx.property.findUniqueOrThrow({ where: { propertyCode }, include: propertyInclude });
    });
    res.status(201).json({ property: propertyView(property) });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new HttpError(409, "A property with that code already exists.");
    }
    throw error;
  }
});

adminPropertyRouter.patch("/admin/properties/:propertyCode", async (req, res) => {
  const propertyCode = req.params.propertyCode;
  const input = parseAdminPropertyInput(req.body, false);
  const existing = await prisma.property.findUnique({ where: { propertyCode }, select: { propertyCode: true } });
  if (!existing) throw new HttpError(404, "Property not found.");

  const property = await prisma.$transaction(async tx => {
    await tx.property.update({ where: { propertyCode }, data: propertyData(input) });
    await setPropertyModules(tx, propertyCode, input.modules);
    return tx.property.findUniqueOrThrow({ where: { propertyCode }, include: propertyInclude });
  });
  res.status(200).json({ property: propertyView(property) });
});

export default adminPropertyRouter;
