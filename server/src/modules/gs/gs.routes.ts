import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import { requireGeneralSetup } from "../../shared/middleware/require-auth.js";
import {
  validateGeneralSetupRow,
  validateGeneralSetupScreenStates,
  validateGeneralSetupSnapshot
} from "./gs.validation.js";

async function validateGeneralSetupAdditional(
  _propertyCode: string,
  screens: Record<string, { rows: Record<string, unknown>[]; notApplicable: boolean }>
): Promise<Array<{ screen: string; error: string }>> {
  return validateGeneralSetupScreenStates(screens);
}

const gsSyncRouter = createModuleSyncRouter(
  "gs",
  requireGeneralSetup,
  "General Setup",
  validateGeneralSetupRow,
  validateGeneralSetupSnapshot,
  validateGeneralSetupAdditional
);

gsSyncRouter.use(createModuleScreenSyncRouter(
  "gs",
  requireGeneralSetup,
  "General Setup",
  validateGeneralSetupRow,
  validateGeneralSetupSnapshot,
  validateGeneralSetupAdditional
));

export default gsSyncRouter;
