import { Router } from "express";
import profileRoutes from "./profile.routes";
import resumeRoutes from "./resume.routes";

const router = Router();

router.use("/api/profile", profileRoutes);
router.use("/api/resume", resumeRoutes);

router.get("/health", (_req, res) => res.send({ status: "ok" }));

export default router;
