import express from 'express';
import User from '../models/User.js';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import Complaint from '../models/Complaint.js';
import Ticket from '../models/Ticket.js';
import Order from '../models/Order.js';
import Review from '../models/Review.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require authentication + admin role
router.use(authenticate, authorize('admin'));

// ── GET /api/admin/stats ───────────────────────────────
// Revenue: Return key platform metrics for the admin dashboard
router.get('/stats', async (_req, res) => {
  try {
    const [users, jobs, applications, orders, complaints] = await Promise.all([
      User.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
      Order.countDocuments({ paymentStatus: 'success' }),
      Complaint.countDocuments(),
    ]);

    const revenue = await Order.aggregate([
      { $match: { paymentStatus: 'success' } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);

    res.json({
      users,
      jobs,
      applications,
      orders,
      complaints,
      totalRevenue: revenue[0]?.total || 0,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/admin/users ───────────────────────────────
router.get('/users', async (_req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/admin/complaints ──────────────────────────
// CRM: Admin views all complaints categorised for the dashboard
router.get('/complaints', async (_req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 }).limit(50);
    res.json({ complaints });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PATCH /api/admin/tickets/:id ──────────────────────
// CRM: Admin updates ticket status
router.patch('/tickets/:id', async (req, res) => {
  try {
    const { status, response } = req.body;
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    ticket.status = status || ticket.status;
    if (response) {
      ticket.responses.push({ responder: 'Admin', message: response, isAdmin: true });
    }
    await ticket.save();
    res.json({ ticket });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
