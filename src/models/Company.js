import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    company_name: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      required: true,
    },

    job_type: {
      type: String,
      enum: ["internship", "full-time"],
      required: true,
    },

    eligible_branches: [
      {
        type: String,
        required: true,
      },
    ],

    min_cgpa: {
      type: Number,
      required: true,
    },

    batch_year: {
      type: Number,
      required: true,
    },

    ctc: {
      type: String, 
    },

    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    is_active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Company = mongoose.model("Company", companySchema);
export default Company;
