const express = require("express");
const router = express.Router();

const controller = require("../controllers/resultController");

/* =========================
STUDENT RESULT
========================= */
router.get("/student/:studentId/:examId", controller.studentResult);

/* =========================
EXAM RESULT
========================= */
router.get("/exam/:examId", controller.examResult);

module.exports = router;




