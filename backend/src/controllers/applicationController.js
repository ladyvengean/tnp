
import Application from "../models/Application.js";



export const createApplication = async (req, res) => {
  try {
    const { companyId, status } = req.body;

    const application = await Application.create({
      student_id: req.user._id,
      company_id: companyId,
      status: status || "applied",
    });

    res.status(201).json({
      message: "Application tracked successfully",
      application,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "Already tracking this company" });
    }

    res.status(500).json({ message: error.message });
  }
};



export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, student_id: req.user._id },
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({
      message: "Status updated",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      student_id: req.user._id,
    })
      .populate("company_id", "company_name role ctc")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
