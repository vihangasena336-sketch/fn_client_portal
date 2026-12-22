import express from "express";
import apiRouter from "./routes/index.js";
import { corsMiddleware } from "./shared/middleware/cors.js";
import { errorHandler } from "./shared/middleware/error-handler.js";
import { frontendStatic } from "./shared/middleware/frontend-static.js";
import { notFoundHandler } from "./shared/middleware/not-found.js";

const app = express();

app.disable("x-powered-by");
app.use(corsMiddleware);
app.use(express.json({ limit: "10mb" }));
app.use("/api", apiRouter);
app.use(frontendStatic);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
