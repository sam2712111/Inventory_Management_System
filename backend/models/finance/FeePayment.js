const mongoose = require("mongoose");

const feePaymentSchema = new mongoose.Schema(
  {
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

    amount: {
      type: Number,
      required: true
    },

    paymentMode: {
      type: String,
      enum: ["cash", "online", "upi", "card"],
      required: true
    },

    transactionId: {
      type: String
    },

    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    date: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FeePayment", feePaymentSchema);