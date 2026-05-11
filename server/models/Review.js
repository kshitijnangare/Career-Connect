import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    // CRM: Reviews drive the employer rating system
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    company: { type: String, required: true },
    reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reviewerName: { type: String },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String },
    category: { type: String, enum: ['Interview Experience', 'Work Culture', 'Stipend', 'Growth', 'Overall'] },
    isVerified: { type: Boolean, default: false }, // verified if they applied to the company
    employerResponse: { type: String }, // CRM: employer can respond to reviews
    sentiment: { type: String, enum: ['positive', 'neutral', 'negative'], default: 'neutral' },
  },
  { timestamps: true }
);

export default mongoose.model('Review', reviewSchema);
