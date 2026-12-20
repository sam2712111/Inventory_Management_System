const mongoose = require("mongoose");

const studentFeeAccountSchema = new mongoose.Schema(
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

    totalFee: {
      type: Number,
      default: 0
    },

    paidAmount: {
      type: Number,
      default: 0
    },

    discount: {
      type: Number,
      default: 0
    },

    dueAmount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

// one account per student per year
studentFeeAccountSchema.index(
  { student: 1, academicYear: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "StudentFeeAccount",
  studentFeeAccountSchema
);