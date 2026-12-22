import "dotenv/config";
import { PrismaClient } from "./generated/postgres-transfer/index.js";
import { env } from "../src/shared/config/env.js";
import { seedDatabase } from "./seed-data.js";

async function main(): Promise<void> {
  const directUrl = process.env.DIRECT_URL?.trim();
  if (!directUrl) throw new Error("DIRECT_URL is required to seed PostgreSQL.");

  let protocol: string;
  try {
    protocol = new URL(directUrl).protocol;
  } catch {
    throw new Error("DIRECT_URL must be a valid PostgreSQL connection URL.");
  }
  if (!["postgres:", "postgresql:"].includes(protocol)) {
    throw new Error("DIRECT_URL must use the postgres:// or postgresql:// scheme.");
  }

  const prisma = new PrismaClient({
    datasources: { db: { url: directUrl } },
    log: ["error"]
  });

  try {
    await seedDatabase(prisma, env.syncAdminUsername, env.syncAdminPassword);
    console.info("PostgreSQL module screens and IDS administrator are seeded.");
  } catch (error) {
    console.error("Failed to seed PostgreSQL module screens or the IDS administrator.", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main().catch(error => {
  console.error("Failed to start PostgreSQL seeding.", error);
  process.exitCode = 1;
});
