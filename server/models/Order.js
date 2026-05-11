import mongoose from 'mongoose';

// eCommerce: Order model demonstrating the checkout/payment flow
const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        name: String,
        type: { type: String, enum: ['premium_monthly', 'premium_annual', 'credits_5', 'credits_20'] },
        quantity: { type: Number, default: 1 },
        price: Number,
      },
    ],
    subtotal: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    // e-Payment: simulate payment gateway integration
    paymentMethod: { type: String, enum: ['card', 'upi', 'netbanking'], default: 'card' },
    paymentId: { type: String }, // Mock Razorpay/Stripe transaction ID
    paymentStatus: { type: String, enum: ['pending', 'success', 'failed'], default: 'pending' },
    // What was granted after payment
    grantedPremium: { type: Boolean, default: false },
    grantedCredits: { type: Number, default: 0 },
    billingInfo: {
      name: String,
      email: String,
      address: String,
      city: String,
      country: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
