import { Request, Response } from "express";
import { PLAN_LIMITS } from "../constants/plans";
import { successResponse } from "../lib/ApiResponse";
import { getOrCreateUsage } from "../services/usageService";

export const getUsage = async (req: Request, res: Response) => {
  const usage = await getOrCreateUsage(req.user!);
  const limits = PLAN_LIMITS[req.user!.plan];
  res.json(successResponse({ usage, limits, plan: req.user!.plan }, "Usage loaded"));
};
