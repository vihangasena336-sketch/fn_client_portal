import { PrismaClient, type ModuleKey } from "@prisma/client";
import { env } from "../src/shared/config/env.js";
import { FRONT_OFFICE_SCHEMA } from "../src/modules/fo/fo.schema.js";
import { FINANCE_SCHEMA } from "../src/modules/fin/fin.schema.js";
import { MAINTENANCE_SCHEMA } from "../src/modules/mnt/mnt.schema.js";
import { HR_SCHEMA } from "../src/modules/hr/hr.schema.js";
import { POS_SCHEMA } from "../src/modules/pos/pos.schema.js";
import { ACR_SCHEMA } from "../src/modules/acr/acr.schema.js";
import { HK_SCHEMA } from "../src/modules/hk/hk.schema.js";
import { BQT_SCHEMA } from "../src/modules/bqt/bqt.schema.js";
import { MM_SCHEMA } from "../src/modules/mm/mm.schema.js";
import { GS_SCHEMA } from "../src/modules/gs/gs.schema.js";
import { hashPassword } from "../src/shared/services/password.service.js";

const prisma = new PrismaClient();
const hiddenScreens = new Set(["company_types", "reservation_mode"]);
const foScreens = Object.entries(FRONT_OFFICE_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: !hiddenScreens.has(key)
}));

const finScreens = Object.entries(FINANCE_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: true
}));

const mntScreens = Object.entries(MAINTENANCE_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: true
}));

const hrScreens = Object.entries(HR_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: true
}));
const posScreens = Object.entries(POS_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: true
}));
const acrScreens = Object.entries(ACR_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: true
}));
const hkScreens = Object.entries(HK_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: true
}));
const bqtScreens = Object.entries(BQT_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: true
}));
const mmScreens = Object.entries(MM_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: true
}));
const gsScreens = Object.entries(GS_SCHEMA).map(([key, screen]) => ({
  key,
  name: screen.displayName,
  visible: true
}));

async function seedScreens(moduleKey: ModuleKey, screens: Array<{ key: string; name: string; visible: boolean }>) {
  for (const screen of screens) {
    await prisma.moduleScreen.upsert({
      where: {
        moduleKey_screenKey: { moduleKey, screenKey: screen.key }
      },
      update: { displayName: screen.name, visible: screen.visible },
      create: {
        moduleKey,
        screenKey: screen.key,
        displayName: screen.name,
        visible: screen.visible
      }
    });
  }
}

async function seedIdsAdmin(): Promise<void> {
  const existing = await prisma.appUser.findFirst({
    where: { username: env.syncAdminUsername.toLowerCase(), role: "ids_admin" }
  });
  if (existing) return;

  await prisma.appUser.create({
    data: {
      username: env.syncAdminUsername.toLowerCase(),
      usernameScope: "G",
      passwordHash: await hashPassword(env.syncAdminPassword),
      role: "ids_admin"
    }
  });
}

Promise.all([
  seedScreens("fo", foScreens),
  seedScreens("fin", finScreens),
  seedScreens("mnt", mntScreens),
  seedScreens("hr", hrScreens),
  seedScreens("pos", posScreens),
  seedScreens("acr", acrScreens),
  seedScreens("hk", hkScreens),
  seedScreens("bqt", bqtScreens),
  seedScreens("mm", mmScreens),
  seedScreens("gs", gsScreens)
])
  .then(seedIdsAdmin)
  .catch(error => {
    console.error("Failed to seed module screens or the IDS administrator.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
