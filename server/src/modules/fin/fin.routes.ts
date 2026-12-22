import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import { requireFinance } from "../../shared/middleware/require-auth.js";
import { validateFinanceRow, validateFinanceSnapshot } from "./fin.validation.js";

const finSyncRouter = createModuleSyncRouter(
  "fin",
  requireFinance,
  "Financial Management",
  validateFinanceRow,
  validateFinanceSnapshot
);

finSyncRouter.use(createModuleScreenSyncRouter(
  "fin",
  requireFinance,
  "Financial Management",
  validateFinanceRow,
  validateFinanceSnapshot
));

export default finSyncRouter;
