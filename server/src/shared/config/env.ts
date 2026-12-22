import "dotenv/config";

const parsedPort = Number(process.env.PORT || 3000);
const databaseUrl = process.env.DATABASE_URL?.trim();
const nodeEnv = process.env.NODE_ENV || "development";
const syncAdminUsername = process.env.SYNC_ADMIN_USERNAME?.trim();
const syncAdminPassword = process.env.SYNC_ADMIN_PASSWORD;
const gsEmailEncryptionKey = process.env.GS_EMAIL_ENCRYPTION_KEY?.trim();

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required.");
}

let databaseProtocol: string;
try {
  databaseProtocol = new URL(databaseUrl).protocol;
} catch {
  throw new Error("DATABASE_URL must be a valid MySQL or PostgreSQL connection URL.");
}

if (!["mysql:", "postgres:", "postgresql:"].includes(databaseProtocol)) {
  throw new Error("DATABASE_URL must use the mysql://, postgres://, or postgresql:// scheme.");
}

if (!syncAdminUsername || !syncAdminPassword || syncAdminPassword.length < 16) {
  throw new Error("Set SYNC_ADMIN_USERNAME and a SYNC_ADMIN_PASSWORD of at least 16 characters.");
}

if (!gsEmailEncryptionKey) {
  throw new Error("Set GS_EMAIL_ENCRYPTION_KEY to a base64-encoded 32-byte key.");
}
const decodedEmailEncryptionKey = Buffer.from(gsEmailEncryptionKey, "base64");
if (
  decodedEmailEncryptionKey.length !== 32 ||
  decodedEmailEncryptionKey.toString("base64") !== gsEmailEncryptionKey
) {
  throw new Error("GS_EMAIL_ENCRYPTION_KEY must be a base64-encoded 32-byte key.");
}

if (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

if (!["development", "test", "production"].includes(nodeEnv)) {
  throw new Error("NODE_ENV must be development, test, or production.");
}

const corsOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean)
  .map(origin => {
    let parsedOrigin: URL;
    try {
      parsedOrigin = new URL(origin);
    } catch {
      throw new Error(`Invalid CORS origin: ${origin}`);
    }

    if (!["http:", "https:"].includes(parsedOrigin.protocol) || parsedOrigin.origin !== origin) {
      throw new Error(`CORS origins must be exact http(s) origins: ${origin}`);
    }

    return parsedOrigin.origin;
  });

export const env = {
  nodeEnv,
  port: parsedPort,
  corsOrigins,
  databaseProvider: databaseProtocol === "mysql:" ? "mysql" : "postgresql",
  syncAdminUsername,
  syncAdminPassword,
  gsEmailEncryptionKey
};
