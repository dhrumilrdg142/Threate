import { Router } from "express";
import { getSettings, updateSettings } from "../controllers/settingsController";
import { validate } from "../middleware/validate";
import { asyncHandler } from "../utils/asyncHandler";
import { updateSettingsSchema } from "../validators/settingsValidators";

const router = Router();

router.get("/", asyncHandler(getSettings));
router.patch("/", validate(updateSettingsSchema), asyncHandler(updateSettings));

export default router;
