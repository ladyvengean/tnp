import User from "../models/User.js";
import Company from "../models/Company.js";

export const getCompanyStats = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    const eligibleStudents = await User.find({
      role: "student",
      branch: { $in: company.eligible_branches },
      cgpa: { $gte: company.min_cgpa },
      batch_year: company.batch_year,
    });

    const totalEligible = eligibleStudents.length;

    // Branch-wise distribution
    const branchStats = {};

    eligibleStudents.forEach((student) => {
      if (branchStats[student.branch]) {
        branchStats[student.branch]++;
      } else {
        branchStats[student.branch] = 1;
      }
    });

    res.status(200).json({
      company: {
        id: company._id,
        name: company.company_name,
        role: company.role,
      },
      totalEligible,
      branchWiseDistribution: branchStats,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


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

/* STUDENT: Get Eligible Companies */
export const getEligibleCompanies = async (req, res) => {
  try {
    const student = req.user;

    const companies = await Company.find({
      is_active: true,
      min_cgpa: { $lte: student.cgpa },
      batch_year: student.batch_year,
      eligible_branches: student.branch,
    }).sort({ createdAt: -1 });

    res.status(200).json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
