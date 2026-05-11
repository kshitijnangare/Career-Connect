import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

// eCommerce: Job card acts like a "product card" in a traditional ecommerce store.
// The job listing IS the product; premium jobs require a paid plan to apply.
export default function JobCard({ job }) {
  const { addItem } = useCart();

  const formatComp = () => {
    if (job.type === 'internship') return `₹${job.stipend?.toLocaleString()}/month`;
    return `₹${(job.salary / 100000).toFixed(1)}L/year`;
  };

  return (
    <Link to={`/jobs/${job._id}`} className="card-hover glow-card block group animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600/30 to-accent-600/30 border border-white/20 flex items-center justify-center text-xl flex-shrink-0">
            {job.companyLogo || '🏢'}
          </div>
          <div>
            <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors line-clamp-1">{job.title}</h3>
            <p className="text-gray-400 text-sm">{job.company}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          {job.isFeatured && (
            <span className="badge bg-yellow-500/20 text-yellow-400 border border-yellow-500/20 text-[10px]">⭐ Featured</span>
          )}
          {job.isPremiumOnly && (
            <span className="badge bg-primary-500/20 text-primary-400 border border-primary-500/20 text-[10px]">🔐 Premium</span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="badge badge-blue capitalize">{job.type}</span>
        <span className="badge badge-purple">{job.category}</span>
        {job.isRemote ? (
          <span className="badge badge-green">🌐 Remote</span>
        ) : (
          <span className="badge bg-gray-500/20 text-gray-400">📍 {job.location}</span>
        )}
        {job.isPartTime && <span className="badge badge-yellow">Part-time</span>}
        {job.duration && <span className="badge bg-orange-500/20 text-orange-400">⏱ {job.duration}</span>}
      </div>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg font-bold text-accent-400">{formatComp()}</p>
          <p className="text-xs text-gray-500">{job.applicantCount} applicants · {job.openings} opening{job.openings > 1 ? 's' : ''}</p>
        </div>
        <div className="flex items-center gap-1 text-yellow-400">
          <span className="text-sm">★</span>
          <span className="text-sm font-medium text-white">{job.avgRating}</span>
        </div>
      </div>

      {/* Skills preview */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {(job.skills || []).slice(0, 3).map((s) => (
          <span key={s} className="text-xs px-2 py-0.5 bg-white/5 border border-white/10 rounded-md text-gray-300">{s}</span>
        ))}
        {(job.skills || []).length > 3 && (
          <span className="text-xs px-2 py-0.5 bg-white/5 border border-white/10 rounded-md text-gray-500">+{job.skills.length - 3}</span>
        )}
      </div>
    </Link>
  );
}
