import "dotenv/config";
import {
  Prisma as MysqlTransferPrisma,
  PrismaClient as MysqlTransferClient
} from "./generated/mysql-transfer/index.js";
import {
  Prisma as PostgresTransferPrisma,
  PrismaClient as PostgresTransferClient
} from "./generated/postgres-transfer/index.js";
import { orderTables, postgresPlaceholder, toPostgresValue, type TableDependency } from "./transfer-utils.js";

interface ModelField {
  name: string;
  dbName?: string | null;
  kind: string;
  type: string;
  isRequired: boolean;
  relationFromFields?: readonly string[] | null;
}

interface ModelShape {
  name: string;
  dbName?: string | null;
  fields: ModelField[];
}

interface TableNameRow {
  tableName: string;
}

interface ColumnNameRow {
  tableName: string;
  columnName: string;
}

function modelsFromDmmf(
  models: typeof MysqlTransferPrisma.dmmf.datamodel.models
): ModelShape[] {
  return models.map(model => ({
    name: model.name,
    dbName: model.dbName,
    fields: model.fields.map(field => ({
      name: field.name,
      dbName: field.dbName,
      kind: field.kind,
      type: field.type,
      isRequired: field.isRequired,
      relationFromFields: field.relationFromFields
    }))
  }));
}

function modelTable(model: ModelShape): string {
  return model.dbName ?? model.name;
}

function scalarFields(model: ModelShape): ModelField[] {
  return model.fields.filter(field => field.kind === "scalar" || field.kind === "enum");
}

function quoteMysql(value: string): string {
  return `\`${value.replace(/`/g, "``")}\``;
}

