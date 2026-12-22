import "dotenv/config";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { validateTransferUrls } from "./transfer-utils.js";

function generateClient(schema: string, generator: string, databaseUrl: string, directUrl: string): void {
  const prismaCli = resolve(process.cwd(), "node_modules", "prisma", "build", "index.js");
  if (!existsSync(prismaCli)) throw new Error("Prisma CLI was not found. Run this from the server directory.");

  const result = spawnSync(process.execPath, [
    prismaCli,
    "generate",
    "--schema",
    schema,
    "--generator",
    generator
  ], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      DATABASE_URL: databaseUrl,
      DIRECT_URL: directUrl
    },
    stdio: "inherit"
  });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`Prisma transfer client generation failed for ${schema}.`);
  }
}

async function main(): Promise<void> {
  const { sourceUrl, targetUrl } = validateTransferUrls(
    process.env.MYSQL_SOURCE_URL?.trim() || process.env.DATABASE_URL?.trim(),
    process.env.DIRECT_URL?.trim()
  );

  generateClient("prisma/schema.prisma", "mysqlTransfer", sourceUrl, targetUrl);
  generateClient("prisma/postgres/schema.prisma", "postgresTransfer", targetUrl, targetUrl);

  const transfer = await import("./transfer-mysql-to-postgres.js");
  const orderedTables = transfer.validateGeneratedTransferSchemas();
  if (process.argv.includes("--check-only")) {
    console.info(`Transfer schema check passed for ${orderedTables.length} tables. No database was contacted.`);
    return;
  }
  await transfer.transferMysqlData(sourceUrl, targetUrl);
}

main().catch(error => {
  const message = error instanceof Error ? error.message : "Unknown transfer failure.";
  console.error(`MySQL-to-PostgreSQL transfer failed: ${message}`);
  process.exitCode = 1;
});
