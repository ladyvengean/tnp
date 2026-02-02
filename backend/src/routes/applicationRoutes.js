import express from "express";
import {
  createApplication,
  updateApplicationStatus,
  getMyApplications,
} from "../controllers/applicationController.js";
import { protect, isStudent } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, isStudent, createApplication);
router.patch("/:id", protect, isStudent, updateApplicationStatus);
router.get("/my", protect, isStudent, getMyApplications);

router.post("/", protect, isStudent, createApplication);
router.patch("/:id", protect, isStudent, updateApplicationStatus);  

export default router;
