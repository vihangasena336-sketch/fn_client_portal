import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import { requireAccountReceivables } from "../../shared/middleware/require-auth.js";
import { validateAccountReceivablesRow, validateAccountReceivablesSnapshot } from "./acr.validation.js";

const acrSyncRouter = createModuleSyncRouter(
  "acr",
  requireAccountReceivables,
  "Accounts Receivables",
  validateAccountReceivablesRow,
  validateAccountReceivablesSnapshot
);

acrSyncRouter.use(createModuleScreenSyncRouter(
  "acr",
  requireAccountReceivables,
  "Accounts Receivables",
  validateAccountReceivablesRow,
  validateAccountReceivablesSnapshot
));

export default acrSyncRouter;
