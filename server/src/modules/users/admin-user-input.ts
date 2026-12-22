import { HttpError } from "../../shared/errors/http-error.js";
import { ADMIN_MODULE_KEYS } from "../property/admin-property-input.js";

const USERNAME_FORMAT = /^[a-z0-9._]{3,20}$/;
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
type AdminModuleKey = (typeof ADMIN_MODULE_KEYS)[number];

export interface AdminPropertyUserInput {
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  propertyCode: string;
  moduleKeys: AdminModuleKey[];
  restrictedAt: Date;
}

export function assertUserExpiryWithinActivation(userExpiry: Date, activationExpiry: Date | null): void {
  const activationDate = activationExpiry?.toISOString().slice(0, 10);
  const today = new Date().toISOString().slice(0, 10);
  if (activationDate && activationDate >= today && userExpiry.toISOString().slice(0, 10) > activationDate) {
    throw new HttpError(400, "User access expiry cannot be after the property's activation expiry.");
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidDate(value: string): boolean {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isAdminModuleKey(value: unknown): value is AdminModuleKey {
  return typeof value === "string" && ADMIN_MODULE_KEYS.some(moduleKey => moduleKey === value);
}

export function assertSelectedModulesEnabled(
  selectedModules: readonly AdminModuleKey[],
  enabledModules: readonly AdminModuleKey[]
): void {
  if (selectedModules.some(moduleKey => !enabledModules.includes(moduleKey))) {
    throw new HttpError(400, "Only modules enabled for the assigned property can be granted.");
  }
}

export function parseAdminPropertyUserInput(value: unknown): AdminPropertyUserInput {
  if (!isRecord(value)) throw new HttpError(400, "A JSON request body is required.");

  const username = typeof value.username === "string" ? value.username.trim().toLowerCase() : "";
  const password = typeof value.password === "string" ? value.password : "";
  const firstName = typeof value.firstName === "string" ? value.firstName.trim() : "";
  const lastName = typeof value.lastName === "string" ? value.lastName.trim() : "";
  const propertyCode = typeof value.propertyCode === "string" ? value.propertyCode.trim() : "";
  const moduleKeys = value.moduleKeys;
  const restrictedAt = typeof value.restrictedAt === "string" ? value.restrictedAt : "";

  const isValidUsername = USERNAME_FORMAT.test(username) && username !== "ids";
  const isValidEmail = username.length <= 40 && EMAIL_FORMAT.test(username);
  if (!isValidUsername && !isValidEmail) {
    throw new HttpError(400, "Enter a 3 to 20 character username or a valid email address up to 40 characters.");
  }
  if (password.length < 12 || password.length > 128) {
    throw new HttpError(400, "Password must be between 12 and 128 characters.");
  }
  if (!firstName || firstName.length > 40 || !lastName || lastName.length > 40) {
    throw new HttpError(400, "First and last names are required and limited to 40 characters.");
  }
  if (!propertyCode || propertyCode.length > 30) {
    throw new HttpError(400, "A property assignment is required.");
  }
  if (!Array.isArray(moduleKeys) || !moduleKeys.length || !moduleKeys.every(isAdminModuleKey) ||
      new Set(moduleKeys).size !== moduleKeys.length) {
    throw new HttpError(400, "Choose at least one valid module for this user.");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(restrictedAt) || !isValidDate(restrictedAt) ||
      restrictedAt < new Date().toISOString().slice(0, 10)) {
    throw new HttpError(400, "Account access expiry must be a valid date from today onwards.");
  }
  return {
    username,
    password,
    firstName,
    lastName,
    propertyCode,
    moduleKeys,
    restrictedAt: new Date(`${restrictedAt}T00:00:00.000Z`)
  };
}
