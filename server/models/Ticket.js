import mongoose from 'mongoose';

// CRM: Support tickets let users escalate issues; admin can track and respond.
const ticketSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String },
    subject: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['Technical', 'Billing', 'Account', 'Application', 'Other'],
      default: 'Other',
    },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'resolved', 'closed'],
      default: 'open',
    },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    responses: [
      {
        responder: String,
        message: String,
        isAdmin: Boolean,
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Ticket', ticketSchema);
