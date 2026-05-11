import { Link } from 'react-router-dom';
import { useCart, PRODUCTS } from '../context/CartContext.jsx';

const SEEKER_PLANS = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    description: 'Perfect to get started',
    features: ['Browse 8,000+ free internships', 'Apply to 5 jobs/month', 'Basic profile', 'Email notifications'],
    limitations: ['No premium job access', 'No AI resume feedback', 'No early access', 'Standard application queue'],
    cta: 'Start Free',
    href: '/signup',
    accent: false,
  },
  {
    name: 'Premium Monthly',
    productId: 'premium_monthly',
    price: '₹999',
    period: 'per month',
    description: 'For active job seekers',
    features: ['All Free features', 'Access 2,000+ premium jobs', '🤖 AI Resume Feedback', '⚡ Early application access', 'Unlimited applications', 'Profile highlight badge', 'Priority support'],
    tag: 'Most Popular',
    accent: true,
  },
  {
    name: 'Premium Annual',
    productId: 'premium_annual',
    price: '₹7,999',
    period: 'per year',
    description: 'Best value – save 33%!',
    features: ['Everything in Monthly', '2 months free', 'Career counselling session', 'Interview preparation kit', 'LinkedIn profile review', 'Salary negotiation guide'],
    tag: 'Best Value',
    accent: false,
  },
];

const EMPLOYER_PLANS = [
  { name: '5 Credits', productId: 'credits_5', price: '₹3,649', description: 'For small hiring teams', features: ['Post 5 jobs/internships', 'Candidate match scores', 'Applicant management dashboard', '30-day listing duration'] },
  { name: '20 Credits', productId: 'credits_20', price: '₹13,699', description: 'Save 32% – best for growing teams', features: ['Post 20 jobs/internships', 'Everything in 5 Credits', 'Priority support', 'Featured listing boost', 'Analytics dashboard', 'Bulk applicant export'], tag: 'Best Value' },
];

export default function Pricing() {
  const { addItem } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="section-title text-4xl">Simple, Transparent Pricing</h1>
        <p className="section-sub">Start free. Upgrade when you're ready. No hidden fees.</p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm">
          ✅ All plans include 18% GST. Cancel anytime.
        </div>
      </div>

      {/* Seeker plans */}
      <h2 className="text-2xl font-bold text-white mb-6 text-center">For Job Seekers</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {SEEKER_PLANS.map((plan) => (
          <div key={plan.name} className={`card relative flex flex-col ${plan.accent ? 'border-primary-500/60 bg-primary-900/20 shadow-xl shadow-primary-900/30' : 'border-white/10'}`}>
            {plan.tag && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="badge bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-1 text-xs font-bold shadow-lg">{plan.tag}</span>
              </div>
            )}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-3">{plan.description}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                <span className="text-gray-400">/{plan.period}</span>
              </div>
            </div>

            <ul className="space-y-2 mb-6 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-accent-400 mt-0.5">✓</span>{f}
                </li>
              ))}
              {(plan.limitations || []).map((l) => (
                <li key={l} className="flex items-start gap-2 text-sm text-gray-500">
                  <span className="mt-0.5">✗</span>{l}
                </li>
              ))}
            </ul>

            {plan.productId ? (
              <button
                id={`buy-${plan.productId}`}
                onClick={() => addItem(PRODUCTS[plan.productId])}
                className={plan.accent ? 'btn-primary w-full justify-center' : 'btn-secondary w-full justify-center'}
              >
                Add to Cart →
              </button>
            ) : (
              <Link to={plan.href} className="btn-secondary w-full justify-center text-center" id="free-plan-btn">
                {plan.cta}
              </Link>
            )}
          </div>
        ))}
      </div>

      {/* Employer plans */}
      <h2 className="text-2xl font-bold text-white mb-6 text-center">For Employers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
        {EMPLOYER_PLANS.map((plan) => (
          <div key={plan.name} className={`card relative flex flex-col ${plan.tag ? 'border-accent-500/50 bg-accent-900/10' : 'border-white/10'}`}>
            {plan.tag && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="badge bg-gradient-to-r from-accent-500 to-primary-500 text-white px-4 py-1 text-xs font-bold shadow-lg">{plan.tag}</span>
              </div>
            )}
            <div className="mb-4">
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="text-gray-400 text-sm">{plan.description}</p>
              <p className="text-3xl font-extrabold text-white mt-2">{plan.price}</p>
            </div>
            <ul className="space-y-2 mb-5 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-accent-400">✓</span>{f}
                </li>
              ))}
            </ul>
            <button
              id={`buy-${plan.productId}`}
              onClick={() => addItem(PRODUCTS[plan.productId])}
              className="btn-accent w-full justify-center"
            >
              Add to Cart →
            </button>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h2>
        {[
          ['Can I cancel my Premium subscription?', 'Yes! Cancel anytime from your dashboard. No questions asked.'],
          ['Do job posting credits expire?', 'Credits are valid for 12 months from purchase date.'],
          ['Is there a free trial for Premium?', 'Your first 7 days of Premium are on us when you first sign up!'],
          ['What payment methods do you accept?', 'We accept Credit/Debit cards, UPI, and Net Banking. All payments via Razorpay.'],
        ].map(([q, a]) => (
          <div key={q} className="card mb-3">
            <p className="font-semibold text-white mb-1">{q}</p>
            <p className="text-gray-400 text-sm">{a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
