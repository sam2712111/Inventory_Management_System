const User = require("../models/User");
const Attendance = require("../models/Attendance");

// ===============================
// DATE FORMAT (SAFE INDIA FIX)
// ===============================
const formatDate = (date) => {
  const d = new Date(date);

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// ===============================
// DASHBOARD CONTROLLER
// ===============================
exports.getDashboardData = async (req, res) => {
  try {

    const today = new Date();
    const todayStr = today.toISOString().split("T")[0];

    // ===============================
    // RANGE GENERATOR (CLEAN + SAFE)
    // ===============================
    const getDays = (days) => {
      const arr = [];
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        arr.push(d.toISOString().split("T")[0]);
      }
      return arr;
    };

    const ranges = {
      "7days": getDays(7),
      "15days": getDays(15),
      "28days": getDays(28),
      "30days": getDays(30),
      "60days": getDays(60),
      "90days": getDays(90),
    };

    // ===============================
    // USER COUNTS
    // ===============================
    const [students, teachers, activeUsers] = await Promise.all([
      User.countDocuments({ role: "student" }),
      User.countDocuments({ role: "teacher" }),
      User.countDocuments({ isActive: true })
    ]);

    // ===============================
    // TODAY ATTENDANCE
    // ===============================
    const [todayPresent, todayTotal] = await Promise.all([
      Attendance.countDocuments({ date: todayStr, status: "present" }),
      Attendance.countDocuments({ date: todayStr })
    ]);

    const attendancePercentage =
      todayTotal > 0
        ? Number(((todayPresent / todayTotal) * 100).toFixed(2))
        : 0;

    // ===============================
    // CHART BUILDER
    // ===============================
    const buildChart = async (days) => {
      return Promise.all(
        days.map(async (date) => {

          const [present, total] = await Promise.all([
            Attendance.countDocuments({ date, status: "present" }),
            Attendance.countDocuments({ date })
          ]);

          return {
            date,
            percentage: total > 0
              ? Number(((present / total) * 100).toFixed(2))
              : 0
          };
        })
      );
    };

    // ===============================
    // ALL CHART DATA
    // ===============================
    const chartsData = {};

    for (let key in ranges) {
      chartsData[key] = await buildChart(ranges[key]);
    }

    // ===============================
    // RESPONSE
    // ===============================
    res.json({
      users: {
        students,
        teachers,
        activeUsers
      },
      attendance: {
        todayPresent,
        todayTotal,
        percentage: attendancePercentage
      },
      charts: chartsData
    });

  } catch (err) {
    console.log("DASHBOARD ERROR:", err.message);
    res.status(500).json({ msg: "Dashboard error" });
  }
};