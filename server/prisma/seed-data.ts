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

type ModuleKey = "gs" | "fo" | "pos" | "acr" | "fin" | "hk" | "bqt" | "mm" | "hr" | "mnt";

type SeedClient = {
  moduleScreen: {
    upsert(args: {
      where: { moduleKey_screenKey: { moduleKey: ModuleKey; screenKey: string } };
      update: { displayName: string; visible: boolean };
      create: { moduleKey: ModuleKey; screenKey: string; displayName: string; visible: boolean };
    }): Promise<unknown>;
  };
  appUser: {
    findFirst(args: {
      where: { username: string; role: "ids_admin" };
    }): Promise<{ id: string } | null>;
    create(args: {
      data: {
        username: string;
        usernameScope: "G";
        passwordHash: string;
        role: "ids_admin";
      };
    }): Promise<unknown>;
  };
};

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

async function seedScreens(
  prisma: SeedClient,
  moduleKey: ModuleKey,
  screens: Array<{ key: string; name: string; visible: boolean }>
): Promise<void> {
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

async function seedIdsAdmin(prisma: SeedClient, username: string, password: string): Promise<void> {
  const normalizedUsername = username.toLowerCase();
  const existing = await prisma.appUser.findFirst({
    where: { username: normalizedUsername, role: "ids_admin" }
  });
  if (existing) return;

  await prisma.appUser.create({
    data: {
      username: normalizedUsername,
      usernameScope: "G",
      passwordHash: await hashPassword(password),
      role: "ids_admin"
    }
  });
}

export async function seedDatabase(
  prisma: SeedClient,
  adminUsername: string,
  adminPassword: string
): Promise<void> {
  await Promise.all([
    seedScreens(prisma, "fo", foScreens),
    seedScreens(prisma, "fin", finScreens),
    seedScreens(prisma, "mnt", mntScreens),
    seedScreens(prisma, "hr", hrScreens),
    seedScreens(prisma, "pos", posScreens),
    seedScreens(prisma, "acr", acrScreens),
    seedScreens(prisma, "hk", hkScreens),
    seedScreens(prisma, "bqt", bqtScreens),
    seedScreens(prisma, "mm", mmScreens),
    seedScreens(prisma, "gs", gsScreens)
  ]);
  await seedIdsAdmin(prisma, adminUsername, adminPassword);
}
