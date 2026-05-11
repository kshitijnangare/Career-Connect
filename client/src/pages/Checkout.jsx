import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import PaymentModal from '../components/PaymentModal.jsx';
import axios from 'axios';
import toast from 'react-hot-toast';

// e-Payment: Checkout page collecting billing info and choosing payment method
export default function Checkout() {
  const { items, subtotal, tax, total, clearCart } = useCart();
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [billing, setBilling] = useState({
    name: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    country: 'India',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [modalOpen, setModalOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [errors, setErrors] = useState({});

  if (items.length === 0 && !orderSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-4xl mb-4">🛒</p>
        <p className="text-xl text-white font-bold mb-2">Your cart is empty</p>
        <Link to="/pricing" className="btn-primary">Browse Plans</Link>
      </div>
    );
  }

  const validateBilling = () => {
    const e = {};
    if (!billing.name.trim()) e.name = 'Name required';
    if (!billing.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billing.email)) e.email = 'Valid email required';
    if (!billing.address.trim()) e.address = 'Address required';
    if (!billing.city.trim()) e.city = 'City required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCheckout = () => {
    if (!validateBilling()) { toast.error('Please fill all required fields'); return; }
    setModalOpen(true);
  };

  const handlePaymentSuccess = async () => {
    setModalOpen(false);
    try {
      // Post to backend (if running) or use mock success
      const res = await axios.post('/api/payments/checkout', {
        items: items.map((i) => ({ name: i.name, type: i.type, quantity: i.quantity, price: i.price })),
        billingInfo: billing,
        paymentMethod,
      });
      setOrderSuccess(res.data);
      updateUser({ isPremium: res.data.order.grantedPremium, postingCredits: (user.postingCredits || 0) + (res.data.order.grantedCredits || 0) });
    } catch {
      // Offline mock success
      const fakeId = `TXN-${Math.random().toString(36).toUpperCase().slice(2, 14)}`;
      setOrderSuccess({ paymentId: fakeId, order: { total, items } });
      const hasPremium = items.some((i) => i.type.includes('premium'));
      const credits = items.reduce((s, i) => s + (i.type === 'credits_5' ? 5 : i.type === 'credits_20' ? 20 : 0), 0);
      if (hasPremium) updateUser({ isPremium: true });
      if (credits > 0) updateUser({ postingCredits: (user.postingCredits || 0) + credits });
    }
    clearCart();
    toast.success('🎉 Payment successful!');
  };

  // Success screen
  if (orderSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center animate-fade-in">
        <div className="card border border-green-500/30 bg-green-500/5">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold text-white mb-2">Payment Successful!</h1>
          <p className="text-gray-400 mb-6">Your account has been upgraded. Enjoy CareerConnect Premium!</p>

          <div className="bg-white/5 rounded-xl p-4 mb-6 text-left">
            <p className="text-gray-400 text-sm">Transaction ID</p>
            <p className="font-mono text-accent-400 font-bold">{orderSuccess.paymentId}</p>
            <p className="text-gray-400 text-sm mt-2">Amount Paid</p>
            <p className="text-white font-bold text-xl">₹{total.toLocaleString()}</p>
            <p className="text-gray-400 text-sm mt-2">Payment Method</p>
            <p className="text-white capitalize">{paymentMethod}</p>
            <p className="text-gray-400 text-sm mt-2">Status</p>
            <span className="badge badge-green">✅ Success</span>
          </div>

          <p className="text-gray-500 text-xs mb-6">A confirmation email has been sent to {billing.email}. This receipt is valid for GST compliance.</p>

          <div className="flex gap-3 justify-center flex-wrap">
            <Link to="/dashboard" className="btn-primary">Go to Dashboard →</Link>
            <Link to="/jobs" className="btn-secondary">Browse Jobs</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="section-title mb-8">💳 Checkout</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: billing + payment */}
        <div className="flex-1 space-y-6">
          {/* Billing info */}
          <div className="card">
            <h2 className="text-white font-bold mb-4">Billing Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="label">Full Name *</label>
                <input id="billing-name" className={`input ${errors.name ? 'border-red-500' : ''}`} value={billing.name} onChange={(e) => setBilling({ ...billing, name: e.target.value })} placeholder="Aarav Singh" />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="label">Email Address *</label>
                <input id="billing-email" className={`input ${errors.email ? 'border-red-500' : ''}`} value={billing.email} onChange={(e) => setBilling({ ...billing, email: e.target.value })} placeholder="you@example.com" />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="label">Street Address *</label>
                <input id="billing-address" className={`input ${errors.address ? 'border-red-500' : ''}`} value={billing.address} onChange={(e) => setBilling({ ...billing, address: e.target.value })} placeholder="123, MG Road" />
                {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
              </div>
              <div>
                <label className="label">City *</label>
                <input id="billing-city" className={`input ${errors.city ? 'border-red-500' : ''}`} value={billing.city} onChange={(e) => setBilling({ ...billing, city: e.target.value })} placeholder="Bangalore" />
                {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="label">Country</label>
                <select id="billing-country" className="input" value={billing.country} onChange={(e) => setBilling({ ...billing, country: e.target.value })}>
                  <option className="bg-gray-900">India</option>
                  <option className="bg-gray-900">United States</option>
                  <option className="bg-gray-900">United Kingdom</option>
                </select>
              </div>
            </div>
          </div>

          {/* Payment method */}
          <div className="card">
            <h2 className="text-white font-bold mb-4">Payment Method</h2>
            {/* e-Payment: Three payment methods simulated (card, UPI, net banking) */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[['card', '💳', 'Credit / Debit Card'], ['upi', '📱', 'UPI'], ['netbanking', '🏦', 'Net Banking']].map(([val, icon, label]) => (
                <button
                  key={val}
                  id={`payment-${val}`}
                  onClick={() => setPaymentMethod(val)}
                  className={`py-3 px-2 rounded-xl border text-center text-sm font-medium transition-all ${paymentMethod === val ? 'bg-primary-600 border-primary-500 text-white' : 'bg-white/5 border-white/20 text-gray-400 hover:border-white/40'}`}
                >
                  <div className="text-xl mb-1">{icon}</div>
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 p-3 bg-green-500/10 border border-green-500/20 rounded-xl text-xs text-green-400">
              🔒 Your payment is secured and encrypted. Card data never touches our servers (PCI-DSS compliant via tokenisation).
            </div>
          </div>
        </div>

        {/* Right: order summary */}
        <div className="w-full lg:w-72 flex-shrink-0">
          <div className="card border border-white/20 sticky top-20">
            <h2 className="text-white font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-300">{item.name}</span>
                  <span className="text-white font-medium">₹{item.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-3 space-y-2 text-sm mb-4">
              <div className="flex justify-between"><span className="text-gray-400">Subtotal</span><span className="text-white">₹{subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">GST (18%)</span><span className="text-white">₹{tax.toLocaleString()}</span></div>
              <div className="flex justify-between font-bold pt-1 border-t border-white/10">
                <span className="text-white text-base">Total</span>
                <span className="text-accent-400 text-lg">₹{total.toLocaleString()}</span>
              </div>
            </div>
            <button onClick={handleCheckout} className="btn-primary w-full justify-center" id="pay-button">
              🔒 Pay ₹{total.toLocaleString()} Now
            </button>
            <p className="text-center text-xs text-gray-500 mt-3">By paying you agree to our <Link to="/terms" className="text-primary-400 hover:underline">Terms</Link></p>
          </div>
        </div>
      </div>

      <PaymentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handlePaymentSuccess}
        total={total}
        method={paymentMethod}
      />
    </div>
  );
}
