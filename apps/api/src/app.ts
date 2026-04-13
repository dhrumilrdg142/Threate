import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { env } from "./config/env";
import { logger } from "./lib/logger";
import { handleOAuthCallback } from "./controllers/socialController";
import { requireAuth } from "./middleware/auth";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFound";
import { apiRateLimiter } from "./middleware/rateLimiter";
import { asyncHandler } from "./utils/asyncHandler";
import authRoutes from "./routes/authRoutes";
import router from "./routes";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true
  })
);
app.use(compression());
app.use(express.json({ limit: "1mb" }));
app.use(pinoHttp({ logger }));
app.use(apiRateLimiter);

app.get("/health", (_req, res) => {
  res.json({ success: true, data: { status: "ok" }, message: "API healthy" });
});

app.use("/api/auth", authRoutes);
app.get("/api/social-accounts/oauth/:platform/callback", asyncHandler(handleOAuthCallback));
app.use("/api", async (req, res, next) => requireAuth(req, res, next), router);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
