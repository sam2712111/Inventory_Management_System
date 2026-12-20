const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  exam: { type: mongoose.Schema.Types.ObjectId, ref: "Exam" },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  totalObtained: Number,
  totalMarks: Number,
  percentage: Number,
  status: {
    type: String,
    enum: ["pass", "fail"]
  },
  published: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("Result", resultSchema);