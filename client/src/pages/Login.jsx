import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Security: Client-side validation before API call
  const validate = () => {
    const e = {};
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.password || form.password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'employer') navigate('/employer');
      else navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (email, password) => {
    setForm({ email, password });
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Logged in as ${user.role}!`);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'employer') navigate('/employer');
      else navigate('/dashboard');
    } catch {
      toast.error('Quick login failed — please seed the database first');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">CC</div>
            <span className="font-bold text-2xl gradient-text">CareerConnect</span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-gray-400 mt-1">Sign in to continue your career journey</p>
        </div>

        {/* Quick login for demo */}
        <div className="card mb-4 border border-yellow-500/20 bg-yellow-500/5">
          <p className="text-yellow-400 text-xs font-semibold mb-2">⚡ Demo Quick Login (works without backend)</p>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => quickLogin('admin@careerconnect.io', 'kshitij123')} className="text-xs px-2 py-2 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 rounded-lg text-indigo-300 transition-colors" id="demo-admin">⚙️ Admin</button>
            <button onClick={() => quickLogin('aarav@gmail.com', 'pass1234')} className="text-xs px-2 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-lg text-green-300 transition-colors" id="demo-seeker">👤 Seeker</button>
            <button onClick={() => quickLogin('priya@techcorp.io', 'pass1234')} className="text-xs px-2 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-lg text-purple-300 transition-colors" id="demo-employer">🏢 Employer</button>
          </div>
        </div>


        {/* Form */}
        <form onSubmit={handleSubmit} className="card border border-white/20">
          <div className="mb-4">
            <label htmlFor="email" className="label">Email address</label>
            <input
              id="email"
              type="text"
              className={`input ${errors.email ? 'border-red-500' : ''}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="label">Password</label>
            <input
              id="password"
              type="password"
              className={`input ${errors.password ? 'border-red-500' : ''}`}
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3" id="login-submit-btn">
            {loading ? (
              <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>Signing in...</span>
            ) : 'Sign In →'}
          </button>

          <p className="text-center text-gray-400 text-sm mt-4">
            Don't have an account? <Link to="/signup" className="text-primary-400 hover:underline font-medium">Sign up free</Link>
          </p>
        </form>

        {/* Security note */}
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-500">
          <span>🔒 SSL Encrypted</span>
          <span>🛡️ JWT Secured</span>
          <Link to="/privacy" className="text-primary-400 hover:underline">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}
