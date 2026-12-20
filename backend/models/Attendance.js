// const mongoose = require("mongoose");

// const attendanceSchema = new mongoose.Schema({

//     student: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User",
//         required: true
//     },

//     classRoom: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "ClassRoom", // ⚠️ make sure your Class model is also named ClassRoom
//         required: true
//     },

//     date: {
//         type: String, // keep STRING for your current system stability
//         required: true
//     },

//     status: {
//         type: String,
//         enum: ["present", "absent"],
//         required: true
//     },

//     markedBy: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User"
//     },

//     session: {
//         type: String,
//         default: "morning"
//     }

// }, { timestamps: true });

// module.exports = mongoose.model("Attendance", attendanceSchema);

const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    classRoom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ClassRoom",
        required: true
    },

    date: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["present", "absent"],
        required: true
    },

    markedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    session: {
        type: String,
        default: "morning"
    }

}, { timestamps: true });

/* 🔥 THIS IS THE MAGIC LINE */
attendanceSchema.index({ student: 1, classRoom: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);