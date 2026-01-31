import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },

    branch: {
      type: String,
      required: function () {
        return this.role === "student";
      },
    },

    cgpa: {
      type: Number,
      min: 0,
      max: 10,
      required: function () {
        return this.role === "student";
      },
    },

    year: {
      type: Number,
      required: function () {
        return this.role === "student";
      },
    },

    profile_info: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);
export default User;
