const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema(
  {
    action: {
      type: String,
      required: true // CREATE, UPDATE, DELETE, LOGIN etc
    },

    module: {
      type: String,
      required: true // USER, COURSE, ATTENDANCE, SUBJECT etc
    },

    description: {
      type: String,
      required: true
    },

    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    isRead: {
      type: Boolean,
      default: false // 🔔 for notification bell
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("ActivityLog", activityLogSchema);