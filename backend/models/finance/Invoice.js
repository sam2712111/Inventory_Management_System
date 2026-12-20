const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      unique: true,
      required: true
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    feeAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentFeeAccount",
      required: true
    },

    payment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FeePayment",
      required: true
    },

    amountPaid: {
      type: Number,
      required: true
    },

    dueAfterPayment: {
      type: Number,
      default: 0
    },

    paymentMode: {
      type: String,
      enum: ["cash", "online", "upi", "card"],
      required: true
    },

    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Invoice", invoiceSchema);