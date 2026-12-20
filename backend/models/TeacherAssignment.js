const mongoose = require("mongoose");

const teacherAssignmentSchema = new mongoose.Schema({
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    classRoom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ClassRoom", // ✅ FIXED HERE
        required: true,
    },
    subjects: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subject",
        }
    ],
}, { timestamps: true });

module.exports = mongoose.model("TeacherAssignment", teacherAssignmentSchema);