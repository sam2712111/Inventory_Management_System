const express = require("express");
const router = express.Router();
const axios = require("axios");
const isAuth = require("../middleware/authMiddleware");

const API = "http://localhost:5000/api";

/* =========================
TEACHER DASHBOARD
========================= */
router.get("/dashboard", isAuth, async (req, res) => {
    try {
        const user = req.session.user;

        const assignments = await axios.get(`${API}/assignments/teacher/${user._id}`)
            .then(r => r.data)
            .catch(() => []);

        res.render("teacherDashboard", {
            user,
            assignments
        });

    } catch (err) {
        res.send("Teacher dashboard error");
    }
});

/* =========================
MY CLASSES
========================= */
router.get("/classes", isAuth, async (req, res) => {
    try {
        const user = req.session.user;

        const data = await axios.get(`${API}/assignments/teacher/${user._id}`)
            .then(r => r.data);

        res.render("teacherClasses", {
            user,
            assignments: data
        });

    } catch (err) {
        res.send("Error loading classes");
    }
});

/* =========================
MARK ATTENDANCE PAGE
========================= */
router.get("/attendance", isAuth, async (req, res) => {
    try {
        const classes = await axios.get(`${API}/classes`).then(r => r.data);

        res.render("teacherAttendance", {
            user: req.session.user,
            classes
        });

    } catch (err) {
        res.send("Attendance page error");
    }
});

/* =========================
SAVE ATTENDANCE
========================= */
router.post("/attendance", isAuth, async (req, res) => {
    try {
        const { classRoom, date } = req.body;

        const students = await axios.get(`${API}/users`)
            .then(r => r.data)
            .then(users => users.filter(u => u.role === "student"));

        const attendanceData = students.map(s => ({
            student: s._id,
            classRoom,
            date,
            status: req.body[`status_${s._id}`] || "present"
        }));

        await axios.post(`${API}/attendance`, attendanceData);

        res.redirect("/teacher/attendance");

    } catch (err) {
        res.send("Attendance failed");
    }
});

/* =========================
MARKS ENTRY PAGE
========================= */
router.get("/marks", isAuth, async (req, res) => {
    try {
        const classes = await axios.get(`${API}/classes`).then(r => r.data);
        const subjects = await axios.get(`${API}/subjects`).then(r => r.data);

        res.render("teacherMarks", {
            user: req.session.user,
            classes,
            subjects
        });

    } catch (err) {
        res.send("Marks page error");
    }
});

/* =========================
ASSIGNMENTS PAGE
========================= */
router.get("/assignments", isAuth, async (req, res) => {
    try {
        res.render("teacherAssignments", {
            user: req.session.user
        });

    } catch (err) {
        res.send("Assignments error");
    }
});

module.exports = router;