import User from "../models/User.js";
import Company from "../models/Company.js";
import Application from "../models/Application.js";

export const getTNPAnalytics = async (req, res) => {
  try {
    // Basic Counts
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalCompanies = await Company.countDocuments();
    const totalApplications = await Application.countDocuments();

    // Applications by status
    const applicationStatusStats = await Application.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    // Applications per company
    const applicationsPerCompany = await Application.aggregate([
      {
        $group: {
          _id: "$company_id",
          count: { $sum: 1 }
        }
      }
    ]);

    // Branch-wise student distribution
    const branchWiseStudents = await User.aggregate([
      {
        $match: { role: "student" }
      },
      {
        $group: {
          _id: "$branch",
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      overview: {
        totalStudents,
        totalCompanies,
        totalApplications
      },
      applicationStatusStats,
      applicationsPerCompany,
      branchWiseStudents
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
