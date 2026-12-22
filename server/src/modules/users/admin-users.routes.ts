import { Prisma } from "@prisma/client";
import { Router } from "express";
import { prisma } from "../../shared/db/prisma.js";
import { HttpError } from "../../shared/errors/http-error.js";
import { requireAuth, requireIdsAdmin } from "../../shared/middleware/require-auth.js";
import { hashPassword } from "../../shared/services/password.service.js";
import {
  assertSelectedModulesEnabled,
  assertUserExpiryWithinActivation,
  parseAdminPropertyUserInput
} from "./admin-user-input.js";

const adminUsersRouter = Router();

function userView(user: {
  id: string;
  username: string;
  firstName: string | null;
  lastName: string | null;
  restrictedAt: Date | null;
  blocked: boolean;
  propertyCode: string | null;
  moduleGrants: Array<{ moduleKey: string }>;
  property: { name: string; propertyCode: string } | null;
}) {
  return {
    id: user.id,
    username: user.username,
    firstName: user.firstName,
    lastName: user.lastName,
    restrictedAt: user.restrictedAt?.toISOString().slice(0, 10) ?? null,
    blocked: user.blocked,
    modules: user.moduleGrants.map(grant => grant.moduleKey),
    property: user.property ? {
      name: user.property.name,
      propertyCode: user.property.propertyCode
    } : null
  };
}

adminUsersRouter.use("/admin", requireAuth, requireIdsAdmin);

adminUsersRouter.get("/admin/users", async (_req, res) => {
  const users = await prisma.appUser.findMany({
    where: { role: "property_user" },
    include: {
      property: { select: { propertyCode: true, name: true } },
      moduleGrants: { select: { moduleKey: true } }
    },
    orderBy: [{ username: "asc" }, { propertyCode: "asc" }]
  });
  res.status(200).json({ users: users.map(userView) });
});

adminUsersRouter.post("/admin/users", async (req, res) => {
  const input = parseAdminPropertyUserInput(req.body);
  const existingUser = await prisma.appUser.findFirst({
    where: { username: input.username, role: "property_user" },
    select: { id: true }
  });
  if (existingUser) {
    throw new HttpError(409, "That username is already in use. Choose a unique username for sign-in.");
  }

  const property = await prisma.property.findUnique({
    where: { propertyCode: input.propertyCode },
    include: { modules: { select: { moduleKey: true, enabled: true } } }
  });
  if (!property) throw new HttpError(404, "Choose an existing property.");
  assertUserExpiryWithinActivation(input.restrictedAt, property.activationExpiresAt);

  const enabledModules = property.modules.filter(module => module.enabled).map(module => module.moduleKey);
  if (!enabledModules.length) throw new HttpError(400, "Enable modules for this property before creating users.");
  assertSelectedModulesEnabled(input.moduleKeys, enabledModules);

  try {
    const user = await prisma.appUser.create({
      data: {
        propertyCode: property.propertyCode,
        usernameScope: `P:${property.propertyCode}`,
        username: input.username,
        passwordHash: await hashPassword(input.password),
        role: "property_user",
        firstName: input.firstName,
        lastName: input.lastName,
        restrictedAt: input.restrictedAt,
        moduleGrants: { create: input.moduleKeys.map(moduleKey => ({ moduleKey })) }
      },
      include: {
        property: { select: { propertyCode: true, name: true } },
        moduleGrants: { select: { moduleKey: true } }
      }
    });
    res.status(201).json({ user: userView(user) });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new HttpError(409, "That username is already in use. Choose a unique username for sign-in.");
    }
    throw error;
  }
});

export default adminUsersRouter;
