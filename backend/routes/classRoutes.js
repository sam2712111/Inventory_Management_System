const express = require("express");
const router = express.Router();
const ClassRoom = require("../models/ClassRoom");
const log = require("../utils/logger");

/* =========================
CREATE CLASS
========================= */
router.post("/", async (req, res) => {
  try {
    const { name, course, createdBy } = req.body;

    if (!name || !course) {
      return res.status(400).json({ msg: "Name and course required" });
    }

    const exists = await ClassRoom.findOne({ name, course });

    if (exists) {
      return res.status(400).json({ msg: "Class already exists for this course" });
    }

    const newClass = await ClassRoom.create({ name, course });

    // ✅ SAFE LOGGING
    try {
      await log({
        action: "CREATE",
        performedBy: createdBy || req.session?.user?._id || null,
        module: "CLASS",
        description: `Class ${name} created`
      });
    } catch (e) {
      console.log("LOG FAIL:", e.message);
    }

    res.json(newClass);

  } catch (err) {
    console.log("CLASS CREATE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});


/* =========================
GET ALL
========================= */
router.get("/", async (req, res) => {
  try {
    const classes = await ClassRoom.find().populate("course");
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* =========================
DELETE CLASS
========================= */
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await ClassRoom.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ msg: "Class not found" });
    }

    // ✅ SAFE LOGGING
    try {
      await log({
        action: "DELETE",
        performedBy: req.body.deletedBy || req.session?.user?._id || null,
        module: "CLASS",
        description: `Class ${deleted.name} deleted`
      });
    } catch (e) {
      console.log("LOG FAIL:", e.message);
    }

    res.json({ msg: "Deleted successfully" });

  } catch (err) {
    console.log("CLASS DELETE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});


/* =========================
UPDATE CLASS
========================= */
router.put("/:id", async (req, res) => {
  try {
    const updated = await ClassRoom.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: "Class not found" });
    }

    // ✅ SAFE LOGGING
    try {
      await log({
        action: "UPDATE",
        performedBy: req.body.updatedBy || req.session?.user?._id || null,
        module: "CLASS",
        description: `Class ${updated.name} updated`
      });
    } catch (e) {
      console.log("LOG FAIL:", e.message);
    }

    res.json(updated);

  } catch (err) {
    console.log("CLASS UPDATE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
GET SINGLE CLASS
========================= */
router.get("/:id", async (req, res) => {
  try {

    const classData = await ClassRoom
      .findById(req.params.id)
      .populate("course");

    if (!classData) {
      return res.status(404).json({
        msg: "Class not found"
      });
    }

    res.json(classData);

  } catch (err) {

    console.log("GET CLASS ERROR:", err.message);

    res.status(500).json({
      error: err.message
    });
  }
});
module.exports = router;