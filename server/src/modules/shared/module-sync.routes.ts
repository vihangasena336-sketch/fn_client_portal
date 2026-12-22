import { Prisma } from "@prisma/client";
import { Router, type RequestHandler } from "express";
import { prisma } from "../../shared/db/prisma.js";
import { HttpError } from "../../shared/errors/http-error.js";
import { requireAuth } from "../../shared/middleware/require-auth.js";
import { RELATIONAL_SCREEN_ORDER } from "../relational-schema.js";
import {
  loadRelationalScreen,
  replaceRelationalModuleRows,
  validateRelationalRow
} from "./relational-persistence.js";

type ModuleKey = "fo" | "fin" | "hr" | "mnt" | "pos" | "acr" | "hk" | "bqt" | "mm" | "gs";
type DataRow = Record<string, unknown>;
type ScreenData = { rows: DataRow[]; notApplicable: boolean };
type ModuleValidator = (screenKey: string, row: unknown) => string | null;
type SnapshotValidator = (screens: Record<string, unknown[]>) => Array<{ screen: string; error: string }>;
type AdditionalValidator = (
  propertyCode: string,
  screens: Record<string, ScreenData>
) => Promise<Array<{ screen: string; error: string }>>;

const MAX_ROWS_PER_SAVE = 50000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function propertyCodeFromRequest(req: Express.Request): string {
  if (!req.auth?.propertyCode) throw new HttpError(401, "Session is invalid or expired.");
  return req.auth.propertyCode;
}

export function createModuleSyncRouter(
  moduleKey: ModuleKey,
  permission: RequestHandler,
  moduleTitle: string,
  validateModuleRow: ModuleValidator,
  validateSnapshot: SnapshotValidator,
  validateAdditional?: AdditionalValidator
): Router {
  const router = Router();
  const screenKeys: readonly string[] = RELATIONAL_SCREEN_ORDER[moduleKey];

  router.get(`/sync/${moduleKey}`, requireAuth, permission, async (req, res) => {
    const propertyCode = propertyCodeFromRequest(req);
    const propertyModule = await prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey } },
      select: { version: true }
    });
    if (!propertyModule) throw new HttpError(403, `${moduleTitle} is disabled for this property.`);

    const states = await prisma.propertyScreenState.findMany({
      where: { propertyCode, moduleKey },
      select: { screenKey: true, notApplicable: true }
    });
    const stateByScreen = new Map(states.map(state => [state.screenKey, state.notApplicable]));
    const screens: Record<string, { rows: Prisma.JsonValue[]; notApplicable: boolean }> = {};
    for (const screenKey of screenKeys) {
      const rows = await loadRelationalScreen(prisma, propertyCode, moduleKey, screenKey);
      screens[screenKey] = {
        rows: rows as Prisma.JsonValue[],
        notApplicable: stateByScreen.get(screenKey) ?? false
      };
    }
    res.status(200).json({ revision: propertyModule.version, screens });
  });

  router.put(`/sync/${moduleKey}`, requireAuth, permission, async (req, res) => {
    const propertyCode = propertyCodeFromRequest(req);
    if (!isRecord(req.body) || !isRecord(req.body.screens)) {
      throw new HttpError(400, "Request must include a screens object.");
    }

    const expectedRevision = req.body.revision;
    if (typeof expectedRevision !== "number" || !Number.isInteger(expectedRevision) || expectedRevision < 1) {
      throw new HttpError(400, `A valid ${moduleTitle} revision is required.`);
    }

    const providedScreens = Object.keys(req.body.screens);
    const errors: Array<{ screen: string; error: string }> = [];
    providedScreens.filter(screen => !screenKeys.includes(screen)).forEach(screen => {
      errors.push({ screen, error: `Unknown ${moduleTitle} screen.` });
    });
    screenKeys.filter(screen => !(screen in req.body.screens)).forEach(screen => {
      errors.push({ screen, error: "Screen data is required for a full module save." });
    });

    const screens: Record<string, ScreenData> = {};
    let totalRows = 0;
    for (const screenKey of screenKeys) {
      const screenData = req.body.screens[screenKey];
      if (
        !isRecord(screenData) ||
        !Array.isArray(screenData.rows) ||
        screenData.notApplicable !== undefined && typeof screenData.notApplicable !== "boolean"
      ) {
        errors.push({ screen: screenKey, error: "Screen rows must be an array and notApplicable must be a boolean." });
        continue;
      }

      const rows: DataRow[] = [];
      for (const [index, row] of screenData.rows.entries()) {
        const moduleError = validateModuleRow(screenKey, row);
        const relationalError = validateRelationalRow(moduleKey, screenKey, row);
        if (!isRecord(row) || moduleError || relationalError) {
          errors.push({
            screen: screenKey,
            error: `Row ${index + 1}: ${moduleError || relationalError || "must be an object."}`
          });
          continue;
        }
        rows.push(row);
        totalRows++;
        if (totalRows > MAX_ROWS_PER_SAVE) {
          errors.push({ screen: screenKey, error: `A save cannot exceed ${MAX_ROWS_PER_SAVE} rows.` });
          break;
        }
      }
      if (screenData.notApplicable === true && screenData.rows.length > 0) {
        errors.push({ screen: screenKey, error: "A screen marked not applicable cannot contain rows." });
      }
      screens[screenKey] = { rows, notApplicable: screenData.notApplicable === true };
    }

    const rowsByScreen: Record<string, unknown[]> = {};
    screenKeys.forEach(screenKey => { rowsByScreen[screenKey] = screens[screenKey]?.rows ?? []; });
    errors.push(...validateSnapshot(rowsByScreen));
    if (validateAdditional) errors.push(...await validateAdditional(propertyCode, screens));

    if (errors.length) {
      res.status(422).json({ errors });
      return;
    }

    await prisma.$transaction(async tx => {
      const claimed = await tx.propertyModule.updateMany({
        where: { propertyCode, moduleKey, enabled: true, version: expectedRevision },
        data: { version: { increment: 1 } }
      });
      if (claimed.count !== 1) {
        throw new HttpError(409, `${moduleTitle} data changed on the server. Load the latest copy before saving again.`);
      }

      await replaceRelationalModuleRows(tx, propertyCode, moduleKey, screens);
      await tx.propertyScreenState.deleteMany({ where: { propertyCode, moduleKey } });
      await tx.propertyScreenState.createMany({
        data: screenKeys.map(screenKey => ({
          propertyCode,
          moduleKey,
          screenKey,
          notApplicable: screens[screenKey].notApplicable
        }))
      });
    });

    res.status(200).json({ saved: totalRows, revision: expectedRevision + 1 });
  });

  return router;
}

