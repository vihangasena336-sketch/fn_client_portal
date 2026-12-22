import type { ErrorRequestHandler } from "express";
import { HttpError } from "../errors/http-error.js";

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  const isBadJson =
    error instanceof SyntaxError &&
    "status" in error &&
    error.status === 400;
  const statusCode = isBadJson ? 400 : error instanceof HttpError ? error.statusCode : 500;
  const message = isBadJson
    ? "Request body must be valid JSON."
    : error instanceof HttpError
      ? error.message
      : "Internal server error.";

  if (statusCode >= 500) {
    console.error("API request failed.", {
      method: req.method,
      path: req.path,
      error
    });
  }

  res.status(statusCode).json({ error: message });
};
