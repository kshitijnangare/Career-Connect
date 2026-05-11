import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOCK_JOBS } from '../data/mockData.js';
import JobCard from '../components/JobCard.jsx';

const CATEGORIES = ['All', 'IT', 'Marketing', 'Finance', 'Design', 'HR', 'Sales', 'Operations'];
const TYPES = ['All', 'internship', 'job'];

export default function Listings() {
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = useState(MOCK_JOBS);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [type, setType] = useState('All');
  const [remote, setRemote] = useState(false);
  const [partTime, setPartTime] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  useEffect(() => {
    let filtered = [...MOCK_JOBS];

    // Search filter
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (j) => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.skills?.some((s) => s.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (category && category !== 'All') filtered = filtered.filter((j) => j.category === category);

    // Type filter
    if (type !== 'All') filtered = filtered.filter((j) => j.type === type);

    // Remote filter
    if (remote) filtered = filtered.filter((j) => j.isRemote);

    // Part-time
    if (partTime) filtered = filtered.filter((j) => j.isPartTime);

    // Sort
    if (sortBy === 'newest') filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    else if (sortBy === 'stipend') filtered.sort((a, b) => (b.stipend || (b.salary / 12)) - (a.stipend || (a.salary / 12)));
    else if (sortBy === 'popular') filtered.sort((a, b) => b.applicantCount - a.applicantCount);

    setJobs(filtered);
    setPage(1);
  }, [search, category, type, remote, partTime, sortBy]);

  const paginated = jobs.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.ceil(jobs.length / PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="section-title">Browse Internships & Jobs</h1>
        <p className="text-gray-400">{jobs.length} opportunities found</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* ── Filters Sidebar ─────────────────────────── */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="card sticky top-20 space-y-6">
            <div>
              <input
                id="listings-search"
                className="input"
                placeholder="🔍 Search jobs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div>
              <h3 className="label text-white font-semibold mb-3">Category</h3>
              <div className="space-y-1.5">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    id={`cat-${c}`}
                    onClick={() => setCategory(c)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${category === c ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="label text-white font-semibold mb-3">Type</h3>
              <div className="flex gap-2 flex-wrap">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    id={`type-${t}`}
                    onClick={() => setType(t)}
                    className={`px-3 py-1 rounded-lg text-sm transition-colors capitalize ${type === t ? 'bg-primary-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="label text-white font-semibold">Preferences</h3>
              <label className="flex items-center gap-2 cursor-pointer">
                <input id="remote-filter" type="checkbox" checked={remote} onChange={(e) => setRemote(e.target.checked)} className="rounded accent-primary-500" />
                <span className="text-gray-300 text-sm">🌐 Work from Home</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input id="parttime-filter" type="checkbox" checked={partTime} onChange={(e) => setPartTime(e.target.checked)} className="rounded accent-primary-500" />
                <span className="text-gray-300 text-sm">⏰ Part-time</span>
              </label>
            </div>

            <button
              onClick={() => { setSearch(''); setCategory('All'); setType('All'); setRemote(false); setPartTime(false); }}
              className="w-full text-sm text-gray-400 hover:text-white transition-colors"
              id="clear-filters-btn"
            >
              ✕ Clear all filters
            </button>
          </div>
        </aside>

        {/* ── Job Listings ─────────────────────────────── */}
        <div className="flex-1">
          {/* Sort bar */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-400 text-sm">Showing {paginated.length} of {jobs.length} results</p>
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-sm">Sort:</span>
              {[['newest', 'Newest'], ['stipend', 'Highest Pay'], ['popular', 'Most Applied']].map(([val, label]) => (
                <button
                  key={val}
                  id={`sort-${val}`}
                  onClick={() => setSortBy(val)}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${sortBy === val ? 'bg-primary-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {paginated.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {paginated.map((job) => <JobCard key={job._id} job={job} />)}
            </div>
          ) : (
            <div className="card text-center py-16">
              <p className="text-4xl mb-3">🔍</p>
              <p className="text-white font-semibold mb-1">No results found</p>
              <p className="text-gray-400 text-sm">Try adjusting your search filters</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  id={`page-${p}`}
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${p === page ? 'bg-primary-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
