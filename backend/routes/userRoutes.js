const express = require("express");
const router = express.Router();
const User = require("../models/User");
const log = require("../utils/logger"); // ✅ added

/* GET ALL USERS */
router.get("/", async (req, res) => {
  try {
    const search = req.query.search
      ? { name: { $regex: req.query.search, $options: "i" } }
      : {};

    const users = await User.find(search)
      .populate("course")
      .populate("classRoom")
      .select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* GET BY ID */
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* UPDATE USER */
router.put("/:id", async (req, res) => {
  try {
    const { name, email, role, course, classRoom } = req.body;

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        role,
        course,
        classRoom
      },
      { new: true }
    )
      .populate("course")
      .populate("classRoom")
      .select("-password");

    // 🔔 notification
    if (updated) {
      await log({
        action: "UPDATE",
        performedBy: req.session?.user?._id || null,
        module: "USER",
        description: `User ${updated.name} updated`,
        recipientType: "admin"
      });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* DELETE USER */
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);

    // 🔔 notification
    if (deleted) {
      await log({
        action: "DELETE",
        performedBy: req.session?.user?._id || null,
        module: "USER",
        description: `User ${deleted.name} deleted`,
        recipientType: "admin"
      });
    }

    res.json({ msg: "User deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ROLE FILTER */
router.get("/role/:role", async (req, res) => {
  try {
    const users = await User.find({ role: req.params.role }).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;