const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String
  },
  duration: {
    type: String
  },

  // 🔥 ADD THIS
  subjects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject"
  }]
}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);