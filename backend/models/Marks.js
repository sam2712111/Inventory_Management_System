const mongoose = require("mongoose");

const marksSchema = new mongoose.Schema(
{
    exam: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exam",
        required: true
    },

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",   // ✅ FIXED (was Student)
        required: true
    },

    classRoom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ClassRoom",
        required: true
    },

    subjectMarks: [
        {
            subject: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Subject"
            },
            marks: {
                type: Number,
                default: 0
            }
        }
    ],

    total: {
        type: Number,
        default: 0
    }
},
{ timestamps: true }
);

module.exports = mongoose.model("Marks", marksSchema);