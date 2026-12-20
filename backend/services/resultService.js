const Marks = require("../models/Marks");
const Exam = require("../models/Exam");

/* =========================
STUDENT RESULT CALCULATION
========================= */
exports.calculateStudentResult = async (studentId, examId) => {
  const marks = await Marks.find({
    student: studentId,
    exam: examId
  }).populate("subject");

  let totalObtained = 0;
  let totalMarks = 0;

  const subjectWise = marks.map((m) => {
    totalObtained += m.obtainedMarks;
    totalMarks += m.totalMarks;

    return {
      subject: m.subject.name,
      obtained: m.obtainedMarks,
      total: m.totalMarks
    };
  });

  const percentage = totalMarks
    ? Math.round((totalObtained / totalMarks) * 100)
    : 0;

  const status = percentage >= 40 ? "PASS" : "FAIL";

  return {
    studentId,
    examId,
    totalObtained,
    totalMarks,
    percentage,
    status,
    subjectWise
  };
};

exports.calculateExamResult = async (examId) => {
  const marks = await Marks.find({ exam: examId })
    .populate("student")
    .populate("subject");

  const resultMap = {};

  marks.forEach((m) => {
    if (!resultMap[m.student._id]) {
      resultMap[m.student._id] = {
        student: m.student.name,
        totalObtained: 0,
        totalMarks: 0,
        subjects: []
      };
    }

    resultMap[m.student._id].totalObtained += m.obtainedMarks;
    resultMap[m.student._id].totalMarks += m.totalMarks;

    resultMap[m.student._id].subjects.push({
      subject: m.subject.name,
      obtained: m.obtainedMarks,
      total: m.totalMarks
    });
  });

  return Object.values(resultMap).map((r) => {
    const percentage = Math.round(
      (r.totalObtained / r.totalMarks) * 100
    );

    return {
      ...r,
      percentage,
      status: percentage >= 40 ? "PASS" : "FAIL"
    };
  });
};