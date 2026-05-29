const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const User = require('../models/User');
const axios = require('axios');

const PAYPAL_API = process.env.PAYPAL_API || 'https://api-sandbox.paypal.com';
const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID;
const PAYPAL_SECRET = process.env.PAYPAL_SECRET;
const PHONE_NUMBER = process.env.PHONE_NUMBER || '0505163049';

const MONTHLY_PRICE = 65; // ILS per month
const CURRENCY = 'ILS';
const NO_REFUND_POLICY = 'NO_REFUNDS'; // No refunds allowed

router.post('/create-order', async (req, res) => {
  try {
    const { userId } = req.body;
    
    // Fixed amount - 65 ILS per month
    const amount = MONTHLY_PRICE;
    
    const payment = new Payment({
      userId,
      amount,
      currency: CURRENCY,
      status: 'pending',
      refundPolicy: NO_REFUND_POLICY,
      subscriptionType: 'recurring'
    });
    await payment.save();
    
    const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`).toString('base64');
    
    const response = await axios.post(
      `${PAYPAL_API}/v2/checkout/orders`,
      {
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: {
              currency_code: CURRENCY,
              value: amount.toString()
            },
            description: `Calisthenics Monthly Program + Nutrition Plan - 30 Days (Non-Refundable)`
          }
        ],
        return_url: process.env.RETURN_URL || 'http://localhost:3000/success',
        cancel_url: process.env.CANCEL_URL || 'http://localhost:3000/cancel'
      },
      {
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    payment.paypalOrderId = response.data.id;
    await payment.save();
    
    res.json({ 
      orderId: response.data.id, 
      paymentId: payment._id, 
      phoneNumber: PHONE_NUMBER,
      price: MONTHLY_PRICE,
      currency: CURRENCY,
      refundPolicy: NO_REFUND_POLICY
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/capture-order', async (req, res) => {
  try {
    const { orderId, paymentId, userId } = req.body;
    
    const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`).toString('base64');
    
    const response = await axios.post(
      `${PAYPAL_API}/v2/checkout/orders/${orderId}/capture`,
      {},
      {
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    const payment = await Payment.findById(paymentId);
    payment.status = 'completed';
    payment.paypalTransactionId = response.data.id;
    payment.completedAt = new Date();
    payment.refundPolicy = NO_REFUND_POLICY;
    
    // Set next billing date to 30 days from now
    const nextBillingDate = new Date();
    nextBillingDate.setDate(nextBillingDate.getDate() + 30);
    payment.nextBillingDate = nextBillingDate;
    
    await payment.save();
    
    const user = await User.findById(userId);
    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000);
    
    user.subscription.status = 'active';
    user.subscription.startDate = startDate;
    user.subscription.endDate = endDate;
    user.subscription.paypalSubscriptionId = response.data.id;
    await user.save();
    
    res.json({ 
      success: true, 
      message: 'Payment successful - Subscription is non-refundable',
      nextBillingDate,
      price: MONTHLY_PRICE,
      currency: CURRENCY
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/phone', (req, res) => {
  res.json({ phoneNumber: PHONE_NUMBER });
});

router.get('/pricing', (req, res) => {
  res.json({
    monthlyPrice: MONTHLY_PRICE,
    currency: CURRENCY,
    refundPolicy: NO_REFUND_POLICY,
    recurringBilling: true,
    billingCycle: '30 days',
    features: [
      'Full Calisthenics Program (2 weeks)',
      'Daily Nutrition Plan',
      'Progress Tracking',
      'Workout Logging',
      'Water Intake Tracking',
      'Hebrew & English Support'
    ],
    terms: {
      noRefunds: 'No refunds are provided after payment is completed',
      recurringBilling: 'Payment will be charged every 30 days automatically',
      cancellation: 'You can cancel your subscription anytime before the next billing date'
    }
  });
});

router.post('/request-refund', async (req, res) => {
  try {
    const { paymentId } = req.body;
    const payment = await Payment.findById(paymentId);
    
    // Always deny refunds
    res.status(400).json({
      success: false,
      message: 'Refunds are not allowed. This subscription is non-refundable.',
      refundPolicy: NO_REFUND_POLICY,
      terms: 'All sales are final. No refunds will be issued.'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
