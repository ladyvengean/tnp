import express from "express";
import { createCompany, getCompanies } from "../controllers/companyController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/roleMiddleware.js";

const router = express.Router();

/* Admin Notice Post */
router.post("/", protect, isAdmin, createCompany);

/* User Notice Board */
router.get("/", protect, getCompanies);

export default router;
