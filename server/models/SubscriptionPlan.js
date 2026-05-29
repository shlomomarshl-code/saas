const mongoose = require('mongoose');

const subscriptionPlanSchema = new mongoose.Schema({
  name: String,
  price: Number,
  currency: String,
  duration: Number, // days
  features: [String],
  recurring: Boolean,
  refundPolicy: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const defaultPlan = {
  name: 'Monthly Calisthenics & Nutrition',
  price: 65,
  currency: 'ILS',
  duration: 30,
  features: [
    'Full Calisthenics Program',
    'Nutrition Plan',
    'Progress Tracking',
    'Workout Logging',
    'Water Intake Tracking'
  ],
  recurring: true,
  refundPolicy: 'NO_REFUNDS' // No refunds allowed
};

module.exports = mongoose.model('SubscriptionPlan', subscriptionPlanSchema);
module.exports.defaultPlan = defaultPlan;
