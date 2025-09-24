const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const FeePayment = require('../models/FeePayment');
const User = require('../models/User');

// Placeholder routes for student functionality
router.get('/dashboard', (req, res) => {
  res.json({ message: 'Student dashboard data' });
});

router.get('/courses', (req, res) => {
  res.json({ message: 'Student courses data' });
});

router.get('/grades', (req, res) => {
  res.json({ message: 'Student grades data' });
});

// Profile get/update
router.get('/profile', async (req, res) => {
  try {
    const email = req.user?.email; // if auth middleware present
    const query = email ? { email } : { role: 'student' };
    const user = await User.findOne(query).select('-password');
    res.json(user);
  } catch (e) {
    res.status(500).json({ message: 'Failed to load profile' });
  }
});

router.put('/profile', async (req, res) => {
  try {
    const { name, avatar, phone, address, preferences } = req.body || {};
    const email = req.user?.email;
    const query = email ? { email } : { role: 'student' };
    const updated = await User.findOneAndUpdate(query, {
      ...(name !== undefined ? { name } : {}),
      ...(avatar !== undefined ? { avatar } : {}),
      ...(phone !== undefined ? { phone } : {}),
      ...(address !== undefined ? { address } : {}),
      ...(preferences ? { preferences } : {}),
    }, { new: true }).select('-password');
    res.json(updated);
  } catch (e) {
    res.status(500).json({ message: 'Failed to update profile' });
  }
});

// Razorpay integration (fees)
// Create order
router.post('/fees/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt = 'rcpt_' + Date.now() } = req.body || {};
    if (!amount || amount <= 0) return res.status(400).json({ message: 'Invalid amount' });
    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    const order = await instance.orders.create({ amount: Math.round(amount * 100), currency, receipt });
    res.json(order);
  } catch (err) {
    console.error('Razorpay create-order error', err);
    res.status(500).json({ message: 'Failed to create order' });
  }
});

// Verify payment signature
router.post('/fees/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: 'Missing fields' });
    }
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    hmac.update(razorpay_order_id + '|' + razorpay_payment_id);
    const digest = hmac.digest('hex');
    const valid = digest === razorpay_signature;
    if (!valid) return res.status(400).json({ message: 'Signature mismatch' });
    await FeePayment.create({
      user: (req.user?.email || 'student@campus.edu'),
      date: new Date(),
      amount: Number(req.body.amount || 0),
      method: 'Razorpay',
      razorpay_order_id,
      razorpay_payment_id,
    });
    res.json({ success: true });
  } catch (err) {
    console.error('Razorpay verify error', err);
    res.status(500).json({ message: 'Verification failed' });
  }
});

module.exports = router;