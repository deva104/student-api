const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [3, "Name must have at least 3 letters"]
    },
    prn: {
      type: String,
      required: [true, "PRN is required"],
      unique: true,
      match: [/^\d{12}$/, "PRN must be a 12 digit number"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
    },
    branch: {
      type: String,
      required: [true, "Branch is required"],
      enum: {
        values: ["ENTC", "COMP", "IT", "MECH", "CIVIL"],
        message: "{VALUE} is not a valid branch"
      }
    },
    year: {
      type: Number,
      required: [true, "Year is required"],
      min: [1, "Year must be between 1 and 4"],
      max: [4, "Year must be between 1 and 4"]
    },
    cgpa: {
      type: Number,
      min: [0, "CGPA cannot be less than 0"],
      max: [10, "CGPA cannot be more than 10"],
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
