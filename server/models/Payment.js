const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    default: 65 // ILS
  },
  currency: {
    type: String,
    default: 'ILS'
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  paypalOrderId: String,
  paypalTransactionId: String,
  refundPolicy: {
    type: String,
    default: 'NO_REFUNDS',
    enum: ['NO_REFUNDS', 'REFUND_DENIED', 'NON_REFUNDABLE']
  },
  subscriptionType: {
    type: String,
    enum: ['monthly', 'recurring'],
    default: 'recurring'
  },
  nextBillingDate: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date
});

module.exports = mongoose.model('Payment', paymentSchema);
