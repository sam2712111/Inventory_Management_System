const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    message: {
      type: String,
      required: true
    },

    type: {
      type: String,
      enum: [
        "attendance",
        "class",
        "user",
        "system",
        "course",     // ✅ ADD
        "subject",    // ✅ ADD
        "auth"        // ✅ ADD
      ],
      default: "system"
    },

    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    recipientType: {
      type: String,
      enum: ["admin", "teacher", "student", "all"],
      default: "all"
    },

    isRead: {
      type: Boolean,
      default: false
    }

  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);