const express = require("express");
const router = express.Router();
const Subject = require("../models/Subject");
const isAuth = require("../middleware/authMiddleware");
const Course = require("../models/Course");
const log = require("../utils/logger"); // ✅ logger

/* CREATE SUBJECT */
router.post("/", async (req, res) => {
  try {
    console.log("API SUBJECT BODY:", req.body);

    const { name, course, createdBy } = req.body;

    if (!name || !course) {
      return res.status(400).json({ msg: "Name and course required" });
    }

    const exists = await Subject.findOne({ name, course });

    if (exists) {
      return res.status(400).json({ msg: "Subject already exists for this course" });
    }

    const newSubject = await Subject.create({ name, course });

    // ✅ SAFE LOGGING
    try {
      await log({
        action: "CREATE",
        performedBy: createdBy || req.session?.user?._id || null,
        module: "SUBJECT",
        description: `Subject ${name} created`
      });
    } catch (e) {
      console.log("LOG FAIL:", e.message);
    }

    res.json(newSubject);

  } catch (err) {
    console.log("SUBJECT API ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});


/* GET ALL */
router.get("/", async (req, res) => {
  try {
    const subjects = await Subject.find().populate("course");
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
EDIT SUBJECT PAGE
========================= */
router.get("/edit-subject/:id", isAuth, async (req, res) => {
    try {

        const subject = await Subject.findById(req.params.id).populate("course");
        const courses = await Course.find();

        if (!subject) {
            return res.send("Subject not found");
        }

        res.render("editSubject", {
            subjectData: subject,
            courses,
            user: req.session.user
        });

    } catch (err) {
        console.log(err.message);
        res.send("Error loading subject");
    }
});

/* =========================
UPDATE SUBJECT
========================= */
router.post("/update-subject/:id", isAuth, async (req, res) => {
    try {

        const updated = await Subject.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updated) {
            return res.send("Subject not found");
        }

        // optional logging
        try {
            await log({
                action: "UPDATE",
                performedBy: req.session?.user?._id || null,
                module: "SUBJECT",
                description: `Subject ${updated.name} updated`
            });
        } catch (e) {
            console.log("LOG FAIL:", e.message);
        }

        res.redirect("/admin/subjects");

    } catch (err) {
        console.log(err.message);
        res.send("Update failed");
    }
});

/* DELETE */
router.get("/delete-subject/:id", async (req, res) => {
    try {
        await Subject.findByIdAndDelete(req.params.id);
        res.redirect("/admin/subjects");
    } catch (err) {
        res.send("Delete failed");
    }
});

router.get("/:id", async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id).populate("course");

    if (!subject) {
      return res.status(404).json({ msg: "Subject not found" });
    }

    res.json(subject);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Subject.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ msg: "Subject not found" });
    }

    res.json({ msg: "Deleted successfully" });

  } catch (err) {
    console.log("DELETE SUBJECT ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;