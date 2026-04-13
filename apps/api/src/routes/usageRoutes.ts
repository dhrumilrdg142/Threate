import { Router } from "express";
import { getUsage } from "../controllers/usageController";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.get("/", asyncHandler(getUsage));

export default router;
