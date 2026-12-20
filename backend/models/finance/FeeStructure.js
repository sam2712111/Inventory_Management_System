const mongoose = require("mongoose");

const feeStructureSchema = new mongoose.Schema(
  {
    classRoom: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClassRoom",
      required: true
    },

    academicYear: {
      type: String,
      required: true
    },

    tuitionFee: {
      type: Number,
      default: 0
    },

    examFee: {
      type: Number,
      default: 0
    },

    transportFee: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

// prevent duplicate fee structure
feeStructureSchema.index(
  { classRoom: 1, academicYear: 1 },
  { unique: true }
);

module.exports = mongoose.model("FeeStructure", feeStructureSchema);