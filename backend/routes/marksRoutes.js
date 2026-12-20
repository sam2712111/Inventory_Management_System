const express = require("express");
const router = express.Router();

const Marks = require("../models/Marks");
const Exam = require("../models/Exam");
const User = require("../models/User");
const StudentAssignment = require("../models/StudentAssignment");

/* =========================
GET DATA FOR UI
========================= */
router.get("/", async (req, res) => {
    try {
        const examId = req.query.exam;

        if (!examId) return res.json({ exam: null, students: [] });

        const exam = await Exam.findById(examId)
            .populate("subjects")
            .populate("classRoom");

        const assignments = await StudentAssignment.find({
            classRoom: exam.classRoom._id
        }).populate("student");

        const students = assignments.map(a => ({
            _id: a.student._id,
            name: a.student.name,
            classRoom: exam.classRoom   // ✅ FIX: ALWAYS from exam
        }));

        res.json({ exam, students });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* =========================
SAVE / UPDATE MARKS
========================= */
router.post("/", async (req, res) => {
    try {
        const { exam, student, classRoom, subjectMarks } = req.body;

        // ✅ SAFE TOTAL (NO NEGATIVE MARKS)
        const total = subjectMarks.reduce((sum, s) => {
            const mark = Number(s.marks || 0);
            return sum + (mark < 0 ? 0 : mark);
        }, 0);

        await Marks.findOneAndUpdate(
            { exam, student },
            {
                exam,
                student,
                classRoom,
                subjectMarks,
                total
            },
            { upsert: true, new: true }
        );

        res.json({ msg: "Marks saved" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* =========================
GET ALL MARKS
========================= */
router.get("/all", async (req, res) => {
    try {
        const data = await Marks.find()
            .populate({
                path: "student",
                select: "name"
            })
            .populate({
                path: "classRoom",
                select: "name"
            })
            .populate({
                path: "exam",
                select: "name"
            })
            .populate("subjectMarks.subject");

        res.json(data);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* =========================
DELETE MARKS
========================= */
router.delete("/:id", async (req, res) => {
    try {
        await Marks.findByIdAndDelete(req.params.id);
        res.json({ msg: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;