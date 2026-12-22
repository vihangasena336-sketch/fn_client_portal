import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import { validateFrontOfficeRow, validateFrontOfficeSnapshot } from "./fo.validation.js";
import { requireFrontOffice } from "../../shared/middleware/require-auth.js";
import { prisma } from "../../shared/db/prisma.js";
import { HttpError } from "../../shared/errors/http-error.js";

async function validateRoomLicense(
  propertyCode: string,
  screens: Record<string, { rows: Array<Record<string, unknown>> }>
): Promise<Array<{ screen: string; error: string }>> {
  const property = await prisma.property.findUnique({
    where: { propertyCode },
    select: { frontOfficeRoomLimit: true }
  });
  if (!property) throw new HttpError(404, "Property not found.");
  if (!property.frontOfficeRoomLimit) return [];

  const roomRows = screens.room_master?.rows ?? [];
  const roomTypeRows = screens.room_types?.rows ?? [];
  const roomTypeTotal = roomTypeRows.reduce((total, row) => total + Number(row.TotalRooms), 0);
  const errors: Array<{ screen: string; error: string }> = [];
  if (roomRows.length > property.frontOfficeRoomLimit) {
    errors.push({
      screen: "room_master",
      error: `Room count exceeds the licensed limit of ${property.frontOfficeRoomLimit}.`
    });
  }
  if (roomTypeTotal > property.frontOfficeRoomLimit) {
    errors.push({
      screen: "room_types",
      error: `Room-type total exceeds the licensed limit of ${property.frontOfficeRoomLimit}.`
    });
  }
  return errors;
}

const foSyncRouter = createModuleSyncRouter(
  "fo",
  requireFrontOffice,
  "Front Office",
  validateFrontOfficeRow,
  validateFrontOfficeSnapshot,
  validateRoomLicense
);

foSyncRouter.use(createModuleScreenSyncRouter(
  "fo",
  requireFrontOffice,
  "Front Office",
  validateFrontOfficeRow,
  validateFrontOfficeSnapshot,
  validateRoomLicense
));

export default foSyncRouter;
