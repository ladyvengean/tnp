import express from "express";
import { createCompany, getCompanies } from "../controllers/companyController.js";
    
import { getEligibleCompanies } from "../controllers/companyController.js";
import { protect, isAdmin, isStudent } from "../middlewares/authMiddleware.js";

import { getCompanyStats } from "../controllers/companyController.js";


const router = express.Router();

/* Admin Notice Post */
router.post("/", protect, isAdmin, createCompany);

/* User Notice Board */
router.get("/", protect, getCompanies);

router.get("/eligible", protect, isStudent, getEligibleCompanies);
router.get("/:id/stats", protect, isAdmin, getCompanyStats);



export default router;
