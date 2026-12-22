import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import { requireHousekeeping } from "../../shared/middleware/require-auth.js";
import { validateHousekeepingRow, validateHousekeepingSnapshot } from "./hk.validation.js";

const hkSyncRouter = createModuleSyncRouter(
  "hk",
  requireHousekeeping,
  "Housekeeping & Laundry",
  validateHousekeepingRow,
  validateHousekeepingSnapshot
);

hkSyncRouter.use(createModuleScreenSyncRouter(
  "hk",
  requireHousekeeping,
  "Housekeeping & Laundry",
  validateHousekeepingRow,
  validateHousekeepingSnapshot
));

export default hkSyncRouter;
