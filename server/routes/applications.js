import express from 'express';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// ── POST /api/applications ─────────────────────────────
// eCommerce: "Apply Now" is the core conversion action — tracked for analytics
router.post('/', authenticate, authorize('seeker'), async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Security: Rate limiting check (simplified — in production use redis rate limiter)
    const existing = await Application.findOne({ job: jobId, applicant: req.user._id });
    if (existing) return res.status(409).json({ message: 'Already applied to this job' });

    // CRM: Generate a mock candidate matching score based on skills overlap
    const userSkills = req.user.skills || [];
    const jobSkills = job.skills || [];
    const overlap = userSkills.filter((s) => jobSkills.includes(s)).length;
    const matchScore = jobSkills.length > 0 ? Math.round((overlap / jobSkills.length) * 100) : Math.floor(Math.random() * 40) + 60;

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      coverLetter,
      matchScore,
    });

    // Update applicant count
    await Job.findByIdAndUpdate(jobId, { $inc: { applicantCount: 1 } });

    res.status(201).json({ application });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/applications/mine ─────────────────────────
router.get('/mine', authenticate, authorize('seeker'), async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate('job', 'title company location stipend salary type')
      .sort({ createdAt: -1 });
    res.json({ applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/applications/job/:jobId ──────────────────
// CRM: Employer views all applicants with match scores
router.get('/job/:jobId', authenticate, authorize('employer', 'admin'), async (req, res) => {
  try {
    const applications = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'name email skills avatar')
      .sort({ matchScore: -1 });
    res.json({ applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PATCH /api/applications/:id/status ────────────────
router.patch('/:id/status', authenticate, authorize('employer', 'admin'), async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    );
    res.json({ application });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
