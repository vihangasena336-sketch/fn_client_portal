import { prisma } from "../../shared/db/prisma.js";
import { HttpError } from "../../shared/errors/http-error.js";
import { requireBanquets } from "../../shared/middleware/require-auth.js";
import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import {
  validateBanquetRow,
  validateBanquetScreenStates,
  validateBanquetSnapshot,
  validateBanquetVenueLimit
} from "./bqt.validation.js";

async function validateBanquetAdditional(
  propertyCode: string,
  screens: Record<string, { rows: Record<string, unknown>[]; notApplicable: boolean }>
): Promise<Array<{ screen: string; error: string }>> {
  const property = await prisma.property.findUnique({
    where: { propertyCode },
    select: { banquetVenueLimit: true }
  });
  if (!property) throw new HttpError(404, "Property not found.");
  if (!property.banquetVenueLimit || property.banquetVenueLimit < 1) {
    throw new HttpError(403, "The Banquets venue licence has not been configured.");
  }
  return [
    ...validateBanquetScreenStates(screens),
    ...validateBanquetVenueLimit(screens, property.banquetVenueLimit)
  ];
}

const bqtSyncRouter = createModuleSyncRouter(
  "bqt",
  requireBanquets,
  "Banquets",
  validateBanquetRow,
  validateBanquetSnapshot,
  validateBanquetAdditional
);

bqtSyncRouter.use(createModuleScreenSyncRouter(
  "bqt",
  requireBanquets,
  "Banquets",
  validateBanquetRow,
  validateBanquetSnapshot,
  validateBanquetAdditional
));

export default bqtSyncRouter;
