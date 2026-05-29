const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const User = require('../models/User');
const axios = require('axios');

const PAYPAL_API = process.env.PAYPAL_API || 'https://api-sandbox.paypal.com';
const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID;
const PAYPAL_SECRET = process.env.PAYPAL_SECRET;
const PHONE_NUMBER = process.env.PHONE_NUMBER || '0505163049';

router.post('/create-order', async (req, res) => {
  try {
    const { userId, amount } = req.body;
    
    const payment = new Payment({
      userId,
      amount,
      status: 'pending'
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
              currency_code: 'ILS',
              value: amount.toString()
            },
            description: 'Calisthenics Monthly Program + Nutrition Plan'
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
    
    res.json({ orderId: response.data.id, paymentId: payment._id, phoneNumber: PHONE_NUMBER });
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
    await payment.save();
    
    const user = await User.findById(userId);
    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000);
    
    user.subscription.status = 'active';
    user.subscription.startDate = startDate;
    user.subscription.endDate = endDate;
    user.subscription.paypalSubscriptionId = response.data.id;
    await user.save();
    
    res.json({ success: true, message: 'Payment successful' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/phone', (req, res) => {
  res.json({ phoneNumber: PHONE_NUMBER });
});

module.module.exports = router;
