const ActivityLog = require("../models/activityLogModel");

exports.createLog = async ({ action, performedBy, module, description }) => {
  try {
    await ActivityLog.create({
      action,
      performedBy,
      module,
      description
    });
  } catch (err) {
    console.log("LOG ERROR:", err.message);
  }
};