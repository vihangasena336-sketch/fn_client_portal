import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import { requireHumanResources } from "../../shared/middleware/require-auth.js";
import { validateHumanResourcesRow, validateHumanResourcesSnapshot } from "./hr.validation.js";

const hrSyncRouter = createModuleSyncRouter(
  "hr",
  requireHumanResources,
  "HR & Payroll",
  validateHumanResourcesRow,
  validateHumanResourcesSnapshot
);

hrSyncRouter.use(createModuleScreenSyncRouter(
  "hr",
  requireHumanResources,
  "HR & Payroll",
  validateHumanResourcesRow,
  validateHumanResourcesSnapshot
));

export default hrSyncRouter;
