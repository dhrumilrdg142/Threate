import { NextFunction, Request, Response } from "express";
import { NotFoundError } from "../lib/AppError";

export const notFoundHandler = (_req: Request, _res: Response, next: NextFunction) => {
  next(new NotFoundError("Endpoint not found"));
};
