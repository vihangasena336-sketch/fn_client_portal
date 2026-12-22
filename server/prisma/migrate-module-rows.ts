import { Prisma, PrismaClient } from "@prisma/client";
import { validateFinanceRow, validateFinanceSnapshot } from "../src/modules/fin/fin.validation.js";
import { validateFrontOfficeRow, validateFrontOfficeSnapshot } from "../src/modules/fo/fo.validation.js";
import { RELATIONAL_SCREEN_ORDER, RELATIONAL_SCREENS } from "../src/modules/relational-schema.js";
import {
  replaceRelationalModuleRows,
  validateRelationalRow
} from "../src/modules/shared/relational-persistence.js";

const prisma = new PrismaClient();
type ModuleKey = "fo" | "fin";
type DataRow = Record<string, unknown>;

function isRecord(value: unknown): value is DataRow {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function countExistingRows(
  tx: Prisma.TransactionClient,
  propertyCode: string,
  moduleKey: ModuleKey
): Promise<number> {
  const screenKeys = RELATIONAL_SCREEN_ORDER[moduleKey];
  let total = 0;
  for (const screenKey of screenKeys) {
    const schema = RELATIONAL_SCREENS[`${moduleKey}/${screenKey}`];
    const result = await tx.$queryRaw<Array<{ count: bigint | number }>>(
      Prisma.sql`SELECT COUNT(*) AS count FROM ${Prisma.raw(`\`${schema.table}\``)} WHERE property_code = ${propertyCode}`
    );
    total += Number(result[0]?.count ?? 0);
  }
  if (moduleKey === "fo") {
    const dynamicValues = await tx.$queryRaw<Array<{ count: bigint | number }>>`
      SELECT COUNT(*) AS count
      FROM fo_room_wise_feature_values
      WHERE property_code = ${propertyCode}
    `;
    total += Number(dynamicValues[0]?.count ?? 0);
  }
  return total;
}

async function migratePropertyModule(propertyCode: string, moduleKey: ModuleKey): Promise<"migrated" | "empty" | "skipped"> {
  const screenKeys = RELATIONAL_SCREEN_ORDER[moduleKey];
  const keys = new Set<string>(screenKeys);
  const screens: Record<string, { rows: DataRow[] }> = {};
  screenKeys.forEach(screenKey => { screens[screenKey] = { rows: [] }; });

  const legacyRows = await prisma.moduleRow.findMany({
    where: { propertyCode, moduleKey },
    orderBy: [{ screenKey: "asc" }, { rowIndex: "asc" }]
  });
  if (!legacyRows.length) return "empty";

  const moduleValidator = moduleKey === "fo" ? validateFrontOfficeRow : validateFinanceRow;
  for (const legacy of legacyRows) {
    if (!keys.has(legacy.screenKey) || !isRecord(legacy.data)) {
      throw new Error(`Cannot migrate ${moduleKey} data for property "${propertyCode}": unsupported screen or row shape.`);
    }
    const moduleError = moduleValidator(legacy.screenKey, legacy.data);
    const relationalError = validateRelationalRow(moduleKey, legacy.screenKey, legacy.data);
    if (moduleError || relationalError) {
      throw new Error(
        `Cannot migrate ${moduleKey}/${legacy.screenKey} row ${legacy.rowIndex} for property "${propertyCode}": ${moduleError || relationalError}`
      );
    }
    screens[legacy.screenKey].rows.push(legacy.data);
  }

  const rowsByScreen: Record<string, unknown[]> = {};
  screenKeys.forEach(screenKey => { rowsByScreen[screenKey] = screens[screenKey].rows; });
  const snapshotErrors = moduleKey === "fo"
    ? validateFrontOfficeSnapshot(rowsByScreen)
    : validateFinanceSnapshot(rowsByScreen);
  if (snapshotErrors.length) {
    const first = snapshotErrors[0];
    throw new Error(
      `Cannot migrate ${moduleKey} data for property "${propertyCode}": ${first.screen}: ${first.error}`
    );
  }

  const existingCount = await countExistingRows(prisma, propertyCode, moduleKey);
  if (existingCount > 0) return "skipped";

  await prisma.$transaction(async tx => {
    const currentCount = await countExistingRows(tx, propertyCode, moduleKey);
    if (currentCount > 0) return;
    await replaceRelationalModuleRows(tx, propertyCode, moduleKey, screens);
  });
  return "migrated";
}

async function run(): Promise<void> {
  const result = { migrated: 0, empty: 0, skipped: 0 };
  for (const moduleKey of ["fo", "fin"] as const) {
    const properties = await prisma.moduleRow.findMany({
      where: { moduleKey },
      distinct: ["propertyCode"],
      select: { propertyCode: true }
    });
    for (const { propertyCode } of properties) {
      result[await migratePropertyModule(propertyCode, moduleKey)]++;
    }
  }
  console.log("Legacy module-row migration finished.", result);
}

run()
  .catch(error => {
    console.error("Failed to migrate legacy module rows. The legacy data has been retained.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