const MAX_ROWS_PER_SCREEN_SAVE = 50000;

export function createModuleScreenSyncRouter(
  moduleKey: ModuleKey,
  permission: RequestHandler,
  moduleTitle: string,
  validateModuleRow: ModuleValidator,
  validateSnapshot: SnapshotValidator,
  validateAdditional?: AdditionalValidator
): Router {
  const router = Router();
  const screenKeys: readonly string[] = RELATIONAL_SCREEN_ORDER[moduleKey];

  router.put(`/sync/${moduleKey}/:screenKey`, requireAuth, permission, async (req, res) => {
    const propertyCode = propertyCodeFromRequest(req);
    const screenKey = Array.isArray(req.params.screenKey) ? req.params.screenKey[0] : req.params.screenKey;
    if (!screenKey || !screenKeys.includes(screenKey)) {
      throw new HttpError(404, `${moduleTitle} screen not found.`);
    }
    if (
      !isRecord(req.body) ||
      !Array.isArray(req.body.rows) ||
      req.body.notApplicable !== undefined && typeof req.body.notApplicable !== "boolean"
    ) {
      throw new HttpError(400, "Screen rows must be an array and notApplicable must be a boolean.");
    }

    const expectedRevision = req.body.revision;
    if (typeof expectedRevision !== "number" || !Number.isInteger(expectedRevision) || expectedRevision < 1) {
      throw new HttpError(400, `A valid ${moduleTitle} revision is required.`);
    }
    if (req.body.rows.length > MAX_ROWS_PER_SCREEN_SAVE) {
      throw new HttpError(422, `A screen save cannot exceed ${MAX_ROWS_PER_SCREEN_SAVE} rows.`);
    }

    const rows: DataRow[] = [];
    const errors: Array<{ screen: string; error: string }> = [];
    for (const [index, row] of req.body.rows.entries()) {
      const moduleError = validateModuleRow(screenKey, row);
      const relationalError = validateRelationalRow(moduleKey, screenKey, row);
      if (!isRecord(row) || moduleError || relationalError) {
        errors.push({
          screen: screenKey,
          error: `Row ${index + 1}: ${moduleError || relationalError || "must be an object."}`
        });
        continue;
      }
      rows.push(row);
    }
    const notApplicable = req.body.notApplicable === true;
    if (notApplicable && req.body.rows.length > 0) {
      errors.push({ screen: screenKey, error: "A screen marked not applicable cannot contain rows." });
    }
    if (errors.length) {
      res.status(422).json({ errors });
      return;
    }

    const storedStates = await prisma.propertyScreenState.findMany({
      where: { propertyCode, moduleKey },
      select: { screenKey: true, notApplicable: true }
    });
    const notApplicableByScreen = new Map(storedStates.map(state => [state.screenKey, state.notApplicable]));
    const screens: Record<string, ScreenData> = {};
    for (const key of screenKeys) {
      screens[key] = {
        rows: await loadRelationalScreen(prisma, propertyCode, moduleKey, key),
        notApplicable: notApplicableByScreen.get(key) ?? false
      };
    }
    screens[screenKey] = { rows, notApplicable };
    const rowsByScreen: Record<string, unknown[]> = {};
    for (const key of screenKeys) rowsByScreen[key] = screens[key].rows;
    const snapshotErrors = validateSnapshot(rowsByScreen);
    if (snapshotErrors.length) {
      res.status(422).json({ errors: snapshotErrors });
      return;
    }
    const additionalErrors = validateAdditional ? await validateAdditional(propertyCode, screens) : [];
    if (additionalErrors.length) {
      res.status(422).json({ errors: additionalErrors });
      return;
    }

    await prisma.$transaction(async tx => {
      const claimed = await tx.propertyModule.updateMany({
        where: { propertyCode, moduleKey, enabled: true, version: expectedRevision },
        data: { version: { increment: 1 } }
      });
      if (claimed.count !== 1) {
        throw new HttpError(409, `${moduleTitle} data changed on the server. Load the latest copy before saving again.`);
      }

      await replaceRelationalModuleRows(tx, propertyCode, moduleKey, screens);
      await tx.propertyScreenState.upsert({
        where: {
          propertyCode_moduleKey_screenKey: { propertyCode, moduleKey, screenKey }
        },
        update: { notApplicable },
        create: { propertyCode, moduleKey, screenKey, notApplicable }
      });
    });

    res.status(200).json({ saved: rows.length, revision: expectedRevision + 1 });
  });

  return router;
}

