import Company from "../models/Company.js";

/* ADMIN: Create Notice */
export const createCompany = async (req, res) => {
  try {
    const company = await Company.create({
      ...req.body,
      created_by: req.user._id,
    });

    res.status(201).json({
      message: "Company notice created",
      company,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* USER: Get Notice Board */
export const getCompanies = async (req, res) => {
  try {
    const companies = await Company.find({ is_active: true }).sort({
      createdAt: -1,
    });

    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
