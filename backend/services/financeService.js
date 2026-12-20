const FeeStructure = require("../models/finance/FeeStructure");
const StudentFeeAccount = require("../models/finance/StudentFeeAccount");
const User = require("../models/User");

/**
 * AUTO CREATE FEE ACCOUNT
 * Call this whenever student is created or assigned to class
 */
exports.createFeeAccountForStudent = async ({
  studentId,
  classRoom,
  academicYear
}) => {
  try {
    const student = await User.findById(studentId);

    if (!student || student.role !== "student") {
      throw new Error("Invalid student");
    }

    // check duplicate
    const existing = await StudentFeeAccount.findOne({
      student: studentId,
      academicYear
    });

    if (existing) {
      return existing;
    }

    const feeStructure = await FeeStructure.findOne({
      classRoom,
      academicYear
    });

    if (!feeStructure) {
      throw new Error("Fee structure not found for class");
    }

    const totalFee =
      feeStructure.tuitionFee +
      feeStructure.examFee +
      feeStructure.transportFee;

    const account = await StudentFeeAccount.create({
      student: studentId,
      classRoom,
      academicYear,
      totalFee,
      paidAmount: 0,
      dueAmount: totalFee
    });

    return account;

  } catch (err) {
    throw err;
  }
};

exports.recordPayment = async ({
  studentId,
  amount,
  mode = "cash"
}) => {
  try {

    const account = await StudentFeeAccount.findOne({
      student: studentId
    });

    if (!account) {
      throw new Error("Fee account not found");
    }

    account.paidAmount += amount;
    account.dueAmount = account.totalFee - account.paidAmount;

    if (account.dueAmount <= 0) {
      account.status = "paid";
      account.dueAmount = 0;
    } else {
      account.status = "partial";
    }

    account.transactions.push({
      amount,
      mode,
      date: new Date()
    });

    await account.save();

    return account;

  } catch (err) {
    throw err;
  }
};

exports.getDashboard = async () => {
  try {

    const accounts = await StudentFeeAccount.find();

    let totalRevenue = 0;
    let pendingDues = 0;

    const classWiseIncome = {};

    accounts.forEach(acc => {

      totalRevenue += acc.paidAmount;
      pendingDues += acc.dueAmount;

      const cls = acc.classRoom?.toString();

      if (!classWiseIncome[cls]) {
        classWiseIncome[cls] = 0;
      }

      classWiseIncome[cls] += acc.paidAmount;
    });

    return {
      totalRevenue,
      pendingDues,
      classWiseIncome
    };

  } catch (err) {
    return {
      totalRevenue: 0,
      pendingDues: 0,
      classWiseIncome: {}
    };
  }
};