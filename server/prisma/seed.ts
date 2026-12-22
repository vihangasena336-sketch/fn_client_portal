import { PrismaClient } from "@prisma/client";
import { env } from "../src/shared/config/env.js";
import { seedDatabase } from "./seed-data.js";

const prisma = new PrismaClient();

seedDatabase(prisma, env.syncAdminUsername, env.syncAdminPassword)
  .catch(error => {
    console.error("Failed to seed module screens or the IDS administrator.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
