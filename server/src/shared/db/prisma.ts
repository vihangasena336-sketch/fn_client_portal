import { PrismaClient } from "@prisma/client";
import { env } from "../config/env.js";

const prismaGlobal = globalThis as typeof globalThis & {
  fortuneNextPrisma?: PrismaClient;
};

export const prisma =
  prismaGlobal.fortuneNextPrisma ??
  new PrismaClient({
    log: env.nodeEnv === "development" ? ["warn", "error"] : ["error"]
  });

if (env.nodeEnv !== "production") {
  prismaGlobal.fortuneNextPrisma = prisma;
}
