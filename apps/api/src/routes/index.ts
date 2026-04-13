import { Router } from "express";
import authRoutes from "./authRoutes";
import postRoutes from "./postRoutes";
import settingsRoutes from "./settingsRoutes";
import socialRoutes from "./socialRoutes";
import usageRoutes from "./usageRoutes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/social-accounts", socialRoutes);
router.use("/posts", postRoutes);
router.use("/settings", settingsRoutes);
router.use("/usage", usageRoutes);

export default router;
