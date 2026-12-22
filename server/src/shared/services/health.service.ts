import { prisma } from "../db/prisma.js";
import { HttpError } from "../errors/http-error.js";

export async function checkDatabase(): Promise<void> {
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (error) {
    throw new HttpError(503, "Database is unavailable.", { cause: error });
  }
}
