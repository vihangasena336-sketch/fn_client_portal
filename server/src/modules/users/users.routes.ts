import { Router } from "express";
import { prisma } from "../../shared/db/prisma.js";
import { HttpError } from "../../shared/errors/http-error.js";
import { requireAuth, requireIdsAdmin } from "../../shared/middleware/require-auth.js";
import { hashPassword } from "../../shared/services/password.service.js";

const usersRouter = Router();
const USERNAME = /^[a-z0-9._]{3,20}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function propertyCode(req: Express.Request): string {
  if (!req.auth?.propertyCode) throw new HttpError(401, "Session is invalid or expired.");
  return req.auth.propertyCode;
}

function parseUser(body: Record<string, unknown>, creating: boolean) {
  const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
  const firstName = typeof body.firstName === "string" ? body.firstName.trim() : "";
  const lastName = typeof body.lastName === "string" ? body.lastName.trim() : "";
  const designation = typeof body.designation === "string" ? body.designation.trim() : "";
  const restrictedAtText = typeof body.restrictedAt === "string" ? body.restrictedAt : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (creating && !USERNAME.test(username)) {
    throw new HttpError(400, "Username must be 3 to 20 lowercase letters, digits, dots, or underscores.");
  }
  if (creating && username === "ids") throw new HttpError(400, "That username is reserved.");
  if (!firstName || firstName.length > 40 || !lastName || lastName.length > 40 || !designation || designation.length > 40) {
    throw new HttpError(400, "First name, last name, and designation are required and limited to 40 characters.");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(restrictedAtText) || !isValidDate(restrictedAtText)) {
    throw new HttpError(400, "A valid account restriction date is required.");
  }
  if (restrictedAtText < new Date().toISOString().slice(0, 10)) {
    throw new HttpError(400, "The restriction date must be today or later.");
  }
  if (creating && (password.length < 12 || password.length > 128)) {
    throw new HttpError(400, "New passwords must be between 12 and 128 characters.");
  }
  return {
    username,
    firstName,
    lastName,
    designation,
    restrictedAt: new Date(`${restrictedAtText}T00:00:00.000Z`),
    password
  };
}

function isValidDate(value: string): boolean {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

usersRouter.use("/users", requireAuth, requireIdsAdmin);

usersRouter.get("/users", async (req, res) => {
  const users = await prisma.appUser.findMany({
    where: { propertyCode: propertyCode(req), role: "property_user" },
    orderBy: [{ username: "asc" }]
  });

  res.status(200).json({
    users: users.map(user => ({
      id: user.id,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      designation: user.designation,
      restrictedAt: user.restrictedAt?.toISOString().slice(0, 10) ?? null,
      blocked: user.blocked
    }))
  });
});

usersRouter.post("/users", async (req, res) => {
  if (!isRecord(req.body)) throw new HttpError(400, "A JSON request body is required.");
  if ("modules" in req.body) throw new HttpError(400, "User module access is managed from the property settings.");
  const input = parseUser(req.body, true);
  const code = propertyCode(req);
  const existing = await prisma.appUser.findFirst({
    where: { propertyCode: code, username: input.username }
  });
  if (existing) throw new HttpError(409, "That username already exists for this property.");

  const passwordHash = await hashPassword(input.password);
  const user = await prisma.$transaction(async tx => {
    const enabledModules = await tx.propertyModule.findMany({
      where: { propertyCode: code, enabled: true },
      select: { moduleKey: true }
    });
    if (!enabledModules.length) throw new HttpError(400, "Enable modules for this property before creating users.");
    return tx.appUser.create({
      data: {
        propertyCode: code,
        usernameScope: `P:${code}`,
        username: input.username,
        passwordHash,
        firstName: input.firstName,
        lastName: input.lastName,
        designation: input.designation,
        restrictedAt: input.restrictedAt,
        moduleGrants: { create: enabledModules.map(({ moduleKey }) => ({ moduleKey })) }
      }
    });
  });

  res.status(201).json({ id: user.id, username: user.username });
});

usersRouter.patch("/users/:id", async (req, res) => {
  if (!isRecord(req.body)) throw new HttpError(400, "A JSON request body is required.");
  if ("modules" in req.body) throw new HttpError(400, "User module access is managed from the property settings.");
  const code = propertyCode(req);
  const user = await prisma.appUser.findFirst({
    where: { id: req.params.id, propertyCode: code, role: "property_user" }
  });
  if (!user) throw new HttpError(404, "User not found.");

  const data: {
    firstName?: string;
    lastName?: string;
    designation?: string;
    restrictedAt?: Date;
    blocked?: boolean;
    passwordHash?: string;
  } = {};
  const hasProfile = ["firstName", "lastName", "designation", "restrictedAt"].some(key => key in req.body);
  if (hasProfile) {
    const input = parseUser({
      username: user.username,
      firstName: req.body.firstName ?? user.firstName,
      lastName: req.body.lastName ?? user.lastName,
      designation: req.body.designation ?? user.designation,
      restrictedAt: req.body.restrictedAt ?? user.restrictedAt?.toISOString().slice(0, 10)
    }, false);
    data.firstName = input.firstName;
    data.lastName = input.lastName;
    data.designation = input.designation;
    data.restrictedAt = input.restrictedAt;
  }
  if (typeof req.body.blocked === "boolean") data.blocked = req.body.blocked;
  if (req.body.password !== undefined) {
    if (typeof req.body.password !== "string" || req.body.password.length < 12 || req.body.password.length > 128) {
      throw new HttpError(400, "New passwords must be between 12 and 128 characters.");
    }
    data.passwordHash = await hashPassword(req.body.password);
  }
  if (!Object.keys(data).length) throw new HttpError(400, "No supported user changes were provided.");

  await prisma.$transaction(async tx => {
    await tx.appUser.update({ where: { id: user.id }, data });
    if (data.blocked === true || data.passwordHash) {
      await tx.apiSession.deleteMany({ where: { userId: user.id } });
    }
  });
  res.status(204).end();
});

export default usersRouter;
