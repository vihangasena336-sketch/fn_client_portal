import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import { requireMaintenance } from "../../shared/middleware/require-auth.js";
import { validateMaintenanceRow, validateMaintenanceSnapshot } from "./mnt.validation.js";

const mntSyncRouter = createModuleSyncRouter(
  "mnt",
  requireMaintenance,
  "Maintenance Management",
  validateMaintenanceRow,
  validateMaintenanceSnapshot
);

mntSyncRouter.use(createModuleScreenSyncRouter(
  "mnt",
  requireMaintenance,
  "Maintenance Management",
  validateMaintenanceRow,
  validateMaintenanceSnapshot
));

export default mntSyncRouter;
