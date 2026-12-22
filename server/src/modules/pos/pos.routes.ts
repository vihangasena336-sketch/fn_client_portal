import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import { requirePointOfSale } from "../../shared/middleware/require-auth.js";
import { prisma } from "../../shared/db/prisma.js";
import { HttpError } from "../../shared/errors/http-error.js";
import { validatePointOfSaleRow, validatePointOfSaleSnapshot } from "./pos.validation.js";

async function validateOutletLicense(
  propertyCode: string,
  screens: Record<string, { rows: Array<Record<string, unknown>> }>
): Promise<Array<{ screen: string; error: string }>> {
  const property = await prisma.property.findUnique({
    where: { propertyCode },
    select: { posOutletLimit: true }
  });
  if (!property) throw new HttpError(404, "Property not found.");
  if (!property.posOutletLimit) return [];

  const outletRows = screens.setup_outlets?.rows ?? [];
  if (outletRows.length <= property.posOutletLimit) return [];
  return [{
    screen: "setup_outlets",
    error: `Outlet count exceeds the licensed limit of ${property.posOutletLimit}.`
  }];
}

const posSyncRouter = createModuleSyncRouter(
  "pos",
  requirePointOfSale,
  "Point of Sale",
  validatePointOfSaleRow,
  validatePointOfSaleSnapshot,
  validateOutletLicense
);

posSyncRouter.use(createModuleScreenSyncRouter(
  "pos",
  requirePointOfSale,
  "Point of Sale",
  validatePointOfSaleRow,
  validatePointOfSaleSnapshot,
  validateOutletLicense
));

export default posSyncRouter;
