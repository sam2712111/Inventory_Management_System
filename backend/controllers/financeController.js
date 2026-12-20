const FeeStructure = require("../models/finance/FeeStructure");
const StudentFeeAccount = require("../models/finance/StudentFeeAccount");
const FeePayment = require("../models/finance/FeePayment");
const User = require("../models/User");
const Scholarship = require("../models/finance/Scholarship");
const Invoice = require("../models/finance/Invoice");

const DEFAULT_ACADEMIC_YEAR = "2025-2026";

/* =========================
CREATE FEE STRUCTURE
========================= */
exports.createFeeStructure = async (req, res) => {
  try {
    const fee = await FeeStructure.create(req.body);
    res.json(fee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
GENERATE STUDENT ACCOUNT
========================= */
exports.generateStudentAccount = async (req, res) => {
  try {
    const {
      studentId,
      classRoom,
      academicYear = DEFAULT_ACADEMIC_YEAR
    } = req.body;

    const student = await User.findById(studentId);

    if (!student || student.role !== "student") {
      return res.status(404).json({ msg: "Student not found" });
    }

    const feeStructure = await FeeStructure.findOne({
      classRoom,
      academicYear
    });

    if (!feeStructure) {
      return res.status(404).json({ msg: "Fee structure not found" });
    }

    const totalFee =
      Number(feeStructure.tuitionFee || 0) +
      Number(feeStructure.examFee || 0) +
      Number(feeStructure.transportFee || 0);

    const exists = await StudentFeeAccount.findOne({
      student: studentId,
      academicYear
    });

    if (exists) {
      return res.status(400).json({ msg: "Account already exists" });
    }

    const account = await StudentFeeAccount.create({
      student: studentId,
      classRoom,
      academicYear,
      totalFee,
      paidAmount: 0,
      dueAmount: totalFee,
      discount: 0
    });

    res.json({
      message: "Fee account created successfully",
      account
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
PAY FEE
========================= */
exports.payFee = async (req, res) => {
  try {
    const {
      studentId,
      amount,
      paymentMode,
      transactionId,
      receivedBy
    } = req.body;

    const account = await StudentFeeAccount.findOne({
      student: studentId
    });

    if (!account) {
      return res.status(404).json({ msg: "Fee account not found" });
    }

    const payAmount = Number(amount);

    account.paidAmount += payAmount;
    account.dueAmount =
      account.totalFee - account.paidAmount - (account.discount || 0);

    if (account.dueAmount < 0) account.dueAmount = 0;

    await account.save();

    const payment = await FeePayment.create({
      student: studentId,
      feeAccount: account._id,
      amount: payAmount,
      paymentMode,
      transactionId,
      receivedBy
    });

    const invoice = await Invoice.create({
      invoiceNumber: generateInvoiceNumber(),
      student: studentId,
      feeAccount: account._id,
      payment: payment._id,
      amountPaid: payAmount,
      dueAfterPayment: account.dueAmount,
      paymentMode,
      issuedBy: receivedBy
    });

    res.json({
      message: "Payment successful",
      account,
      payment,
      invoice
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
GET STUDENT ACCOUNT
========================= */
exports.getStudentAccount = async (req, res) => {
  try {
    const account = await StudentFeeAccount.find({
      student: req.params.studentId
    })
      .populate("student")
      .populate("classRoom");

    res.json(account);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
FINANCE REPORT (BASE)
========================= */
exports.getFinanceReport = async (req, res) => {
  try {
    const payments = await FeePayment.find();
    const accounts = await StudentFeeAccount.find();

    const totalCollection = payments.reduce(
      (sum, p) => sum + (p.amount || 0),
      0
    );

    const totalDue = accounts.reduce(
      (sum, a) => sum + (a.dueAmount || 0),
      0
    );

    res.json({
      totalCollection,
      totalDue,
      totalTransactions: payments.length
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
SCHOLARSHIP APPLY
========================= */
exports.applyScholarship = async (req, res) => {
  try {
    const {
      studentId,
      classRoom,
      academicYear = DEFAULT_ACADEMIC_YEAR,
      type,
      value,
      reason
    } = req.body;

    const account = await StudentFeeAccount.findOne({
      student: studentId,
      academicYear
    });

    if (!account) {
      return res.status(404).json({ msg: "Fee account not found" });
    }

    const exists = await Scholarship.findOne({
      student: studentId,
      academicYear
    });

    if (exists) {
      return res.status(400).json({ msg: "Scholarship already exists" });
    }

    let discount = 0;

    if (type === "percentage") {
      discount = (account.totalFee * value) / 100;
    } else {
      discount = Number(value);
    }

    account.discount = discount;
    account.dueAmount =
      account.totalFee - account.paidAmount - discount;

    if (account.dueAmount < 0) account.dueAmount = 0;

    await account.save();

    const scholarship = await Scholarship.create({
      student: studentId,
      classRoom,
      academicYear,
      type,
      value,
      reason
    });

    res.json({
      message: "Scholarship applied",
      account,
      scholarship
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
REMOVE SCHOLARSHIP
========================= */
exports.removeScholarship = async (req, res) => {
  try {
    const { studentId, academicYear = DEFAULT_ACADEMIC_YEAR } = req.body;

    const account = await StudentFeeAccount.findOne({
      student: studentId,
      academicYear
    });

    if (!account) {
      return res.status(404).json({ msg: "Account not found" });
    }

    const scholarship = await Scholarship.findOne({
      student: studentId,
      academicYear
    });

    if (!scholarship) {
      return res.status(404).json({ msg: "No scholarship found" });
    }

    account.discount = 0;
    account.dueAmount = account.totalFee - account.paidAmount;

    await account.save();
    await Scholarship.deleteOne({ _id: scholarship._id });

    res.json({
      message: "Scholarship removed",
      account
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
GET SCHOLARSHIP
========================= */
exports.getScholarship = async (req, res) => {
  try {
    const data = await Scholarship.find()
      .populate("student")
      .populate("classRoom");

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
INVOICE
========================= */
const generateInvoiceNumber = () => {
  const date = new Date();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `INV-${date.getFullYear()}${date.getMonth() + 1}${date.getDate()}-${random}`;
};

/* =========================
GET INVOICE
========================= */
exports.getInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate("student")
      .populate("feeAccount")
      .populate("payment")
      .populate("issuedBy");

    if (!invoice) {
      return res.status(404).json({ msg: "Invoice not found" });
    }

    res.json(invoice);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
ALL INVOICES
========================= */
exports.getAllInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find()
      .populate("student")
      .sort({ createdAt: -1 });

    res.json(invoices);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
FINANCE DASHBOARD API (ERP CORE)
========================= */
exports.getFinanceDashboard = async (req, res) => {
  try {
    const payments = await FeePayment.find().populate("student");
    const accounts = await StudentFeeAccount.find().populate("student");

    /* =========================
    TOTAL REVENUE
    ========================= */
    const totalRevenue = payments.reduce(
      (sum, p) => sum + Number(p.amount || 0),
      0
    );

    /* =========================
    TOTAL PENDING DUES
    ========================= */
    const pendingDues = accounts.reduce(
      (sum, a) => sum + Number(a.dueAmount || 0),
      0
    );

    /* =========================
    MONTHLY INCOME (ERP FORMAT FOR CHARTS)
    ========================= */
    const monthlyMap = {};

    payments.forEach(p => {
      const date = new Date(p.createdAt);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

      monthlyMap[key] = (monthlyMap[key] || 0) + Number(p.amount || 0);
    });

    const monthlyIncome = Object.keys(monthlyMap)
      .sort()
      .map(month => ({
        month,
        amount: monthlyMap[month]
      }));

    /* =========================
    CLASS WISE INCOME
    ========================= */
    const classMap = {};

    payments.forEach(p => {
      const cls =
        p?.student?.classRoom?.name ||
        p?.student?.classRoom ||
        "Unknown";

      classMap[cls] = (classMap[cls] || 0) + Number(p.amount || 0);
    });

    /* =========================
    DEFUALTER LIST
    ========================= */
    const defaulters = accounts
      .filter(a => Number(a.dueAmount || 0) > 0)
      .map(a => ({
        studentName: a.student?.name || "Unknown",
        studentId: a.student?._id,
        classRoom: a.classRoom,
        dueAmount: Number(a.dueAmount || 0)
      }));

    /* =========================
    SUCCESS RATE
    ========================= */
    const successRate =
      accounts.length === 0
        ? 0
        : Math.round(
            ((accounts.length - defaulters.length) / accounts.length) * 100
          );

    /* =========================
    RESPONSE (ERP DASHBOARD READY)
    ========================= */
    res.json({
      totalRevenue,
      pendingDues,
      totalStudents: accounts.length,
      totalTransactions: payments.length,

      monthlyIncome,
      classIncome: classMap,

      defaulters,
      successRate
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};