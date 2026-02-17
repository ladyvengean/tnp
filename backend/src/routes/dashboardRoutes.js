import express from "express";
import { getStudentDashboard } from "../controllers/dashboardController.js";
import { protect, isStudent } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, isStudent, getStudentDashboard);

export default router;
