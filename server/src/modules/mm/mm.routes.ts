import { createModuleScreenSyncRouter, createModuleSyncRouter } from "../shared/module-sync.routes.js";
import { requireMaterialsManagement } from "../../shared/middleware/require-auth.js";
import {
  validateMaterialsRow,
  validateMaterialsScreenStates,
  validateMaterialsSnapshot
} from "./mm.validation.js";

async function validateMaterialsAdditional(
  _propertyCode: string,
  screens: Record<string, { rows: Record<string, unknown>[]; notApplicable: boolean }>
): Promise<Array<{ screen: string; error: string }>> {
  return validateMaterialsScreenStates(screens);
}

const mmSyncRouter = createModuleSyncRouter(
  "mm",
  requireMaterialsManagement,
  "Materials Management",
  validateMaterialsRow,
  validateMaterialsSnapshot,
  validateMaterialsAdditional
);

mmSyncRouter.use(createModuleScreenSyncRouter(
  "mm",
  requireMaterialsManagement,
  "Materials Management",
  validateMaterialsRow,
  validateMaterialsSnapshot,
  validateMaterialsAdditional
));

export default mmSyncRouter;
