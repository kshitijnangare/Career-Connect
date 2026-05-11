import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

const passwordStrength = (pw) => {
  if (!pw) return { level: 0, label: '', color: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = [
    { level: 0, label: '', color: '' },
    { level: 1, label: 'Weak', color: 'bg-red-500' },
    { level: 2, label: 'Fair', color: 'bg-yellow-500' },
    { level: 3, label: 'Good', color: 'bg-blue-500' },
    { level: 4, label: 'Strong', color: 'bg-green-500' },
  ];
  return levels[score] || levels[0];
};

export default function Signup() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: searchParams.get('role') || 'seeker', company: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const pwStrength = passwordStrength(form.password);

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.password || form.password.length < 6) e.password = 'At least 6 characters required';
    if (form.role === 'employer' && !form.company.trim()) e.company = 'Company name required for employers';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await register(form);
      toast.success(`Welcome to CareerConnect, ${user.name.split(' ')[0]}! 🎉`);
      if (user.role === 'employer') navigate('/employer');
      else navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed. Try a different email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">CC</div>
            <span className="font-bold text-2xl gradient-text">CareerConnect</span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Create your account</h1>
          <p className="text-gray-400 mt-1">Join 500K+ students and 10K+ companies</p>
        </div>

        <form onSubmit={handleSubmit} className="card border border-white/20">
          {/* Role toggle */}
          <div className="mb-5">
            <label className="label">I am a...</label>
            <div className="grid grid-cols-2 gap-2">
              {[['seeker', '🎓 Job Seeker / Student'], ['employer', '🏢 Employer / Recruiter']].map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  id={`role-${val}`}
                  onClick={() => setForm({ ...form, role: val })}
                  className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${form.role === val ? 'bg-primary-600 border-primary-500 text-white shadow-lg' : 'bg-white/5 border-white/20 text-gray-400 hover:border-white/40'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="name" className="label">Full Name</label>
            <input id="name" className={`input ${errors.name ? 'border-red-500' : ''}`} placeholder="Aarav Singh" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="signup-email" className="label">Email address</label>
            <input id="signup-email" type="text" className={`input ${errors.email ? 'border-red-500' : ''}`} placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          {form.role === 'employer' && (
            <div className="mb-4">
              <label htmlFor="company" className="label">Company Name</label>
              <input id="company" className={`input ${errors.company ? 'border-red-500' : ''}`} placeholder="TechCorp Solutions" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              {errors.company && <p className="text-red-400 text-xs mt-1">{errors.company}</p>}
            </div>
          )}

          <div className="mb-6">
            <label htmlFor="signup-password" className="label">Password</label>
            <input id="signup-password" type="password" className={`input ${errors.password ? 'border-red-500' : ''}`} placeholder="Create a strong password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            {form.password && (
              <div className="mt-2">
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className={`h-1 flex-1 rounded-full transition-all ${n <= pwStrength.level ? pwStrength.color : 'bg-gray-700'}`} />
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-1">Password strength: <span className="font-medium text-white">{pwStrength.label}</span></p>
              </div>
            )}
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3" id="signup-submit-btn">
            {loading ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>Creating account...</span> : 'Create Account →'}
          </button>

          <p className="text-center text-gray-400 text-sm mt-4">
            Already have an account? <Link to="/login" className="text-primary-400 hover:underline font-medium">Sign in</Link>
          </p>

          <p className="text-center text-gray-500 text-xs mt-3">
            By signing up, you agree to our <Link to="/terms" className="text-primary-400 hover:underline">Terms</Link> and <Link to="/privacy" className="text-primary-400 hover:underline">Privacy Policy</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
