import express from 'express';
import { body, query } from 'express-validator';
import Job from '../models/Job.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';

const router = express.Router();

// ── GET /api/jobs ──────────────────────────────────────
// eCommerce: Jobs are "products" — supports search, filter, sort, pagination
router.get('/', async (req, res) => {
  try {
    const { search, category, type, isRemote, minStipend, maxStipend, sort, page = 1, limit = 10 } = req.query;

    const filter = { isActive: true };
    if (search) filter.$text = { $search: search };
    if (category) filter.category = category;
    if (type) filter.type = type;
    if (isRemote !== undefined) filter.isRemote = isRemote === 'true';
    if (minStipend || maxStipend) {
      filter.stipend = {};
      if (minStipend) filter.stipend.$gte = Number(minStipend);
      if (maxStipend) filter.stipend.$lte = Number(maxStipend);
    }

    const sortOptions = {
      newest: { createdAt: -1 },
      stipend: { stipend: -1 },
      popular: { applicantCount: -1 },
    };

    const jobs = await Job.find(filter)
      .sort(sortOptions[sort] || { createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('postedBy', 'name company avatar');

    const total = await Job.countDocuments(filter);

    res.json({ jobs, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/jobs/:id ──────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name company avatar bio');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/jobs ─────────────────────────────────────
// eCommerce: Posting a job consumes one "credit" from the employer's balance
router.post(
  '/',
  authenticate,
  authorize('employer', 'admin'),
  [
    body('title').trim().notEmpty().withMessage('Title required'),
    body('description').trim().notEmpty().withMessage('Description required'),
    body('category').isIn(['IT', 'Marketing', 'Finance', 'Design', 'HR', 'Sales', 'Operations', 'Other']).withMessage('Invalid category'),
    body('type').isIn(['internship', 'job']).withMessage('Type must be internship or job'),
  ],
  validate,
  async (req, res) => {
    try {
      const employer = req.user;
      if (employer.role === 'employer' && employer.postingCredits < 1) {
        return res.status(402).json({ message: 'Insufficient posting credits. Please purchase more.' });
      }

      const job = await Job.create({ ...req.body, postedBy: employer._id, company: employer.company || req.body.company });

      // Deduct one credit
      if (employer.role === 'employer') {
        await employer.constructor.findByIdAndUpdate(employer._id, { $inc: { postingCredits: -1 } });
      }

      res.status(201).json({ job });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// ── GET /api/jobs/employer/mine ────────────────────────
router.get('/employer/mine', authenticate, authorize('employer', 'admin'), async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id });
    res.json({ jobs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
