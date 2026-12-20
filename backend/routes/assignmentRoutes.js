const express = require("express");
const router = express.Router();

const StudentAssignment = require("../models/StudentAssignment");
const TeacherAssignment = require("../models/TeacherAssignment");

// 👉 ADD THIS HERE
const financeService = require("../services/financeService");

// 🔥 MODELS (keep as you already have)
require("../models/Course");
require("../models/ClassRoom");
require("../models/Subject");
require("../models/User");

/* =========================
ASSIGN STUDENT (CREATE OR UPDATE)
========================= */
router.post("/student", async (req, res) => {
    try {
        let { student, course, classRoom, subjects } = req.body;

        if (!Array.isArray(subjects)) {
            subjects = subjects ? [subjects] : [];
        }

        if (!student || !course || !classRoom || subjects.length === 0) {
            return res.status(400).json({ msg: "All fields required" });
        }

        const data = await StudentAssignment.findOneAndUpdate(
            { student },
            {
                student,
                course,
                classRoom,
                subjects
            },
            { new: true, upsert: true }
        );

        // 2️⃣ 🔥 ERP FINANCE INTEGRATION (NEW ADDITION)
        try {
            const financeService = require("../services/financeService");
            await financeService.createFeeAccountForStudent({
                studentId: student,
                classRoom,
                academicYear
            });

        } catch (financeErr) {
            console.log("FINANCE ERROR:", financeErr.message);
            // ❗ IMPORTANT: do NOT break assignment flow if finance fails
        }

        res.json(data);

    } catch (err) {
        console.log(err.message);
        res.status(500).json({ error: err.message });
    }
});


/* =========================
GET STUDENT ASSIGNMENT (FIXED FINAL VERSION)
========================= */
router.get("/students", async (req, res) => {
    try {
        const User = require("../models/User");

        const students = await User.find({ role: "student" }).select("-password");

        const assignments = await StudentAssignment.find()
            .populate("student")
            .populate("course")
            .populate("classRoom")
            .populate("subjects");

        const map = new Map();

        assignments.forEach(a => {
            if (a.student && a.student._id) {
                map.set(a.student._id.toString(), a);
            }
        });

        const result = students.map(student => {

            const assign = map.get(student._id.toString());

            return {
                _id: student._id,
                name: student.name,
                email: student.email,

                // SAFE DISPLAY (NO LOGIC CHANGE)
                course: assign?.course?.name || "Not Assigned",
                classRoom: assign?.classRoom?.name || "Not Assigned",

                subjects: assign?.subjects?.length
                    ? assign.subjects.map(s => s?.name || "Unknown")
                    : []
            };
        });

        res.json(result);

    } catch (err) {
        console.log(err.message);
        res.status(500).json({ error: err.message });
    }
});

/* =========================
ASSIGN TEACHER
========================= */
router.post("/teacher", async (req, res) => {
    try {
        const { teacher, course, classRoom, subjects } = req.body;

        const data = await TeacherAssignment.findOneAndUpdate(
            { teacher },
            { teacher, course, classRoom, subjects },
            { new: true, upsert: true }
        );

        res.json(data);

    } catch (err) {
        console.log(err.message);
        res.status(500).json({ error: err.message });
    }
});

/* =========================
GET TEACHER ASSIGNMENT
========================= */
router.get("/teacher/:id", async (req, res) => {
    try {
        const data = await TeacherAssignment.findOne({ teacher: req.params.id })
            .populate("course")
            .populate("classRoom")
            .populate("subjects");

        res.json(data);

    } catch (err) {
        console.log(err.message);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;