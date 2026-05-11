import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { MOCK_JOBS } from '../data/mockData.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import toast from 'react-hot-toast';

const MOCK_REVIEWS = [
  { name: 'Vivek J.', rating: 5, comment: 'Amazing work culture! Got a PPO. Highly recommend.', date: '2024-06-08' },
  { name: 'Sakshi V.', rating: 3, comment: 'Good learning but workload was heavy at times.', date: '2024-06-05' },
  { name: 'Aarav S.', rating: 5, comment: 'The projects here accelerated my career by 2 years!', date: '2024-05-28' },
];

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addItem, PRODUCTS } = useCart();
  const navigate = useNavigate();
  const job = MOCK_JOBS.find((j) => j._id === id);

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);

  if (!job) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-4xl mb-4">😕</p>
        <h2 className="text-2xl font-bold text-white mb-2">Job Not Found</h2>
        <Link to="/jobs" className="btn-primary">Browse All Jobs</Link>
      </div>
    );
  }

  const related = MOCK_JOBS.filter((j) => j._id !== id && j.category === job.category).slice(0, 3);

  const formatComp = () => {
    if (job.type === 'internship') return `₹${job.stipend?.toLocaleString()}/month`;
    return `₹${(job.salary / 100000).toFixed(1)} LPA`;
  };

  const handleApply = () => {
    if (!user) { toast.error('Please login to apply'); navigate('/login'); return; }
    if (user.role !== 'seeker') { toast.error('Only job seekers can apply'); return; }
    if (job.isPremiumOnly && !user.isPremium) {
      toast.error('This is a Premium job. Upgrade your plan to apply.');
      navigate('/pricing');
      return;
    }
    setShowApplyModal(true);
  };

  const submitApplication = () => {
    setApplied(true);
    setShowApplyModal(false);
    toast.success('Application submitted successfully! 🎉');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* ── Main Content ──────────────────────────────── */}
        <div className="flex-1">
          {/* Header */}
          <div className="card mb-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600/30 to-accent-600/30 border border-white/20 flex items-center justify-center text-3xl flex-shrink-0">
                  {job.companyLogo || '🏢'}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">{job.title}</h1>
                  <p className="text-gray-400">{job.company}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {Array(5).fill(0).map((_, i) => (
                      <span key={i} className={i < Math.round(job.avgRating) ? 'text-yellow-400' : 'text-gray-600'}>★</span>
                    ))}
                    <span className="text-gray-400 text-sm ml-1">({MOCK_REVIEWS.length} reviews)</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                {job.isFeatured && <span className="badge bg-yellow-500/20 text-yellow-400">⭐ Featured</span>}
                {job.isPremiumOnly && <span className="badge bg-primary-500/20 text-primary-400">🔐 Premium</span>}
              </div>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-white/5 rounded-xl mb-4">
              <div><p className="text-gray-400 text-xs">Compensation</p><p className="text-accent-400 font-bold">{formatComp()}</p></div>
              <div><p className="text-gray-400 text-xs">Location</p><p className="text-white font-medium">{job.isRemote ? '🌐 Remote' : `📍 ${job.location}`}</p></div>
              <div><p className="text-gray-400 text-xs">Type</p><p className="text-white font-medium capitalize">{job.type}{job.isPartTime ? ' (Part-time)' : ''}</p></div>
              <div><p className="text-gray-400 text-xs">{job.type === 'internship' ? 'Duration' : 'Experience'}</p><p className="text-white font-medium">{job.duration || 'Full-time'}</p></div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 flex-wrap">
              {applied ? (
                <button className="btn-accent cursor-default" disabled>✅ Applied Successfully</button>
              ) : (
                <button onClick={handleApply} className="btn-primary" id="apply-btn">Apply Now</button>
              )}
              <button
                onClick={() => { setSaved(!saved); toast.success(saved ? 'Job removed from saved' : 'Job saved!'); }}
                className={`btn-secondary ${saved ? 'border-accent-500 text-accent-400' : ''}`}
                id="save-job-btn"
              >
                {saved ? '❤️ Saved' : '🤍 Save Job'}
              </button>
              <button
                onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }}
                className="btn-secondary"
              >
                📤 Share
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="card mb-6">
            <h2 className="text-xl font-bold text-white mb-4">About This Opportunity</h2>
            <p className="text-gray-300 leading-relaxed">{job.description}</p>
          </div>

          {/* Requirements & Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="card">
              <h2 className="text-lg font-bold text-white mb-3">Requirements</h2>
              <ul className="space-y-2">
                {(job.requirements || []).map((r) => (
                  <li key={r} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-primary-400 mt-0.5">✓</span>{r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h2 className="text-lg font-bold text-white mb-3">Skills Required</h2>
              <div className="flex flex-wrap gap-2">
                {(job.skills || []).map((s) => (
                  <span key={s} className="px-3 py-1 bg-primary-500/20 border border-primary-500/30 rounded-lg text-primary-300 text-sm">{s}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Perks */}
          <div className="card mb-6">
            <h2 className="text-lg font-bold text-white mb-3">Perks & Benefits</h2>
            <div className="flex flex-wrap gap-3">
              {(job.perks || []).map((p) => (
                <div key={p} className="flex items-center gap-2 px-3 py-2 bg-accent-500/10 border border-accent-500/20 rounded-lg">
                  <span className="text-accent-400">✨</span>
                  <span className="text-gray-300 text-sm">{p}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="card mb-6">
            <h2 className="text-lg font-bold text-white mb-4">Applicant Reviews</h2>
            <div className="space-y-4">
              {MOCK_REVIEWS.map((r, i) => (
                <div key={i} className="border-b border-white/10 last:border-0 pb-4 last:pb-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-white text-sm">{r.name}</span>
                    <span className="text-yellow-400 text-xs">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                    <span className="text-gray-500 text-xs ml-auto">{r.date}</span>
                  </div>
                  <p className="text-gray-300 text-sm">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Sidebar ────────────────────────────────────── */}
        <div className="w-full lg:w-80 flex-shrink-0 space-y-4">
          {/* Company info */}
          <div className="card">
            <h3 className="text-white font-semibold mb-3">About {job.company}</h3>
            <p className="text-gray-400 text-sm">A leading company in {job.category}. Known for excellent work culture and career growth opportunities.</p>
            <div className="mt-3 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-gray-400">Openings</span><span className="text-white">{job.openings}</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-400">Applicants</span><span className="text-white">{job.applicantCount}</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-400">Deadline</span><span className="text-white">{job.applicationDeadline}</span></div>
            </div>
          </div>

          {/* Premium prompt */}
          {job.isPremiumOnly && (
            <div className="card border border-primary-500/40 bg-primary-900/20">
              <p className="text-primary-300 font-semibold mb-2">🔐 Premium Job</p>
              <p className="text-gray-400 text-sm mb-3">Upgrade to Premium to apply to this exclusive opportunity and get AI resume feedback.</p>
              <Link to="/pricing" className="btn-primary w-full justify-center text-sm">Upgrade to Premium</Link>
            </div>
          )}

          {/* Related jobs */}
          <div className="card">
            <h3 className="text-white font-semibold mb-3">Similar Opportunities</h3>
            <div className="space-y-3">
              {related.map((j) => (
                <Link key={j._id} to={`/jobs/${j._id}`} className="block p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                  <p className="text-white text-sm font-medium line-clamp-1">{j.title}</p>
                  <p className="text-gray-400 text-xs">{j.company}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Apply Modal ────────────────────────────────── */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="apply-modal">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowApplyModal(false)} />
          <div className="relative z-10 w-full max-w-lg card border border-white/20 shadow-2xl animate-slide-up">
            <h2 className="text-xl font-bold text-white mb-1">Apply for {job.title}</h2>
            <p className="text-gray-400 text-sm mb-4">{job.company}</p>

            <div className="mb-4">
              <label className="label">Resume</label>
              <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center cursor-pointer hover:border-primary-500/50 transition-colors">
                <p className="text-2xl mb-1">📄</p>
                <p className="text-gray-300 text-sm">Click to upload resume (PDF)</p>
                <p className="text-gray-500 text-xs mt-1">Mock upload – no file stored</p>
              </div>
            </div>

            <div className="mb-5">
              <label className="label">Cover Letter (optional)</label>
              <textarea
                id="cover-letter"
                className="input min-h-[100px] resize-none"
                placeholder="Tell them why you're the perfect fit for this role..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />
            </div>

            <div className="flex gap-3">
              <button onClick={submitApplication} className="btn-primary flex-1 justify-center" id="submit-application-btn">
                Submit Application
              </button>
              <button onClick={() => setShowApplyModal(false)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
