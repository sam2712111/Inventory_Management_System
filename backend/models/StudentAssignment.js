const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    classRoom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ClassRoom",
        required: true
    },

    // 🔥 ADD THIS (THIS WAS MISSING)
    subjects: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subject"
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model("StudentAssignment", assignmentSchema);