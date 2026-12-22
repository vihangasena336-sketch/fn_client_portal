import { HttpError } from "../../shared/errors/http-error.js";

const ADMIN_USERNAME = /^[a-z0-9._@+-]{3,40}$/;
const EMAIL_ADDRESS = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidAdminUsername(value: string): boolean {
  return ADMIN_USERNAME.test(value);
}

export function parseAdminLoginIdentifier(value: unknown): string {
  const identifier = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (!isValidAdminUsername(identifier) || (identifier.includes("@") && !EMAIL_ADDRESS.test(identifier))) {
    throw new HttpError(400, "Enter a valid username or email address in the format name@example.com.");
  }
  return identifier;
}
