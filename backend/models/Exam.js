const mongoose = require("mongoose");

const examSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: ["midterm", "final", "practical", "assignment"],
        default: "midterm"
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

    subjects: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subject"
    }],

    duration: {
        type: String // auto from course
    },

    status: {
        type: String,
        default: "draft"
    }

}, { timestamps: true });

module.exports = mongoose.model("Exam", examSchema);