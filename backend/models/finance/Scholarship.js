const mongoose = require("mongoose");

const scholarshipSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    classRoom: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClassRoom",
      required: true
    },

    academicYear: {
      type: String,
      required: true
    },

    type: {
      type: String,
      enum: ["percentage", "fixed"],
      required: true
    },

    value: {
      type: Number,
      required: true
    },

    reason: {
      type: String
    }
  },
  { timestamps: true }
);

// one scholarship per student per year
scholarshipSchema.index(
  { student: 1, academicYear: 1 },
  { unique: true }
);

module.exports = mongoose.model("Scholarship", scholarshipSchema);