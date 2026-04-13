import mongoose from "mongoose";
import { env } from "../config/env";
import { logger } from "../lib/logger";

export const connectDatabase = async () => {
  await mongoose.connect(env.MONGODB_URI);
  logger.info("MongoDB connected");
};
