const express = require("express");
const router = express.Router();

const FeePayment = require("../models/finance/FeePayment");
const StudentFeeAccount = require("../models/finance/StudentFeeAccount");
const FeeStructure = require("../models/finance/FeeStructure");
const User = require("../models/User");

/* =========================
FINANCE DASHBOARD
========================= */
router.get("/dashboard", async (req, res) => {
  try {

    // =========================
    // ALL PAYMENTS
    // =========================
    const payments = await FeePayment.find();

    const totalRevenue = payments.reduce(
      (sum, p) => sum + (p.amount || 0),
      0
    );

    // =========================
    // ALL ACCOUNTS
    // =========================
    const accounts = await StudentFeeAccount.find()
      .populate("student")
      .populate("classRoom");

    const totalDue = accounts.reduce(
      (sum, a) => sum + (a.dueAmount || 0),
      0
    );

    // =========================
    // MONTHLY INCOME
    // =========================
    const monthlyIncomeMap = {};

    payments.forEach(p => {
      const month = new Date(p.createdAt).toISOString().slice(0, 7); // YYYY-MM

      monthlyIncomeMap[month] =
        (monthlyIncomeMap[month] || 0) + (p.amount || 0);
    });

    const monthlyIncome = Object.keys(monthlyIncomeMap).map(month => ({
      month,
      income: monthlyIncomeMap[month]
    }));

    // =========================
    // CLASS WISE INCOME
    // =========================
    const classMap = {};

    accounts.forEach(acc => {
      const className =
        acc.classRoom?.name || "Unknown";

      const paid = acc.paidAmount || 0;

      classMap[className] =
        (classMap[className] || 0) + paid;
    });

    const classWiseIncome = Object.keys(classMap).map(cls => ({
      className: cls,
      income: classMap[cls]
    }));

    // =========================
    // DEFUALTERS (PENDING DUES > 0)
    // =========================
    const defaulters = accounts
      .filter(a => a.dueAmount > 0)
      .map(a => ({
        student: a.student,
        classRoom: a.classRoom,
        dueAmount: a.dueAmount
      }));

    // =========================
    // TOTAL STUDENTS
    // =========================
    const students = await User.countDocuments({ role: "student" });

    res.json({
      summary: {
        totalRevenue,
        totalDue,
        totalStudents: students,
        totalTransactions: payments.length
      },

      monthlyIncome,
      classWiseIncome,
      defaulters
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;