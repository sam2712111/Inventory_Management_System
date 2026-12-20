const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true
  },

  class: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ClassRoom"
  }
}, { timestamps: true });

// prevent duplicate subject per course
subjectSchema.index({ name: 1, course: 1 }, { unique: true });

module.exports = mongoose.model("Subject", subjectSchema);