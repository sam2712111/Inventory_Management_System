const Notification = require("../models/notificationModel");

/* =========================
GET NOTIFICATIONS (FIXED)
========================= */
exports.getNotifications = async (req, res) => {
  try {
    const role =
      req.session?.user?.role ||
      req.headers["x-user-role"] ||
      "admin";

    const notifications = await Notification.find({
      $or: [
        { recipientType: "all" },
        { recipientType: role }
      ]
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: notifications
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
MARK AS READ (UNCHANGED)
========================= */
exports.markAsRead = async (req, res) => {
  try {
    const updated = await Notification.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );

    res.json({
      success: true,
      data: updated
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};