import { Router } from "express";
import { connectSocialAccount, listSocialAccounts, startOAuthConnection } from "../controllers/socialController";
import { validate } from "../middleware/validate";
import { asyncHandler } from "../utils/asyncHandler";
import { connectSocialSchema } from "../validators/socialValidators";

const router = Router();

router.get("/", asyncHandler(listSocialAccounts));
router.post("/", validate(connectSocialSchema), asyncHandler(connectSocialAccount));
router.post("/oauth/:platform/start", asyncHandler(startOAuthConnection));

export default router;
