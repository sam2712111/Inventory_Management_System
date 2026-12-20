const express = require("express");
const router = express.Router();

const financeController = require("../controllers/financeController");

/* =========================
FEE STRUCTURE
========================= */
router.post("/fee-structure", financeController.createFeeStructure);

/* =========================
AUTO / MANUAL STUDENT ACCOUNT
========================= */
router.post("/generate-account", financeController.generateStudentAccount);

/* 👉 AUTO TRIGGER FROM ERP */
router.post("/create-fee-account", financeController.generateStudentAccount);

/* =========================
PAYMENT
========================= */
router.post("/pay", financeController.payFee);

/* =========================
STUDENT ACCOUNT VIEW
========================= */
router.get("/account/:studentId", financeController.getStudentAccount);

/* =========================
REPORT
========================= */
router.get("/report", financeController.getFinanceReport);

/* =========================
SCHOLARSHIP
========================= */
router.post("/scholarship/apply", financeController.applyScholarship);
router.post("/scholarship/remove", financeController.removeScholarship);
router.get("/scholarship", financeController.getScholarship);

/* =========================
INVOICE
========================= */
router.get("/invoice/:id", financeController.getInvoice);
router.get("/invoices", financeController.getAllInvoices);

/* =========================
🔥 FINANCE DASHBOARD (MISSING EARLIER)
========================= */
router.get("/dashboard", financeController.getFinanceDashboard);

module.exports = router;