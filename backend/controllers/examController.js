const Exam = require("../models/Exam");
const Course = require("../models/Course");

exports.createExam = async (req, res) => {
    try {
        const { name, type, course, classRoom, subjects } = req.body;

        const courseData = await Course.findById(course);

        const exam = await Exam.create({
            name,
            type,
            course,
            classRoom,
            subjects: Array.isArray(subjects) ? subjects : [subjects],
            duration: courseData?.duration || ""
        });

        const populated = await Exam.findById(exam._id)
            .populate("course")
            .populate("classRoom")
            .populate("subjects");

        res.json(populated);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllExams = async (req, res) => {
    try {
        const exams = await Exam.find()
            .populate("course")
            .populate("classRoom")
            .populate("subjects")
            .sort({ createdAt: -1 });

        res.json(exams);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getExamById = async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id)
            .populate("course")
            .populate("classRoom")
            .populate("subjects");

        if (!exam) return res.status(404).json({ msg: "Exam not found" });

        res.json(exam);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateExam = async (req, res) => {
    try {
        const { subjects, course } = req.body;

        let updateData = { ...req.body };

        // ensure subjects array
        if (subjects) {
            updateData.subjects = Array.isArray(subjects) ? subjects : [subjects];
        }

        // update duration if course changes
        if (course) {
            const courseData = await Course.findById(course);
            updateData.duration = courseData?.duration || "";
        }

        const updated = await Exam.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        )
        .populate("course")
        .populate("classRoom")
        .populate("subjects");

        res.json(updated);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteExam = async (req, res) => {
    try {
        await Exam.findByIdAndDelete(req.params.id);
        res.json({ message: "Exam deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};