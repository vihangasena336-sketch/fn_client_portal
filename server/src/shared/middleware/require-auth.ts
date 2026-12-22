import { createHash } from "node:crypto";
import type { RequestHandler } from "express";
import { prisma } from "../db/prisma.js";
import { HttpError } from "../errors/http-error.js";

export function isSessionUserScopeValid(
  user: { id: string; propertyCode: string | null; role: "ids_admin" | "property_user" },
  session: { propertyCode: string | null; propertyUserId: string | null }
): boolean {
  if (user.role === "property_user") {
    return user.propertyCode === session.propertyCode && session.propertyUserId === user.id;
  }
  return user.propertyCode === null && session.propertyUserId === null;
}

export const requireAuth: RequestHandler = async (req, _res, next) => {
  const bearer = /^Bearer ([A-Za-z0-9_-]{43})$/.exec(req.get("authorization") || "");
  const cookie = /(?:^|;\s*)ids_session=([A-Za-z0-9_-]{43})(?:;|$)/.exec(req.get("cookie") || "");
  const token = bearer?.[1] || cookie?.[1];
  if (!token) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }

  const tokenHash = createHash("sha256").update(token).digest("hex");
  const session = await prisma.apiSession.findUnique({
    where: { tokenHash },
    include: { user: { include: { moduleGrants: true } }, property: true }
  });
  if (!session || !session.userId || !session.user) {
    next(new HttpError(401, "Session is invalid or expired."));
    return;
  }

  const user = session.user;
  if (session.expiresAt <= new Date() || user.blocked) {
    await prisma.apiSession.delete({ where: { id: session.id } });
    next(new HttpError(401, "Session is invalid or expired."));
    return;
  }

  if (user.restrictedAt && user.restrictedAt < startOfToday()) {
    next(new HttpError(403, "This account is no longer active."));
    return;
  }

  if (!isSessionUserScopeValid(user, session)) {
    next(new HttpError(403, "This account is not authorized for this property."));
    return;
  }

  req.auth = {
    propertyCode: session.propertyCode,
    sessionId: session.id,
    userId: user.id,
    role: user.role
  };
  next();
};

export const requireIdsAdmin: RequestHandler = (req, _res, next) => {
  if (req.auth?.role !== "ids_admin") {
    next(new HttpError(403, "IDS administrator access is required."));
    return;
  }
  next();
};

export const requireFrontOffice: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "fo" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "fo" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "Front Office access is not enabled for this account."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
    if (!property.frontOfficeRoomLimit || property.frontOfficeRoomLimit < 1) {
      next(new HttpError(403, "The Front Office licence has not been configured."));
      return;
    }
  }
  next();
};

export const requireFinance: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "fin" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "fin" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "Financial Management access is not enabled for this account."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
  }
  next();
};

export const requireHumanResources: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "hr" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "hr" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "HR & Payroll access is not enabled for this account."));
    return;
  }
  if (!["express", "professional"].includes(property.edition?.toLowerCase() || "")) {
    next(new HttpError(403, "HR & Payroll is not included in this property's edition."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
  }
  next();
};

export const requireHousekeeping: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "hk" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "hk" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "Housekeeping & Laundry access is not enabled for this account."));
    return;
  }
  if (!["express", "professional"].includes(property.edition?.toLowerCase() || "")) {
    next(new HttpError(403, "Housekeeping & Laundry is not included in this property's edition."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
  }
  next();
};

export const requireBanquets: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "bqt" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "bqt" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "Banquets access is not enabled for this account."));
    return;
  }
  if (!["express", "professional"].includes(property.edition?.toLowerCase() || "")) {
    next(new HttpError(403, "Banquets is not included in this property's edition."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
    if (!property.banquetVenueLimit || property.banquetVenueLimit < 1) {
      next(new HttpError(403, "The Banquets venue licence has not been configured."));
      return;
    }
  }
  next();
};

export const requireMaterialsManagement: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "mm" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "mm" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "Materials Management access is not enabled for this account."));
    return;
  }
  if (!["genie", "express", "professional"].includes(property.edition?.toLowerCase() || "")) {
    next(new HttpError(403, "Materials Management is not included in this property's edition."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
  }
  next();
};

export const requireGeneralSetup: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "gs" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "gs" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "General Setup access is not enabled for this account."));
    return;
  }
  if (!["genie", "express", "professional"].includes(property.edition?.toLowerCase() || "")) {
    next(new HttpError(403, "General Setup is not included in this property's edition."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
  }
  next();
};

export const requireMaintenance: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "mnt" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "mnt" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "Maintenance Management access is not enabled for this account."));
    return;
  }
  if (property.edition?.toLowerCase() !== "professional") {
    next(new HttpError(403, "Maintenance Management is not included in this property's edition."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
  }
  next();
};

export const requirePointOfSale: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "pos" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "pos" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "Point of Sale access is not enabled for this account."));
    return;
  }
  if (!["genie", "express", "professional"].includes(property.edition?.toLowerCase() || "")) {
    next(new HttpError(403, "Point of Sale is not included in this property's edition."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
    if (!property.posOutletLimit || property.posOutletLimit < 1) {
      next(new HttpError(403, "The POS outlet licence has not been configured."));
      return;
    }
  }
  next();
};

export const requireAccountReceivables: RequestHandler = async (req, _res, next) => {
  const auth = req.auth;
  if (!auth) {
    next(new HttpError(401, "A valid bearer token is required."));
    return;
  }
  const propertyCode = auth.propertyCode;
  if (!propertyCode) {
    next(new HttpError(403, "A property-scoped session is required."));
    return;
  }

  const [propertyModule, property, userGrant] = await Promise.all([
    prisma.propertyModule.findUnique({
      where: { propertyCode_moduleKey: { propertyCode, moduleKey: "acr" } }
    }),
    prisma.property.findUnique({ where: { propertyCode } }),
    auth.role === "property_user"
      ? prisma.appUserModule.findUnique({
          where: { userId_moduleKey: { userId: auth.userId, moduleKey: "acr" } }
        })
      : Promise.resolve(true)
  ]);
  if (!propertyModule?.enabled || !property || !userGrant) {
    next(new HttpError(403, "Accounts Receivables access is not enabled for this account."));
    return;
  }
  if (!["genie", "express", "professional"].includes(property.edition?.toLowerCase() || "")) {
    next(new HttpError(403, "Accounts Receivables is not included in this property's edition."));
    return;
  }

  if (auth.role === "property_user") {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!property.activationExpiresAt || property.activationExpiresAt < today) {
      next(new HttpError(403, "The property activation is missing or expired."));
      return;
    }
  }
  next();
};

function startOfToday(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}
