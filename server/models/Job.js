import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true },
    companyLogo: { type: String, default: '' },
    type: { type: String, enum: ['internship', 'job'], required: true },
    category: {
      type: String,
      enum: ['IT', 'Marketing', 'Finance', 'Design', 'HR', 'Sales', 'Operations', 'Other'],
      required: true,
    },
    stipend: { type: Number, default: 0 }, // monthly for internships
    salary: { type: Number, default: 0 },  // annual for jobs
    location: { type: String },
    isRemote: { type: Boolean, default: false },
    isPartTime: { type: Boolean, default: false },
    duration: { type: String }, // e.g. "3 months"
    description: { type: String, required: true },
    requirements: [String],
    skills: [String],
    perks: [String],
    openings: { type: Number, default: 1 },
    applicationDeadline: { type: Date },
    isFeatured: { type: Boolean, default: false },
    isPremiumOnly: { type: Boolean, default: false },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    applicantCount: { type: Number, default: 0 },
    avgRating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Text index for search
jobSchema.index({ title: 'text', company: 'text', description: 'text' });

export default mongoose.model('Job', jobSchema);
