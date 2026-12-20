const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  employeeId: {
    type: String,
    unique: true
  },

  phone: {
    type: String
  },

  department: {
    type: String
  },

  qualification: {
    type: String
  },

  experience: {
    type: String
  },

  joiningDate: {
    type: Date,
    default: Date.now
  },

  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  }
}, { timestamps: true });

module.exports = mongoose.model("Teacher", teacherSchema);