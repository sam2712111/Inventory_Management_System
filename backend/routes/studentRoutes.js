const express = require("express");
const router = express.Router();
const User = require("../models/User");

/* =========================
GET STUDENTS (FROM USER MODEL)
========================= */
router.get("/", async (req, res) => {
    try {

        const search = req.query.search
            ? { name: { $regex: req.query.search, $options: "i" } }
            : {};

        const students = await User.find({
            ...search,
            role: "student"
        }).select("-password");

        res.json(students);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

/* =========================
GET SINGLE STUDENT
========================= */
router.get("/:id", async (req, res) => {
    try {

        const student = await User.findById(req.params.id).select("-password");

        if (!student || student.role !== "student") {
            return res.status(404).json({
                msg: "Student not found"
            });
        }

        res.json(student);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

/* =========================
UPDATE STUDENT
========================= */
router.put("/:id", async (req, res) => {
    try {

        const { name, email } = req.body;

        const updated = await User.findByIdAndUpdate(
            req.params.id,
            { name, email },
            { new: true }
        ).select("-password");

        res.json(updated);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

/* =========================
DELETE STUDENT
========================= */
router.delete("/:id", async (req, res) => {
    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            msg: "Student deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

module.exports = router;