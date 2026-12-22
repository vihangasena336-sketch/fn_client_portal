import type { RequestHandler } from "express";
import { env } from "../config/env.js";
import { HttpError } from "../errors/http-error.js";

export const corsMiddleware: RequestHandler = (req, res, next) => {
  const origin = req.get("origin");

  if (!origin) {
    next();
    return;
  }

  const requestOrigin = `${req.protocol}://${req.get("host")}`;
  if (origin !== requestOrigin && !env.corsOrigins.includes(origin)) {
    next(new HttpError(403, "Origin is not allowed."));
    return;
  }

  if (origin !== requestOrigin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
  }

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  next();
};
