import express from "express";
import { getTNPAnalytics } from "../controllers/adminController.js";
import { protect, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/analytics", protect, isAdmin, getTNPAnalytics);

export default router;
