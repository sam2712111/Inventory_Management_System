const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["admin", "teacher", "student"],
      default: "student"
    },

    isActive: {
      type: Boolean,
      default: false
    },

    // 🔹 OPTIONAL RELATIONS (GOOD DESIGN - KEEP)
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      default: null
    },

    classRoom: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClassRoom",
      default: null
    }

  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);