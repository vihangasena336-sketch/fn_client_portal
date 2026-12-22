import { Router } from "express";
import { checkDatabase } from "../shared/services/health.service.js";

const healthRouter = Router();

healthRouter.get("/health/live", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

healthRouter.get("/health", async (_req, res) => {
  await checkDatabase();
  res.status(200).json({ status: "ok", database: "connected" });
});

export default healthRouter;
