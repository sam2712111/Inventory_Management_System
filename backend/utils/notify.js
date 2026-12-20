const Notification = require("../models/notificationModel");

const createNotification = async ({ title, message, type = "system", recipientType = "all" }) => {
    try {
        await Notification.create({
            title,
            message,
            type,
            recipientType
        });
    } catch (err) {
        console.log("NOTIFICATION ERROR:", err.message);
    }
};

module.exports = createNotification;