import { Router } from "express";
import {
  generatePost,
  getDashboardOverview,
  listPosts,
  schedulePost
} from "../controllers/postController";
import { validate } from "../middleware/validate";
import { asyncHandler } from "../utils/asyncHandler";
import { generatePostSchema, schedulePostSchema } from "../validators/postValidators";

const router = Router();

router.get("/dashboard", asyncHandler(getDashboardOverview));
router.get("/", asyncHandler(listPosts));
router.post("/generate", validate(generatePostSchema), asyncHandler(generatePost));
router.post("/schedule", validate(schedulePostSchema), asyncHandler(schedulePost));

export default router;
