const express = require("express");
const router = express.Router();
const Course = require("../models/Course");
const log = require("../utils/logger");

/* =========================
CREATE COURSE
========================= */
router.post("/", async (req, res) => {
  try {
    let { name, description, duration, createdBy } = req.body;

    if (!name) {
      return res.status(400).json({ msg: "Course name required" });
    }

    name = name.trim().toLowerCase();

    const existing = await Course.findOne({ name });

    if (existing) {
      return res.status(400).json({ msg: "Course already exists" });
    }

    const course = await Course.create({
      name,
      description,
      duration
    });

    // ✅ SAFE LOGGING
    try {
      await log({
        action: "CREATE",
        performedBy: createdBy || req.session?.user?._id || null,
        module: "COURSE",
        description: `Course ${name} created`
      });
    } catch (e) {
      console.log("LOG FAIL:", e.message);
    }

    res.json(course);

  } catch (err) {
    console.log("COURSE CREATE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});


/* =========================
GET ALL COURSES
========================= */
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* =========================
GET SINGLE COURSE
========================= */
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ msg: "Course not found" });
    }

    res.json(course);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* =========================
UPDATE COURSE
========================= */
router.put("/:id", async (req, res) => {
  try {
    let { name, description, duration, updatedBy } = req.body;

    if (name) {
      name = name.trim().toLowerCase();

      const existing = await Course.findOne({
        name,
        _id: { $ne: req.params.id }
      });

      if (existing) {
        return res.status(400).json({ msg: "Course already exists" });
      }
    }

    const updated = await Course.findByIdAndUpdate(
      req.params.id,
      { name, description, duration },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: "Course not found" });
    }

    // ✅ SAFE LOGGING
    try {
      await log({
        action: "UPDATE",
        performedBy: updatedBy || req.session?.user?._id || null,
        module: "COURSE",
        description: `Course ${updated.name} updated`
      });
    } catch (e) {
      console.log("LOG FAIL:", e.message);
    }

    res.json(updated);

  } catch (err) {
    console.log("COURSE UPDATE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});


/* =========================
DELETE COURSE
========================= */
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Course.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ msg: "Course not found" });
    }

    // ✅ SAFE LOGGING
    try {
      await log({
        action: "DELETE",
        performedBy: req.body.deletedBy || req.session?.user?._id || null,
        module: "COURSE",
        description: `Course ${deleted.name} deleted`
      });
    } catch (e) {
      console.log("LOG FAIL:", e.message);
    }

    res.json({ msg: "Course deleted" });

  } catch (err) {
    console.log("COURSE DELETE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;