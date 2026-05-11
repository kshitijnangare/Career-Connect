import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

// ── Demo users for presentation mode (no backend needed) ──────
const DEMO_USERS = {
  'admin@careerconnect.io': {
    _id: 'demo_admin', name: 'Admin User', email: 'admin@careerconnect.io',
    role: 'admin', isPremium: true, postingCredits: 999,
    company: 'CareerConnect HQ', passwords: ['kshitij123', 'admin123', 'password123', 'pass1234'],
  },
  'aarav@gmail.com': {
    _id: 'demo_seeker', name: 'Aarav Singh', email: 'aarav@gmail.com',
    role: 'seeker', isPremium: true, postingCredits: 0,
    passwords: ['pass1234', 'password123', 'kshitij123'],
  },
  'priya@techcorp.io': {
    _id: 'demo_employer', name: 'Priya Sharma', email: 'priya@techcorp.io',
    role: 'employer', isPremium: false, postingCredits: 14,
    company: 'TechCorp Solutions', passwords: ['pass1234', 'password123', 'kshitij123'],
  },
};

const DEMO_TOKEN = 'DEMO_MODE_TOKEN_NO_BACKEND_NEEDED';
const DEMO_USER_KEY = 'cc_demo_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Restore demo session from localStorage
    try { return JSON.parse(localStorage.getItem(DEMO_USER_KEY)) || null; }
    catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem('cc_token'));
  const [loading, setLoading] = useState(true);

  // On mount: try real API, fall back to localStorage demo user
  useEffect(() => {
    if (token && token !== DEMO_TOKEN) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      axios
        .get('/api/auth/me')
        .then((res) => { setUser(res.data.user); setLoading(false); })
        .catch(() => {
          // Real API failed — check if we have a demo user saved
          const saved = localStorage.getItem(DEMO_USER_KEY);
          if (saved) { try { setUser(JSON.parse(saved)); } catch {} }
          else { localStorage.removeItem('cc_token'); setToken(null); }
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);  // only on mount

  const login = async (email, password) => {
    // 1. Check demo users first (works without backend)
    const demoUser = DEMO_USERS[email.toLowerCase()];
    if (demoUser && demoUser.passwords.includes(password)) {
      const u = { ...demoUser };
      delete u.passwords;
      localStorage.setItem('cc_token', DEMO_TOKEN);
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(u));
      setToken(DEMO_TOKEN);
      setUser(u);
      return u;
    }

    // 2. Try real backend
    const res = await axios.post('/api/auth/login', { email, password });
    const { token: t, user: u } = res.data;
    localStorage.setItem('cc_token', t);
    localStorage.setItem(DEMO_USER_KEY, JSON.stringify(u));
    axios.defaults.headers.common['Authorization'] = `Bearer ${t}`;
    setToken(t);
    setUser(u);
    return u;
  };

  const register = async (data) => {
    // Demo register: create fake user locally
    const demoUser = DEMO_USERS[data.email?.toLowerCase()];
    if (demoUser) {
      const u = { ...demoUser };
      delete u.passwords;
      localStorage.setItem('cc_token', DEMO_TOKEN);
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(u));
      setToken(DEMO_TOKEN);
      setUser(u);
      return u;
    }

    // Try real backend
    try {
      const res = await axios.post('/api/auth/register', data);
      const { token: t, user: u } = res.data;
      localStorage.setItem('cc_token', t);
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(u));
      axios.defaults.headers.common['Authorization'] = `Bearer ${t}`;
      setToken(t);
      setUser(u);
      return u;
    } catch {
      // Demo register — create mock user
      const newUser = { _id: `demo_${Date.now()}`, name: data.name, email: data.email, role: data.role || 'seeker', isPremium: false, postingCredits: data.role === 'employer' ? 3 : 0, company: data.company };
      localStorage.setItem('cc_token', DEMO_TOKEN);
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(newUser));
      setToken(DEMO_TOKEN);
      setUser(newUser);
      return newUser;
    }
  };

  const logout = () => {
    localStorage.removeItem('cc_token');
    localStorage.removeItem(DEMO_USER_KEY);
    delete axios.defaults.headers.common['Authorization'];
    setToken(null);
    setUser(null);
    toast.success('Logged out successfully');
  };

  const updateUser = (updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUser, isAdmin: user?.role === 'admin', isEmployer: user?.role === 'employer', isSeeker: user?.role === 'seeker' }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
