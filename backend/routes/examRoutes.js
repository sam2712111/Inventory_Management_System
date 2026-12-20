const express = require("express");
const router = express.Router();

const examController = require("../controllers/examController");

/* =========================
CREATE EXAM
========================= */
router.post("/", examController.createExam);

/* =========================
GET ALL EXAMS
========================= */
router.get("/", examController.getAllExams);

/* =========================
GET SINGLE EXAM
========================= */
router.get("/:id", examController.getExamById);

/* =========================
UPDATE EXAM
========================= */
router.put("/:id", examController.updateExam);

/* =========================
DELETE EXAM
========================= */
router.delete("/:id", examController.deleteExam);

module.exports = router;