function quotePostgres(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

function assertMatchingModels(sourceModels: ModelShape[], targetModels: ModelShape[]): ModelShape[] {
  const sourceByName = new Map(sourceModels.map(model => [model.name, model]));
  const targetByName = new Map(targetModels.map(model => [model.name, model]));
  const sourceNames = [...sourceByName.keys()].sort();
  const targetNames = [...targetByName.keys()].sort();

  if (sourceNames.join("\n") !== targetNames.join("\n")) {
    throw new Error("The MySQL and PostgreSQL Prisma schemas do not contain the same models.");
  }

  for (const name of sourceNames) {
    const source = sourceByName.get(name);
    const target = targetByName.get(name);
    if (!source || !target) throw new Error(`Model "${name}" is missing from one Prisma schema.`);

    const describe = (model: ModelShape) => scalarFields(model)
      .map(field => `${field.dbName ?? field.name}:${field.type}`)
      .sort()
      .join("\n");
    if (modelTable(source) !== modelTable(target) || describe(source) !== describe(target)) {
      throw new Error(`The MySQL and PostgreSQL definitions for model "${name}" differ.`);
    }
  }

  return targetModels;
}

function tableDependencies(models: ModelShape[]): TableDependency[] {
  const modelByName = new Map(models.map(model => [model.name, model]));
  const dependencies: TableDependency[] = [];

  for (const model of models) {
    for (const field of model.fields) {
      if (field.kind !== "object" || !field.relationFromFields?.length) continue;
      const parent = modelByName.get(field.type);
      if (!parent) throw new Error(`Relation target "${field.type}" for "${model.name}" is missing.`);
      dependencies.push({ table: modelTable(model), dependsOn: modelTable(parent) });
    }
  }

  return dependencies;
}

function assertExactColumns(
  table: string,
  expected: string[],
  actual: Set<string>,
  sourceName: string
): void {
  const missing = expected.filter(column => !actual.has(column));
  const unexpected = [...actual].filter(column => !expected.includes(column));
  if (missing.length || unexpected.length) {
    const details = [
      missing.length ? `missing: ${missing.join(", ")}` : "",
      unexpected.length ? `unexpected: ${unexpected.join(", ")}` : ""
    ].filter(Boolean).join("; ");
    throw new Error(`${sourceName} columns for "${table}" do not match the Prisma schema (${details}).`);
  }
}

async function preflightSchemas(
  mysqlTx: MysqlTransferPrisma.TransactionClient,
  postgresTx: PostgresTransferPrisma.TransactionClient,
  models: ModelShape[]
): Promise<void> {
  const expectedTables = models.map(modelTable);
  const sourceTables = await mysqlTx.$queryRawUnsafe<TableNameRow[]>(`
    SELECT TABLE_NAME AS tableName
    FROM information_schema.tables
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_TYPE = 'BASE TABLE'
  `);
  const targetTables = await postgresTx.$queryRawUnsafe<TableNameRow[]>(`
    SELECT table_name AS "tableName"
    FROM information_schema.tables
    WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
  `);
  const sourceNames = new Set(sourceTables.map(row => row.tableName).filter(name => name !== "_prisma_migrations"));
  const targetNames = new Set(targetTables.map(row => row.tableName));
  const missingSource = expectedTables.filter(table => !sourceNames.has(table));
  const unexpectedSource = [...sourceNames].filter(table => !expectedTables.includes(table));
  const missingTarget = expectedTables.filter(table => !targetNames.has(table));

  if (missingSource.length || unexpectedSource.length) {
    throw new Error(
      `MySQL tables do not match the application schema. Missing: ${missingSource.join(", ") || "none"}; ` +
      `unexpected: ${unexpectedSource.join(", ") || "none"}.`
    );
  }
  if (missingTarget.length) {
    throw new Error(`PostgreSQL schema is not deployed or is incomplete. Missing tables: ${missingTarget.join(", ")}.`);
  }

  const sourceColumns = await mysqlTx.$queryRawUnsafe<ColumnNameRow[]>(`
    SELECT TABLE_NAME AS tableName, COLUMN_NAME AS columnName
    FROM information_schema.columns
    WHERE TABLE_SCHEMA = DATABASE()
  `);
  const targetColumns = await postgresTx.$queryRawUnsafe<ColumnNameRow[]>(`
    SELECT table_name AS "tableName", column_name AS "columnName"
    FROM information_schema.columns
    WHERE table_schema = 'public'
  `);

  for (const model of models) {
    const table = modelTable(model);
    const expected = scalarFields(model).map(field => field.dbName ?? field.name);
    const actualSource = new Set(sourceColumns.filter(column => column.tableName === table).map(column => column.columnName));
    const actualTarget = new Set(targetColumns.filter(column => column.tableName === table).map(column => column.columnName));
    assertExactColumns(table, expected, actualSource, "MySQL");
    assertExactColumns(table, expected, actualTarget, "PostgreSQL");
  }
}

async function assertTargetIsEmpty(
  postgresTx: PostgresTransferPrisma.TransactionClient,
  models: ModelShape[]
): Promise<void> {
  for (const model of models) {
    const table = modelTable(model);
    const result = await postgresTx.$queryRawUnsafe<Array<{ hasRows: boolean }>>(
      `SELECT EXISTS (SELECT 1 FROM "public".${quotePostgres(table)} LIMIT 1) AS "hasRows"`
    );
    if (result[0]?.hasRows) {
      throw new Error(`PostgreSQL table "${table}" is not empty. No data was transferred; use a fresh target database.`);
    }
  }
}

async function copyTable(
  mysqlTx: MysqlTransferPrisma.TransactionClient,
  postgresTx: PostgresTransferPrisma.TransactionClient,
  model: ModelShape
): Promise<number> {
  const table = modelTable(model);
  const fields = scalarFields(model);
  const columns = fields.map(field => field.dbName ?? field.name);
  const select = columns.map(quoteMysql).join(", ");
  const sourceRows = await mysqlTx.$queryRawUnsafe<Array<Record<string, unknown>>>(
    `SELECT ${select} FROM ${quoteMysql(table)}`
  );

  if (!sourceRows.length) return 0;

  const batchSize = Math.max(1, Math.floor(60000 / columns.length));
  for (let offset = 0; offset < sourceRows.length; offset += batchSize) {
    const batch = sourceRows.slice(offset, offset + batchSize);
    const values: unknown[] = [];
    const tuples = batch.map(row => {
      const placeholders = fields.map(field => {
        const column = field.dbName ?? field.name;
        const value = row[column];
        values.push(toPostgresValue(value, field.type, field.isRequired));
        return postgresPlaceholder(values.length, field);
      });
      return `(${placeholders.join(", ")})`;
    });

    await postgresTx.$executeRawUnsafe(
      `INSERT INTO "public".${quotePostgres(table)} (${columns.map(quotePostgres).join(", ")}) VALUES ${tuples.join(", ")}`,
      ...values
    );
  }

  return sourceRows.length;
}

async function assertTransferredRowCount(
  postgresTx: PostgresTransferPrisma.TransactionClient,
  table: string,
  expected: number
): Promise<void> {
  const result = await postgresTx.$queryRawUnsafe<Array<{ rowCount: bigint }>>(
    `SELECT COUNT(*) AS "rowCount" FROM "public".${quotePostgres(table)}`
  );
  if (String(result[0]?.rowCount) !== String(expected)) {
    throw new Error(`Row-count verification failed for "${table}".`);
  }
}

export async function transferMysqlData(sourceUrl: string, targetUrl: string): Promise<void> {
  const models = generatedTransferModels();
  const tableOrder = orderTables(models.map(modelTable), tableDependencies(models));
  const modelByTable = new Map(models.map(model => [modelTable(model), model]));
  const mysql = new MysqlTransferClient({
    datasources: { db: { url: sourceUrl } },
    log: ["error"]
  });
  const postgres = new PostgresTransferClient({
    datasources: { db: { url: targetUrl } },
    log: ["error"]
  });
  let transferFailed = false;
  let totalRows = 0;

  try {
    totalRows = await mysql.$transaction(async mysqlTx => {
      return postgres.$transaction(async postgresTx => {
        await postgresTx.$executeRawUnsafe("SET LOCAL TIME ZONE 'UTC'");
        await preflightSchemas(mysqlTx, postgresTx, models);
        await assertTargetIsEmpty(postgresTx, models);

        const rowCounts = new Map<string, number>();
        for (const table of tableOrder) {
          const model = modelByTable.get(table);
          if (!model) throw new Error(`Prisma model for table "${table}" is missing.`);
          rowCounts.set(table, await copyTable(mysqlTx, postgresTx, model));
        }

        for (const table of tableOrder) {
          await assertTransferredRowCount(postgresTx, table, rowCounts.get(table) ?? 0);
        }
        return [...rowCounts.values()].reduce((total, count) => total + count, 0);
      }, { maxWait: 10000, timeout: 600000 });
    }, {
      isolationLevel: MysqlTransferPrisma.TransactionIsolationLevel.RepeatableRead,
      maxWait: 10000,
      timeout: 600000
    });
  } catch (error) {
    transferFailed = true;
    throw error;
  } finally {
    const disconnectResults = await Promise.allSettled([mysql.$disconnect(), postgres.$disconnect()]);
    const disconnectErrors = disconnectResults
      .filter((result): result is PromiseRejectedResult => result.status === "rejected")
      .map(result => result.reason);
    if (disconnectErrors.length) {
      if (transferFailed) {
        console.error("A database connection also failed to close after the transfer error.");
      } else {
        throw new AggregateError(disconnectErrors, "A database connection failed to close.");
      }
    }
  }
  console.info(`Transferred ${totalRows} rows across ${tableOrder.length} tables. MySQL source was not modified.`);
}

export function validateGeneratedTransferSchemas(): string[] {
  const models = generatedTransferModels();
  return orderTables(models.map(modelTable), tableDependencies(models));
}

function generatedTransferModels(): ModelShape[] {
  return assertMatchingModels(
    modelsFromDmmf(MysqlTransferPrisma.dmmf.datamodel.models),
    modelsFromDmmf(PostgresTransferPrisma.dmmf.datamodel.models)
  );
}
