import { useState } from 'react';

// e-Payment: This modal simulates the Razorpay/Stripe payment gateway UI.
// In production, the payment form would be hosted by the payment provider for PCI-DSS compliance.
export default function PaymentModal({ isOpen, onClose, onSuccess, total, method }) {
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState('form'); // 'form' | 'processing' | 'success'
  const [cardDetails, setCardDetails] = useState({ number: '4242 4242 4242 4242', expiry: '12/26', cvv: '123', name: '' });

  if (!isOpen) return null;

  const handlePay = async () => {
    setStep('processing');
    setProcessing(true);
    // Simulate payment gateway API call delay
    await new Promise((r) => setTimeout(r, 2500));
    setProcessing(false);
    setStep('success');
    setTimeout(() => {
      onSuccess();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" id="payment-modal">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={step !== 'processing' ? onClose : undefined} />
      <div className="relative z-10 w-full max-w-md card border border-white/20 shadow-2xl animate-slide-up">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-sm font-bold text-white">CC</div>
            <div>
              <p className="text-xs text-gray-400">Secure Payment by</p>
              <p className="font-bold text-white text-sm">CareerConnect × Razorpay</p>
            </div>
          </div>
          {step !== 'processing' && (
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">✕</button>
          )}
        </div>

        {/* Security badge */}
        <div className="flex items-center gap-2 mb-4 p-2 bg-green-500/10 border border-green-500/20 rounded-lg">
          <span className="text-green-400">🔒</span>
          <p className="text-xs text-green-400">256-bit SSL encrypted · PCI-DSS compliant · Card data tokenised</p>
        </div>

        {step === 'form' && (
          <>
            <div className="mb-4 p-3 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Amount to pay</p>
              <p className="text-2xl font-bold text-white">₹{total.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Inclusive of 18% GST</p>
            </div>

            {method === 'card' && (
              <div className="space-y-3 mb-5">
                <div>
                  <label className="label">Card Number</label>
                  <input id="card-number" className="input" value={cardDetails.number} onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })} placeholder="1234 5678 9012 3456" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Expiry</label>
                    <input id="card-expiry" className="input" value={cardDetails.expiry} onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })} placeholder="MM/YY" />
                  </div>
                  <div>
                    <label className="label">CVV</label>
                    <input id="card-cvv" className="input" value={cardDetails.cvv} onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })} placeholder="123" type="password" />
                  </div>
                </div>
                <div>
                  <label className="label">Name on Card</label>
                  <input id="card-name" className="input" value={cardDetails.name} onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })} placeholder="Your full name" />
                </div>
              </div>
            )}

            {method === 'upi' && (
              <div className="mb-5">
                <label className="label">UPI ID</label>
                <input className="input" defaultValue="yourname@paytm" placeholder="username@bank" id="upi-id" />
                <p className="text-xs text-gray-500 mt-1">e.g. 9876543210@ybl or name@okicici</p>
              </div>
            )}

            {method === 'netbanking' && (
              <div className="mb-5">
                <label className="label">Select Bank</label>
                <select className="input" id="bank-select">
                  {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra'].map((b) => (
                    <option key={b} value={b} className="bg-gray-900">{b}</option>
                  ))}
                </select>
              </div>
            )}

            <button onClick={handlePay} className="btn-primary w-full justify-center text-base py-3" id="pay-now-btn">
              🔒 Pay ₹{total.toLocaleString()} Securely
            </button>
            <p className="text-center text-xs text-gray-500 mt-3">Powered by Razorpay. By paying you agree to our <a href="/terms" className="text-primary-400 hover:underline">Terms</a>.</p>
          </>
        )}

        {step === 'processing' && (
          <div className="flex flex-col items-center py-8 gap-4">
            <div className="w-12 h-12 border-3 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white font-semibold">Processing Payment...</p>
            <p className="text-gray-400 text-sm text-center">Do not close or refresh. Connecting to payment gateway...</p>
            <div className="flex gap-2 mt-2">
              {['Verifying', 'Authorising', 'Confirming'].map((s, i) => (
                <span key={s} className="text-xs px-2 py-1 rounded-full bg-primary-500/20 text-primary-400 animate-pulse" style={{ animationDelay: `${i * 0.3}s` }}>{s}...</span>
              ))}
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="flex flex-col items-center py-8 gap-4 animate-fade-in">
            <div className="w-16 h-16 bg-green-500/20 border-2 border-green-500 rounded-full flex items-center justify-center text-3xl">✅</div>
            <p className="text-xl font-bold text-white">Payment Successful!</p>
            <p className="text-gray-400 text-sm text-center">Your account will be updated in a moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
