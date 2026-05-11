import express from 'express';
import crypto from 'crypto';
import Order from '../models/Order.js';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// ── POST /api/payments/checkout ────────────────────────
// e-Payment: Simulates a Razorpay/Stripe checkout flow.
// In production: verify webhook signature, use idempotency keys, apply PCI-DSS controls.
router.post('/checkout', authenticate, async (req, res) => {
  try {
    const { items, billingInfo, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = parseFloat((subtotal * 0.18).toFixed(2)); // 18% GST (mock)
    const total = parseFloat((subtotal + tax).toFixed(2));

    // Simulate payment gateway — generate a fake transaction ID
    // In production: call Razorpay/Stripe API and verify payment before granting access
    const paymentId = `TXN-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;

    // Determine what to grant based on cart items
    let grantedPremium = false;
    let premiumExpiry = null;
    let grantedCredits = 0;

    for (const item of items) {
      if (item.type === 'premium_monthly') {
        grantedPremium = true;
        premiumExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
      } else if (item.type === 'premium_annual') {
        grantedPremium = true;
        premiumExpiry = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000); // 1 year
      } else if (item.type === 'credits_5') {
        grantedCredits += 5;
      } else if (item.type === 'credits_20') {
        grantedCredits += 20;
      }
    }

    // Update user
    const updateData = {};
    if (grantedPremium) {
      updateData.isPremium = true;
      updateData.premiumExpiry = premiumExpiry;
    }
    if (grantedCredits > 0) {
      updateData.$inc = { postingCredits: grantedCredits };
    }
    if (Object.keys(updateData).length > 0) {
      await User.findByIdAndUpdate(req.user._id, updateData);
    }

    // Create order record
    const order = await Order.create({
      user: req.user._id,
      items,
      subtotal,
      tax,
      total,
      paymentMethod,
      paymentId,
      paymentStatus: 'success',
      grantedPremium,
      grantedCredits,
      billingInfo,
    });

    res.status(201).json({
      order,
      paymentId,
      message: 'Payment successful',
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/payments/orders ───────────────────────────
router.get('/orders', authenticate, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
