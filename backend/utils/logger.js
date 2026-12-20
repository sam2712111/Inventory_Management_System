const ActivityLog = require("../models/activityLogModel");
const Notification = require("../models/notificationModel");

const log = async ({
  action,
  performedBy,
  module,
  description,
  recipientType = "all"
}) => {
  try {
    // ✅ SAVE ACTIVITY LOG
    await ActivityLog.create({
      action,
      performedBy,
      module,
      description
    });

    // ✅ CREATE NOTIFICATION (THIS MAKES BELL WORK)
    await Notification.create({
      title: `${module} ${action}`,
      message: description,
      type: module.toLowerCase(),
      recipientType
    });

  } catch (err) {
    console.log("LOG ERROR:", err.message);
  }
};

module.exports = log;