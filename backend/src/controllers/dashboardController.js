import User from "../models/User.js";
import Company from "../models/Company.js";
import Application from "../models/Application.js";

export const getStudentDashboard = async (req, res) => {
  try {
    const student = await User.findById(req.user._id).select("-password");

    // Get applied companies
    const applications = await Application.find({
      student_id: req.user._id
    }).populate("company_id", "company_name role ctc");

    // Get eligible companies
    const eligibleCompanies = await Company.find({
      eligible_branches: { $in: [student.branch] },
      min_cgpa: { $lte: student.cgpa },
      batch_year: student.batch_year,
      is_active: true
    });

    res.status(200).json({
      profile: {
        name: student.name,
        email: student.email,
        branch: student.branch,
        cgpa: student.cgpa,
        batch_year: student.batch_year
      },
      eligibleCompanies,
      applications
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
