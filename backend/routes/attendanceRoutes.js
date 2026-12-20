const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const log = require("../utils/logger"); // ✅ ONLY ADD

/* =========================
HELPER: SAFE DATE FORMAT
========================= */
const formatDate = (date) => {
    const d = new Date(date);
    if (isNaN(d)) return null;
    return d.toISOString().split("T")[0];
};


/* =========================
SAVE ATTENDANCE
========================= */
router.post("/", async (req, res) => {
    try {
        const data = req.body;

        if (!Array.isArray(data) || data.length === 0) {
            return res.status(400).json({ msg: "Invalid attendance data" });
        }

        for (let item of data) {

            const cleanDate = formatDate(item.date);
            if (!cleanDate) continue;

            await Attendance.findOneAndUpdate(
                {
                    student: item.student,
                    classRoom: item.classRoom,
                    date: cleanDate
                },
                {
                    $set: {
                        status: item.status || "present"
                    },
                    $setOnInsert: {
                        student: item.student,
                        classRoom: item.classRoom,
                        date: cleanDate
                    }
                },
                {
                    upsert: true,
                    new: true,
                    runValidators: true
                }
            );

            // 🔔 ONLY ADD THIS
            log({
                action: "ATTENDANCE",
                performedBy: item.markedBy || null,
                module: "ATTENDANCE",
                description: `${item.markedBy || "Admin"} marked ${item.status} for student ${item.student}`
            });
        }

        res.json({ msg: "Attendance saved successfully" });

    } catch (err) {
        console.log("SAVE ERROR:", err);
        res.status(500).json({ error: err.message });
    }
});


/* =========================
DAILY REPORT
========================= */
router.get("/report/daily", async (req, res) => {
    try {

        let { date, page = 1, limit = 10 } = req.query;

        const cleanDate = formatDate(date);

        if (!cleanDate) {
            return res.json({
                total: 0,
                present: 0,
                absent: 0,
                percentage: 0,
                records: [],
                page: 1,
                totalPages: 1
            });
        }

        page = parseInt(page);
        limit = parseInt(limit);

        if (isNaN(page) || page < 1) page = 1;
        if (isNaN(limit) || limit < 1) limit = 10;

        const skip = (page - 1) * limit;

        const totalRecords = await Attendance.countDocuments({
            date: cleanDate
        });

        const records = await Attendance.find({
            date: cleanDate
        })
            .populate("student")
            .populate("classRoom")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const present = await Attendance.countDocuments({
            date: cleanDate,
            status: "present"
        });

        const absent = await Attendance.countDocuments({
            date: cleanDate,
            status: "absent"
        });

        const percentage = totalRecords
            ? Math.round((present / totalRecords) * 100)
            : 0;

        // 🔔 ONLY ADD THIS
        if (percentage < 75 && totalRecords > 0) {
            log({
                action: "WARNING",
                performedBy: null,
                module: "ATTENDANCE",
                description: `Low attendance ${percentage}% on ${cleanDate}`
            });
        }

        res.json({
            date: cleanDate,
            total: totalRecords,
            present,
            absent,
            percentage,
            records,
            page,
            totalPages: Math.ceil(totalRecords / limit)
        });

    } catch (err) {
        console.log("REPORT ERROR:", err);
        res.status(500).json({ error: err.message });
    }
});


/* =========================
GET BY CLASS + DATE
========================= */
router.get("/:classId/:date", async (req, res) => {
    try {

        const cleanDate = formatDate(req.params.date);

        if (!cleanDate) {
            return res.json([]);
        }

        const records = await Attendance.find({
            classRoom: req.params.classId,
            date: cleanDate
        }).populate("student");

        res.json(records);

    } catch (err) {
        console.log("LOAD ERROR:", err);
        res.status(500).json({ error: err.message });
    }
});


/* =========================
DELETE ATTENDANCE
========================= */
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Attendance.findByIdAndDelete(req.params.id);

        // 🔔 ONLY ADD THIS
        if (deleted) {
            log({
                action: "DELETE",
                performedBy: null,
                module: "ATTENDANCE",
                description: `Attendance deleted`
            });
        }

        res.json({ msg: "Deleted successfully" });

    } catch (err) {
        console.log("DELETE ERROR:", err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;