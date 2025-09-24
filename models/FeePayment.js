const mongoose = require('mongoose');

const feePaymentSchema = new mongoose.Schema({
  user: { type: String, required: true }, // store user email or id (string) for simplicity
  date: { type: Date, required: true },
  amount: { type: Number, required: true },
  method: { type: String, default: 'Razorpay' },
  razorpay_order_id: String,
  razorpay_payment_id: String,
}, { timestamps: true });

module.exports = mongoose.model('FeePayment', feePaymentSchema);


