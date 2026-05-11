import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MOCK_JOBS } from '../data/mockData.js';
import JobCard from '../components/JobCard.jsx';

const STATS = [
  { value: '500K+', label: 'Active Students', icon: '🎓' },
  { value: '10K+', label: 'Partner Companies', icon: '🏢' },
  { value: '85K+', label: 'Internships Posted', icon: '📋' },
  { value: '₹15K', label: 'Avg. Monthly Stipend', icon: '💰' },
];

const CATEGORIES = [
  { name: 'IT & Software', icon: '💻', count: 2841 },
  { name: 'Marketing', icon: '📊', count: 1247 },
  { name: 'Finance', icon: '💹', count: 893 },
  { name: 'Design', icon: '🎨', count: 674 },
  { name: 'HR & Operations', icon: '👥', count: 512 },
  { name: 'Sales', icon: '🤝', count: 438 },
];

export default function Home() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${search}&location=${location}`);
  };

  const featuredJobs = MOCK_JOBS.filter((j) => j.isFeatured).slice(0, 6);

  return (
    <div>
      {/* ── Hero ────────────────────────────────────────── */}
      <section className="hero-gradient min-h-[90vh] flex items-center justify-center relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-600/30 rounded-full blur-3xl animate-pulse pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-600/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-800/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-500/20 border border-primary-500/30 rounded-full text-primary-300 text-sm mb-6 animate-fade-in">
            <span className="w-1.5 h-1.5 bg-accent-400 rounded-full animate-pulse"></span>
            10,000+ new opportunities added this month
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 animate-slide-up">
            Find Your{' '}
            <span className="gradient-text">Dream Career</span>
            <br />or Hire the{' '}
            <span className="gradient-text">Best Talent</span>
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in">
            India's #1 platform for internships, jobs, and career growth.
            Connect with 10,000+ companies. Powered by AI matching.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="glass rounded-2xl p-2 flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto shadow-2xl mb-8 animate-slide-up">
            <input
              id="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search roles, skills, or companies..."
              className="flex-1 bg-transparent px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <input
              id="location-input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="📍 Location (or Remote)"
              className="flex-1 sm:flex-none sm:w-44 bg-transparent px-4 py-3 text-white placeholder-gray-400 focus:outline-none border-t sm:border-t-0 sm:border-l border-white/10"
            />
            <button type="submit" className="btn-primary px-8 m-1" id="search-btn">Search</button>
          </form>

          {/* Popular searches */}
          <div className="flex flex-wrap justify-center gap-2 mb-12 animate-fade-in">
            {['React Developer', 'Data Science', 'Marketing Intern', 'Work From Home', 'Finance Analyst'].map((tag) => (
              <button
                key={tag}
                onClick={() => navigate(`/jobs?search=${tag}`)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 text-sm transition-all"
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/jobs" className="btn-primary text-lg px-8 py-4" id="browse-jobs-btn">Browse Internships</Link>
            <Link to="/signup?role=employer" className="btn-secondary text-lg px-8 py-4" id="post-job-btn">Post a Job</Link>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────── */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="text-3xl font-extrabold gradient-text">{s.value}</p>
              <p className="text-gray-400 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Business Model Card ─────────────────────────── */}
      {/* eCommerce / Entrepreneurship: Visible business model for viva reference */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <div className="card border border-primary-500/30 bg-gradient-to-br from-primary-900/30 to-accent-900/20 glow-card">
          <div className="flex items-start gap-4">
            <div className="text-3xl">💡</div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">How CareerConnect Makes Money</h2>
              <p className="text-gray-400 text-sm mb-4">A freemium multi-sided marketplace using 4 revenue streams:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: '🔄', title: 'Subscriptions', desc: 'Job seekers pay ₹999/mo for premium jobs + AI feedback', amount: '$12,450 MRR' },
                  { icon: '💸', title: 'Transaction Fees', desc: '5% success fee when a candidate is hired through the platform', amount: '$8,200 MRR' },
                  { icon: '📢', title: 'Advertising', desc: 'Companies pay $299–$599 for featured job listings', amount: '$5,300 MRR' },
                  { icon: '🤝', title: 'Affiliate', desc: 'Commission from Coursera/Udemy course referrals', amount: '$2,100 MRR' },
                ].map((m) => (
                  <div key={m.title} className="p-3 bg-white/5 rounded-xl border border-white/10 hover:border-primary-500/30 transition-colors">
                    <div className="text-xl mb-1">{m.icon}</div>
                    <p className="font-semibold text-white text-sm">{m.title}</p>
                    <p className="text-gray-400 text-xs mt-1">{m.desc}</p>
                    <p className="text-accent-400 font-bold text-sm mt-2">{m.amount}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2">
                <Link to="/admin" className="btn-primary text-sm px-4 py-2">View Full Revenue Dashboard →</Link>
                <span className="text-gray-500 text-xs">Admin: admin@careerconnect.io / admin123</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ──────────────────────────────────── */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <h2 className="section-title text-center">Browse by Category</h2>
        <p className="section-sub text-center">Find opportunities in your field of expertise</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              to={`/jobs?category=${encodeURIComponent(c.name.split(' ')[0])}`}
              className="card-hover text-center group"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{c.icon}</div>
              <p className="font-medium text-white text-sm">{c.name}</p>
              <p className="text-gray-400 text-xs">{c.count.toLocaleString()} roles</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Jobs ───────────────────────────────── */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title mb-0">Featured Opportunities</h2>
            <p className="text-gray-400">Handpicked by our career experts</p>
          </div>
          <Link to="/jobs" className="btn-secondary text-sm">View all →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredJobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      </section>

      {/* ── Premium CTA ─────────────────────────────────── */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl p-8 md:p-12 bg-gradient-to-br from-primary-600 to-accent-600 text-center">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          <div className="relative z-10">
            <span className="inline-block px-4 py-1 bg-white/20 rounded-full text-white text-sm mb-4">⭐ CareerConnect Premium</span>
            <h2 className="text-4xl font-extrabold text-white mb-4">Unlock Your Dream Career Faster</h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Get exclusive access to premium internships, AI-powered resume feedback, and early application windows — starting at just ₹999/month.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/pricing" className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl hover:bg-gray-100 transition-colors text-lg shadow-lg" id="get-premium-btn">
                Get Premium – ₹999/month
              </Link>
              <Link to="/jobs" className="px-8 py-4 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-xl transition-colors text-lg">
                Browse Free Jobs →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
