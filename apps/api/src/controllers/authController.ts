import { Request, Response } from "express";
import { AuthenticationError } from "../lib/AppError";
import { successResponse } from "../lib/ApiResponse";
import { User } from "../models/User";
import { signToken } from "../utils/jwt";

export const signup = async (req: Request, res: Response) => {
  const existing = await User.findOne({ email: req.body.email });
  if (existing) {
    throw new AuthenticationError("An account with this email already exists");
  }

  const user = await User.create(req.body);
  const token = signToken({ userId: user.id });
  res.status(201).json(successResponse({ token, user }, "Account created"));
};

export const login = async (req: Request, res: Response) => {
  const user = await User.findOne({ email: req.body.email }).select("+password");
  if (!user || !(await user.comparePassword(req.body.password))) {
    throw new AuthenticationError("Invalid email or password");
  }

  const token = signToken({ userId: user.id });
  res.json(successResponse({ token, user }, "Login successful"));
};

export const me = async (req: Request, res: Response) => {
  res.json(successResponse({ user: req.user }, "Profile loaded"));
};
