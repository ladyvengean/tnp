import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    student_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    company_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },

    status: {
      type: String,
      enum: [
        "applied",
        "test",
        "interview",
        "selected",
        "rejected",
      ],
      default: "applied",
    },
  },
  {
    timestamps: true,
  }
);

applicationSchema.index(
  { student_id: 1, company_id: 1 },
  { unique: true }
);


const Application = mongoose.model("Application", applicationSchema);
export default Application;
