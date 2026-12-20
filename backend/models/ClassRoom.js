const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true
  }
}, { timestamps: true });

// 🔥 prevent duplicate class inside same course
classSchema.index({ name: 1, course: 1 }, { unique: true });

module.exports = mongoose.model("ClassRoom", classSchema);