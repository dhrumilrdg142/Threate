import { NextFunction, Request, Response } from "express";
import { AuthenticationError } from "../lib/AppError";
import { User } from "../models/User";
import { verifyToken } from "../utils/jwt";

export const requireAuth = async (req: Request, _res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return next(new AuthenticationError("Missing authorization token"));
  }

  const token = header.replace("Bearer ", "");
  const payload = verifyToken(token);
  const user = await User.findById(payload.userId);

  if (!user) {
    return next(new AuthenticationError("Account not found"));
  }

  req.user = user;
  return next();
};
