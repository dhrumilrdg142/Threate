import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../lib/AppError";
import { errorResponse } from "../lib/ApiResponse";
import { logger } from "../lib/logger";

export const errorHandler = (error: Error, _req: Request, res: Response, _next: NextFunction) => {
  logger.error({ err: error }, "Request failed");

  if (error instanceof ZodError) {
    return res.status(400).json(errorResponse("VALIDATION_ERROR", error.issues[0]?.message ?? "Invalid request"));
  }

  if (error instanceof AppError) {
    return res.status(error.statusCode).json(errorResponse(error.code, error.message));
  }

  return res.status(500).json(errorResponse("INTERNAL_SERVER_ERROR", "Something went wrong. Please try again."));
};
