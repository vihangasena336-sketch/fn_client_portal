import { createHash, randomBytes } from "node:crypto";
import { Router } from "express";
import { env } from "../../shared/config/env.js";
import { prisma } from "../../shared/db/prisma.js";
import { HttpError } from "../../shared/errors/http-error.js";
import { requireAuth, requireIdsAdmin } from "../../shared/middleware/require-auth.js";
import { hashPassword, verifyPassword } from "../../shared/services/password.service.js";
import { ADMIN_MODULE_KEYS } from "../property/admin-property-input.js";
import { isValidAdminUsername, parseAdminLoginIdentifier } from "./admin-login-input.js";

const authRouter = Router();
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const USERNAME = /^[a-z0-9._-]{3,40}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function startOfToday(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

async function enabledPropertyModules(propertyCode: string): Promise<string[]> {
  const modules = await prisma.propertyModule.findMany({
    where: { propertyCode, enabled: true },
    select: { moduleKey: true }
  });
  return modules.map(module => module.moduleKey);
}

function accountView(user: {
  id: string;
  username: string;
  role: "ids_admin" | "property_user";
  firstName: string | null;
  lastName: string | null;
  designation: string | null;
  restrictedAt: Date | null;
  blocked: boolean;
  moduleGrants: Array<{ moduleKey: string }>;
}) {
  return {
    id: user.id,
    username: user.username,
    role: user.role,
    firstName: user.firstName,
    lastName: user.lastName,
    designation: user.designation,
    restrictedAt: user.restrictedAt?.toISOString().slice(0, 10) ?? null,
    blocked: user.blocked,
    modules: user.moduleGrants.map(grant => grant.moduleKey)
  };
}

authRouter.post("/admin/login", async (req, res) => {
  const body: unknown = req.body;
  if (!isRecord(body)) throw new HttpError(400, "A JSON request body is required.");

  const username = parseAdminLoginIdentifier(body.username);
  const password = typeof body.password === "string" ? body.password : "";
  if (!password) {
    throw new HttpError(400, "A valid IDS administrator username and password are required.");
  }

  const user = await prisma.appUser.findFirst({
    where: { username, role: "ids_admin", propertyCode: null },
    include: { moduleGrants: true }
  });
  const validPassword = user
    ? await verifyPassword(password, user.passwordHash)
    : await hashPassword(password).then(() => false);
  if (!user || !validPassword) throw new HttpError(401, "Invalid administrator username or password.");
  if (user.blocked) throw new HttpError(403, "This administrator account is blocked.");
  if (user.restrictedAt && user.restrictedAt < startOfToday()) {
    throw new HttpError(403, "This administrator account is no longer active.");
  }

  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await prisma.apiSession.create({
    data: {
      tokenHash,
      userId: user.id,
      propertyCode: null,
      expiresAt
    }
  });

  res.cookie("ids_session", token, {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "strict",
    path: "/api",
    maxAge: SESSION_TTL_MS
  });
  res.status(200).json({ expiresAt: expiresAt.toISOString(), account: accountView(user) });
});

authRouter.get("/admin/session", requireAuth, requireIdsAdmin, async (req, res) => {
  const userId = req.auth?.userId;
  if (!userId) throw new HttpError(401, "Session is invalid or expired.");
  const user = await prisma.appUser.findUnique({ where: { id: userId }, include: { moduleGrants: true } });
  if (!user || user.role !== "ids_admin" || user.propertyCode !== null) {
    throw new HttpError(401, "Session is invalid or expired.");
  }
  res.status(200).json({ account: accountView(user) });
});

authRouter.post("/admin/logout", requireAuth, requireIdsAdmin, async (req, res) => {
  const sessionId = req.auth?.sessionId;
  if (!sessionId) throw new HttpError(401, "Session is invalid or expired.");
  await prisma.apiSession.delete({ where: { id: sessionId } });
  res.clearCookie("ids_session", {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "strict",
    path: "/api"
  });
  res.status(204).end();
});

authRouter.post("/login", async (req, res) => {
  const body: unknown = req.body;
  if (!isRecord(body)) throw new HttpError(400, "A JSON request body is required.");

  const code = typeof body.code === "string" ? body.code.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if ((!USERNAME.test(username) && !isValidAdminUsername(username)) || !password) {
    throw new HttpError(400, "A valid username and password are required.");
  }

  const hasPropertyContext = Boolean(code || name);
  if (hasPropertyContext && (!code || code.length > 30 || !name || name.length > 120)) {
    throw new HttpError(400, "Property name and code must both be provided.");
  }

  let user;
  if (hasPropertyContext) {
    user = await prisma.appUser.findFirst({
      where: {
        username,
        OR: [
          { propertyCode: code, role: "property_user" },
          { propertyCode: null, role: "ids_admin" }
        ]
      },
      include: { moduleGrants: true }
    });
  } else {
    const matches = await prisma.appUser.findMany({
      where: { username, role: "property_user" },
      include: { moduleGrants: true },
      take: 2
    });
    if (matches.length > 1) {
      throw new HttpError(409, "This username is assigned to multiple properties. Contact an IDS administrator to make it unique.");
    }
    user = matches[0] ?? null;
  }

  const validPassword = user
    ? await verifyPassword(password, user.passwordHash)
    : await hashPassword(password).then(() => false);
  if (!user || !validPassword) throw new HttpError(401, "Invalid username or password.");
  if (user.blocked) throw new HttpError(403, "This account is blocked.");
  if (user.restrictedAt && user.restrictedAt < startOfToday()) {
    throw new HttpError(403, "This account is no longer active.");
  }

  const property = user.role === "ids_admin"
    ? await prisma.$transaction(async tx => {
        const saved = await tx.property.upsert({
          where: { propertyCode: code },
          create: { propertyCode: code, name },
          update: { name }
        });
        for (const moduleKey of ADMIN_MODULE_KEYS) {
          await tx.propertyModule.upsert({
            where: { propertyCode_moduleKey: { propertyCode: code, moduleKey } },
            create: { propertyCode: code, moduleKey, enabled: true },
            update: {}
          });
        }
        return saved;
      })
    : user.propertyCode
      ? await prisma.property.findUnique({ where: { propertyCode: user.propertyCode } })
      : null;

  if (!property) throw new HttpError(403, "This account is not registered for the property.");

  if (user.role === "property_user") {
    const grants = user.moduleGrants.map(grant => grant.moduleKey);
    const modules = await prisma.propertyModule.findMany({
      where: {
        propertyCode: property.propertyCode,
        moduleKey: { in: grants.length ? grants : ["fo"] }
      }
    });
    const expiry = property.activationExpiresAt;
    if (!grants.length || modules.length !== grants.length || modules.some(module => !module.enabled)) {
      throw new HttpError(403, "No module access is enabled for this account.");
    }
    if (!expiry || expiry < startOfToday()) {
      throw new HttpError(403, "The property activation is missing or expired.");
    }
    if (grants.includes("fo") && (!property.frontOfficeRoomLimit || property.frontOfficeRoomLimit < 1)) {
      throw new HttpError(403, "The Front Office licence has not been configured.");
    }
    if (grants.includes("pos") && (!property.posOutletLimit || property.posOutletLimit < 1)) {
      throw new HttpError(403, "The POS outlet licence has not been configured.");
    }
    if (grants.includes("bqt") && (!property.banquetVenueLimit || property.banquetVenueLimit < 1)) {
      throw new HttpError(403, "The Banquets venue licence has not been configured.");
    }
  }

  const propertyModules = await enabledPropertyModules(property.propertyCode);
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await prisma.apiSession.create({
    data: {
      tokenHash,
      userId: user.id,
      propertyUserId: user.role === "property_user" ? user.id : null,
      propertyCode: property.propertyCode,
      expiresAt
    }
  });

  res.cookie("ids_session", token, {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "strict",
    path: "/api",
    maxAge: SESSION_TTL_MS
  });
  res.status(200).json({
    expiresAt: expiresAt.toISOString(),
    account: accountView(user),
    property: {
      code: property.propertyCode,
      name: property.name,
      edition: property.edition,
      activationExpiresAt: property.activationExpiresAt?.toISOString().slice(0, 10) ?? null,
      frontOfficeRoomLimit: property.frontOfficeRoomLimit,
      posOutletLimit: property.posOutletLimit,
      banquetVenueLimit: property.banquetVenueLimit,
      modules: propertyModules
    }
  });
});

authRouter.get("/me", requireAuth, async (req, res) => {
  const auth = req.auth;
  if (!auth) throw new HttpError(401, "Session is invalid or expired.");
  const user = await prisma.appUser.findUnique({ where: { id: auth.userId }, include: { moduleGrants: true } });
  if (!user) throw new HttpError(401, "Session is invalid or expired.");
  if (!auth.propertyCode) {
    if (user.role !== "ids_admin") throw new HttpError(401, "Session is invalid or expired.");
    res.status(200).json({ account: accountView(user), property: null });
    return;
  }
  const property = await prisma.property.findUnique({ where: { propertyCode: auth.propertyCode } });
  if (!property) throw new HttpError(401, "Session is invalid or expired.");
  const propertyModules = await enabledPropertyModules(property.propertyCode);
  res.status(200).json({
    account: accountView(user),
    property: {
      code: property.propertyCode,
      name: property.name,
      edition: property.edition,
      activationExpiresAt: property.activationExpiresAt?.toISOString().slice(0, 10) ?? null,
      frontOfficeRoomLimit: property.frontOfficeRoomLimit,
      posOutletLimit: property.posOutletLimit,
      banquetVenueLimit: property.banquetVenueLimit,
      modules: propertyModules
    }
  });
});

authRouter.post("/logout", requireAuth, async (req, res) => {
  const sessionId = req.auth?.sessionId;
  if (!sessionId) throw new HttpError(401, "Session is invalid or expired.");
  await prisma.apiSession.delete({ where: { id: sessionId } });
  res.clearCookie("ids_session", {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "strict",
    path: "/api"
  });
  res.status(204).end();
});

export default authRouter;
