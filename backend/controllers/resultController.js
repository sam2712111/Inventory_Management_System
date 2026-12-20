const resultService = require("../services/resultService");

/* =========================
STUDENT REPORT CARD
========================= */
exports.studentResult = async (req, res) => {
  try {
    const { studentId, examId } = req.params;

    const result = await resultService.calculateStudentResult(
      studentId,
      examId
    );

    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.examResult = async (req, res) => {
  try {
    const result = await resultService.calculateExamResult(
      req.params.examId
    );

    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};