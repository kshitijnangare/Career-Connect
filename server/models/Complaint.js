import mongoose from 'mongoose';

// CRM: Complaint tracking is a core CRM feature — every complaint is categorised,
// analysed, and used to drive product improvement decisions.
const complaintSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String },
    category: {
      type: String,
      enum: ['Payment Issue', 'Application Bug', 'Slow Loading', 'Incorrect Job Info', 'Harassment', 'Other'],
      required: true,
    },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'resolved', 'flagged'],
      default: 'open',
    },
    priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
    adminNotes: { type: String },
    resolvedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('Complaint', complaintSchema);
