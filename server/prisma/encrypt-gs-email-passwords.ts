import { PrismaClient } from "@prisma/client";
import "../src/shared/config/env.js";
import {
  decryptSecret,
  encryptSecret,
  isEncryptedSecret
} from "../src/shared/services/secret-encryption.service.js";

const prisma = new PrismaClient();

async function encryptExistingCredentials(): Promise<void> {
  const rows = await prisma.$queryRaw<Array<{
    property_code: string;
    row_index: number;
    password: string;
  }>>`
    SELECT property_code, row_index, password
    FROM gs_auto_email
    ORDER BY property_code, row_index
  `;

  let encryptedCount = 0;
  for (const row of rows) {
    if (isEncryptedSecret(row.password)) {
      decryptSecret(row.password);
      continue;
    }

    const ciphertext = encryptSecret(row.password);
    const updated = await prisma.$executeRaw`
      UPDATE gs_auto_email
      SET password = ${ciphertext}
      WHERE property_code = ${row.property_code} AND row_index = ${row.row_index}
    `;
    if (updated !== 1) {
      throw new Error("A credential row changed while it was being encrypted.");
    }
    encryptedCount++;
  }

  console.log(`Encrypted ${encryptedCount} existing General Setup SMTP credential(s).`);
}

encryptExistingCredentials()
  .catch(error => {
    console.error("Failed to encrypt General Setup SMTP credentials.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
