import { Router } from "express";
import { login, me, signup } from "../controllers/authController";
import { requireAuth } from "../middleware/auth";
import { authRateLimiter } from "../middleware/rateLimiter";
import { validate } from "../middleware/validate";
import { asyncHandler } from "../utils/asyncHandler";
import { loginSchema, signupSchema } from "../validators/authValidators";

const router = Router();

router.post("/signup", authRateLimiter, validate(signupSchema), asyncHandler(signup));
router.post("/login", authRateLimiter, validate(loginSchema), asyncHandler(login));
router.get("/me", asyncHandler(requireAuth), asyncHandler(me));

export default router;
