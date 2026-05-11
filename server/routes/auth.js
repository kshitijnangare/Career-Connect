import express from 'express';
import jwt from 'jsonwebtoken';
import { body } from 'express-validator';
import User from '../models/User.js';
import { validate } from '../middleware/validation.js';

const router = express.Router();

// ── Helper: sign JWT ───────────────────────────────────
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });

// ── POST /api/auth/register ────────────────────────────
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('role').isIn(['seeker', 'employer']).withMessage('Role must be seeker or employer'),
  ],
  validate,
  async (req, res) => {
    try {
      const { name, email, password, role, company } = req.body;
      const existing = await User.findOne({ email });
      if (existing) return res.status(409).json({ message: 'Email already registered' });

      const user = await User.create({
        name,
        email,
        password,
        role,
        company: role === 'employer' ? company : undefined,
        postingCredits: role === 'employer' ? 3 : 0, // Employers start with 3 free credits
      });

      const token = signToken(user._id);
      res.status(201).json({ token, user });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// ── POST /api/auth/login ───────────────────────────────
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validate,
  async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) return res.status(401).json({ message: 'Invalid credentials' });

      const isMatch = await user.comparePassword(password);
      if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

      const token = signToken(user._id);
      // Security: Log successful logins (in production this would go to a logging service)
      console.log(`[AUTH] Login: ${user.email} (${user.role}) at ${new Date().toISOString()}`);
      res.json({ token, user });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// ── GET /api/auth/me ───────────────────────────────────
import { authenticate } from '../middleware/auth.js';
router.get('/me', authenticate, async (req, res) => {
  res.json({ user: req.user });
});

// ── PATCH /api/auth/toggle-2fa ─────────────────────────
router.patch('/toggle-2fa', authenticate, async (req, res) => {
  const user = await User.findById(req.user._id);
  user.twoFactorEnabled = !user.twoFactorEnabled;
  await user.save();
  res.json({ twoFactorEnabled: user.twoFactorEnabled, message: `2FA ${user.twoFactorEnabled ? 'enabled' : 'disabled'}` });
});

export default router;
