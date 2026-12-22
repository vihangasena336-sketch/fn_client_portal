import type { ModuleKey, Prisma } from "@prisma/client";
import { ADMIN_MODULE_KEYS } from "./admin-property-input.js";

export async function setPropertyModules(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  enabledModules: readonly ModuleKey[]
): Promise<void> {
  const enabled = new Set(enabledModules);
  for (const moduleKey of ADMIN_MODULE_KEYS) {
    await tx.propertyModule.upsert({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey } },
      create: { propertyCode, moduleKey, enabled: enabled.has(moduleKey) },
      update: { enabled: enabled.has(moduleKey) }
    });
  }
}
