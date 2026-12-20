const express = require("express");
const router = express.Router();

const Attendance = require("../models/Attendance");

/* ======================================
   DAILY ATTENDANCE REPORT
====================================== */
router.get("/daily", async (req, res) => {
    try {

        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                msg: "Date is required (YYYY-MM-DD)"
            });
        }

        const records = await Attendance.find({ date });

        const total = records.length;
        const present = records.filter(r => r.status === "present").length;
        const absent = total - present;

        res.json({
            date,
            total,
            present,
            absent,
            percentage: total === 0 ? 0 : ((present / total) * 100).toFixed(2),
            records
        });

    } catch (error) {
        res.status(500).json({
            msg: "Daily report failed",
            error: error.message
        });
    }
});


/* ======================================
   STUDENT ATTENDANCE REPORT
====================================== */
router.get("/student/:id", async (req, res) => {
    try {

        const records = await Attendance.find({
            student: req.params.id
        });

        const total = records.length;
        const present = records.filter(r => r.status === "present").length;
        const absent = total - present;

        res.json({
            studentId: req.params.id,
            total,
            present,
            absent,
            percentage: total === 0 ? 0 : ((present / total) * 100).toFixed(2),
            records
        });

    } catch (error) {
        res.status(500).json({
            msg: "Student report failed",
            error: error.message
        });
    }
});


/* ======================================
   CLASS ATTENDANCE REPORT
====================================== */
router.get("/class/:classId", async (req, res) => {
    try {

        const records = await Attendance.find({
            classRoom: req.params.classId
        });

        const total = records.length;
        const present = records.filter(r => r.status === "present").length;
        const absent = total - present;

        res.json({
            classId: req.params.classId,
            total,
            present,
            absent,
            percentage: total === 0 ? 0 : ((present / total) * 100).toFixed(2),
            records
        });

    } catch (error) {
        res.status(500).json({
            msg: "Class report failed",
            error: error.message
        });
    }
});

module.exports = router;