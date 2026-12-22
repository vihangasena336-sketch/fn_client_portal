import app from "./app.js";
import { env } from "./shared/config/env.js";
import { prisma } from "./shared/db/prisma.js";

const server = app.listen(env.port, () => {
  console.log(`Fortune Next API listening on http://localhost:${env.port}`);
});

function shutdown(signal: string): void {
  console.log(`${signal} received; closing the API server.`);
  server.close(error => {
    if (error) {
      console.error("Failed to close the HTTP server cleanly.", error);
      process.exitCode = 1;
    }

    prisma
      .$disconnect()
      .catch(disconnectError => {
        console.error("Failed to disconnect Prisma cleanly.", disconnectError);
        process.exitCode = 1;
      });
  });
}

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
