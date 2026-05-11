import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { SEEKER_DATA, CRM_DATA, MOCK_ASSIGNMENTS, MOCK_INTERVIEWS, COMPANY_NEWS, MOCK_JOBS, SKILL_TESTS } from '../../data/mockData.js';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { SkillTestModal, SkillBadgeCard } from '../../components/SkillTestModal.jsx';
import { ChatFAB } from '../../components/ChatWindow.jsx';

const STATUS_COLORS = {
  pending: 'status-pending',
  shortlisted: 'status-shortlisted',
  rejected: 'status-rejected',
  hired: 'status-hired',
};

const BADGE_STORE_KEY = 'cc_skill_badges';
function loadBadges() {
  try { return JSON.parse(localStorage.getItem(BADGE_STORE_KEY)) || []; }
  catch { return []; }
}

export default function SeekerDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('applications');
  const [reviewForm, setReviewForm] = useState({ company: '', rating: 5, comment: '' });
  const [complaintForm, setComplaintForm] = useState({ category: 'Payment Issue', description: '' });
  const [feedbackForm, setFeedbackForm] = useState({ rating: 5, comment: '' });
  const [ticketForm, setTicketForm] = useState({ subject: '', description: '', category: 'Technical' });
  const [submitted, setSubmitted] = useState({ review: false, complaint: false, feedback: false, ticket: false });

  // New state
  const [badges, setBadges] = useState(loadBadges);
  const [testModal, setTestModal] = useState(null);
  const [atsFile, setAtsFile] = useState(null);
  const [atsScore, setAtsScore] = useState(null);
  const [atsLoading, setAtsLoading] = useState(false);
  const [assignments, setAssignments] = useState(MOCK_ASSIGNMENTS);
  const [interviews] = useState(MOCK_INTERVIEWS);
  const [followedCompanies, setFollowedCompanies] = useState(SEEKER_DATA.followedCompanies);
  const [resumeSections, setResumeSections] = useState([
    { id: 'contact', label: 'Contact Information', filled: true },
    { id: 'summary', label: 'Professional Summary', filled: true },
    { id: 'experience', label: 'Work Experience', filled: true },
    { id: 'education', label: 'Education', filled: true },
    { id: 'skills', label: 'Skills', filled: false },
    { id: 'projects', label: 'Projects', filled: false },
    { id: 'certifications', label: 'Certifications', filled: false },
  ]);

  const handleSubmit = (type) => {
    setSubmitted({ ...submitted, [type]: true });
    toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} submitted successfully!`);
  };

  const handleBadgeEarned = (skill, score) => {
    const earned = new Date().toLocaleDateString('en-IN');
    const newBadge = { skill, score, earnedOn: earned };
    const updated = [...badges.filter(b => b.skill !== skill), newBadge];
    setBadges(updated);
    localStorage.setItem(BADGE_STORE_KEY, JSON.stringify(updated));
  };

  const runATS = () => {
    setAtsLoading(true);
    setTimeout(() => {
      const s = Math.floor(Math.random() * 30) + 55; // 55-84
      setAtsScore(s);
      setAtsLoading(false);
      toast.success(`ATS Score: ${s}/100`);
    }, 2000);
  };

  const submitAssignment = (id) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, status: 'submitted', submittedAt: new Date().toLocaleDateString('en-IN') } : a));
    toast.success('Assignment submitted!');
  };

  const TABS = [
    { id: 'applications', label: '📋 Applications' },
    { id: 'assignments', label: '📝 Assignments' },
    { id: 'interviews', label: '🎥 Interviews' },
    { id: 'saved', label: '❤️ Saved Jobs' },
    { id: 'ats', label: '🤖 ATS Score' },
    { id: 'skills', label: '🏅 Skill Badges' },
    { id: 'aimatch', label: '✨ AI Match' },
    { id: 'referral', label: '🔗 Referrals' },
    { id: 'news', label: '📰 Company News' },
    { id: 'premium', label: '⭐ Premium' },
    { id: 'crm', label: '💬 CRM / Support' },
    { id: 'security', label: '🔒 Security' },
  ];

  const aiMatches = MOCK_JOBS.filter(j => j.status === 'open' && j.approvalStatus === 'approved' && j.isFeatured).slice(0, 4).map(j => ({
    ...j,
    matchScore: Math.floor(Math.random() * 15) + 80,
    matchReasons: ['Skills match', 'Location preference', 'Stipend range', 'Company rating'],
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="card mb-6 bg-gradient-to-r from-primary-900/40 to-accent-900/20 border border-primary-500/30">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="text-gray-400 text-sm">Welcome back,</p>
              <h1 className="text-2xl font-bold text-white">{user?.name || 'Aarav Singh'}</h1>
              <div className="flex gap-1 flex-wrap mt-1">
                {badges.slice(0, 3).map(b => (
                  <span key={b.skill} className="badge badge-purple text-xs">🏅 {b.skill}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {user?.isPremium ? (
              <div className="px-4 py-2 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30 rounded-xl">
                <p className="text-yellow-400 font-semibold text-sm">⭐ Premium Active</p>
              </div>
            ) : (
              <Link to="/pricing" className="btn-primary text-sm">Upgrade to Premium ⭐</Link>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Applications', value: SEEKER_DATA.applications.length, icon: '📋' },
          { label: 'Shortlisted', value: SEEKER_DATA.applications.filter(a => a.status === 'shortlisted').length, icon: '✅' },
          { label: 'Skill Badges', value: badges.length, icon: '🏅' },
          { label: 'Referral Credits', value: SEEKER_DATA.referrals.creditsEarned, icon: '💰' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-gray-400 text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {TABS.map(t => (
          <button key={t.id} id={`tab-${t.id}`} onClick={() => setActiveTab(t.id)} className={activeTab === t.id ? 'tab-btn-active' : 'tab-btn-inactive'}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Applications ─────────────────────────────────── */}
      {activeTab === 'applications' && (
        <div className="space-y-4 animate-fade-in">
          <h2 className="text-xl font-bold text-white mb-4">My Applications</h2>
          {SEEKER_DATA.applications.map((app, i) => (
            <div key={i} className="card flex items-center justify-between gap-4 flex-wrap">
              <div className="flex-1">
                <p className="text-white font-semibold">{app.jobTitle}</p>
                <p className="text-gray-400 text-sm">{app.company}</p>
                <p className="text-gray-500 text-xs">Applied: {app.date}</p>
              </div>
              <div className="text-right">
                <p className="text-accent-400 font-semibold text-sm">
                  {app.stipend ? `₹${app.stipend.toLocaleString('en-IN')}/mo` : `₹${(app.salary / 100000).toFixed(1)}L PA`}
                </p>
                <span className={STATUS_COLORS[app.status] || 'badge-yellow'}>{app.status.charAt(0).toUpperCase() + app.status.slice(1)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Assignments ──────────────────────────────────── */}
      {activeTab === 'assignments' && (
        <div className="space-y-4 animate-fade-in">
          <h2 className="text-xl font-bold text-white">My Assignments</h2>
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl text-sm text-gray-300">
            Assignments are sent by employers as part of the hiring process. Complete and submit them before the deadline.
          </div>
          {assignments.map(a => (
            <div key={a.id} className="card border border-white/10">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div className="flex-1">
                  <p className="text-white font-semibold">{a.title}</p>
                  <p className="text-gray-400 text-sm">{a.company} · {a.jobTitle}</p>
                  <p className="text-gray-500 text-xs mt-1">{a.description?.slice(0, 120)}...</p>
                  <p className="text-red-400 text-xs mt-1">⏳ Deadline: {a.deadline}</p>
                </div>
                <div className="flex items-center gap-2 flex-col">
                  <span className={`badge ${a.status === 'submitted' ? 'badge-blue' : a.status === 'pending' ? 'badge-yellow' : 'badge-green'}`}>{a.status}</span>
                  {a.rating && <span className="badge badge-green text-xs">{a.rating}</span>}
                  {a.status === 'pending' && (
                    <button onClick={() => submitAssignment(a.id)} className="btn-primary text-xs px-3" id={`submit-asgn-${a.id}`}>Submit</button>
                  )}
                </div>
              </div>
              {a.submittedAt && <p className="text-gray-500 text-xs mt-2">Submitted on: {a.submittedAt}</p>}
            </div>
          ))}
        </div>
      )}

      {/* ── Interviews ───────────────────────────────────── */}
      {activeTab === 'interviews' && (
        <div className="space-y-4 animate-fade-in">
          <h2 className="text-xl font-bold text-white">My Interviews</h2>
          <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-sm text-gray-300">
            🎥 <strong className="text-white">Online Interviews</strong> are conducted via Jitsi Meet rooms. Click "Join Meeting" to enter the video call. No installation required.
          </div>
          {interviews.map(int => (
            <div key={int.id} className="card border border-white/10">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <p className="text-white font-semibold">{int.jobTitle}</p>
                  <p className="text-gray-400 text-sm">{int.company} · {int.type} Round</p>
                  <p className="text-gray-500 text-xs">📅 {int.scheduledAt} · ⏱ {int.duration}</p>
                  <p className="text-gray-500 text-xs font-mono">🔗 Room: {int.roomId}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge ${int.status === 'scheduled' ? 'badge-blue' : int.status === 'completed' ? 'badge-green' : 'badge-yellow'}`}>{int.status}</span>
                  {int.status === 'scheduled' && (
                    <button onClick={() => window.open(`https://meet.jit.si/${int.roomId}`, '_blank')} className="btn-primary text-sm px-3 py-1.5" id={`join-interview-${int.id}`}>
                      🎥 Join Meeting
                    </button>
                  )}
                  {int.status === 'completed' && int.result && (
                    <span className={`badge ${int.result === 'Selected' ? 'badge-green' : 'badge-red'}`}>{int.result}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Saved Jobs ───────────────────────────────────── */}
      {activeTab === 'saved' && (
        <div className="animate-fade-in">
          <h2 className="text-xl font-bold text-white mb-4">Saved Jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SEEKER_DATA.savedJobs.map(job => (
              <div key={job._id} className="card flex items-start gap-3">
                <div className="text-2xl">{job.companyLogo}</div>
                <div className="flex-1">
                  <p className="text-white font-semibold">{job.title}</p>
                  <p className="text-gray-400 text-sm">{job.company} · {job.location}</p>
                  <p className="text-accent-400 font-semibold text-sm mt-1">
                    {job.stipend ? `₹${job.stipend.toLocaleString('en-IN')}/mo` : `₹${(job.salary / 100000).toFixed(1)}L PA`}
                  </p>
                </div>
                <Link to={`/jobs/${job._id}`} className="btn-primary text-xs px-3 py-1.5 self-start" id={`view-saved-${job._id}`}>View →</Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── ATS Score ────────────────────────────────────── */}
      {activeTab === 'ats' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">ATS Resume Scanner</h2>
          <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl text-sm text-gray-300">
            <p className="text-white font-bold mb-1">🤖 What is ATS?</p>
            Applicant Tracking Systems (ATS) are used by 98% of Fortune 500 companies to filter resumes before a human sees them. Our AI scanner simulates ATS behaviour and scores your resume on key factors.
          </div>

          <div className="card max-w-lg">
            <h3 className="text-white font-semibold mb-3">Upload Your Resume</h3>
            <div
              className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center cursor-pointer hover:border-primary-500/50 transition-colors mb-4"
              onClick={() => document.getElementById('ats-file-input').click()}
            >
              <p className="text-2xl mb-2">📄</p>
              <p className="text-gray-300 text-sm">{atsFile ? `✅ ${atsFile}` : 'Click to upload resume (PDF, max 5MB)'}</p>
              <p className="text-gray-500 text-xs mt-1">Files scanned for viruses before analysis 🔒</p>
            </div>
            <input id="ats-file-input" type="file" className="hidden" onChange={e => { setAtsFile(e.target.files[0]?.name); setAtsScore(null); }} accept=".pdf,.doc,.docx" />
            <button onClick={runATS} disabled={!atsFile || atsLoading} className="btn-primary w-full justify-center disabled:opacity-50" id="run-ats-btn">
              {atsLoading ? '🔍 Scanning...' : '🚀 Scan Resume'}
            </button>
          </div>

          {atsScore !== null && (
            <div className="space-y-4 animate-fade-in">
              {/* Score display */}
              <div className="card border border-indigo-500/20 flex items-center gap-6">
                <div className="relative w-24 h-24 flex-shrink-0">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1f2937" strokeWidth="10" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke={atsScore >= 75 ? '#10b981' : atsScore >= 60 ? '#f59e0b' : '#ef4444'} strokeWidth="10"
                      strokeDasharray={`${(atsScore / 100) * 251.2} 251.2`} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">{atsScore}</span>
                  </div>
                </div>
                <div>
                  <p className="text-white font-bold text-xl">ATS Score: {atsScore}/100</p>
                  <p className={`text-sm font-semibold ${atsScore >= 75 ? 'text-green-400' : atsScore >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {atsScore >= 75 ? '✅ Good – Likely to pass ATS' : atsScore >= 60 ? '⚠️ Average – Needs improvement' : '❌ Poor – Will be filtered out'}
                  </p>
                </div>
              </div>

              {/* Breakdown */}
              <div className="card">
                <h3 className="text-white font-semibold mb-3">Score Breakdown</h3>
                <div className="space-y-3">
                  {[
                    { category: 'Keyword Match', score: Math.floor(Math.random() * 20) + 60, tip: 'Add more skills from the job description' },
                    { category: 'Resume Format', score: Math.floor(Math.random() * 20) + 70, tip: 'Use standard section headings' },
                    { category: 'Quantifiable Results', score: Math.floor(Math.random() * 20) + 50, tip: 'Add numbers: "Increased sales by 40%"' },
                    { category: 'Contact Info', score: Math.floor(Math.random() * 10) + 85, tip: 'LinkedIn URL is missing' },
                    { category: 'Length & Readability', score: Math.floor(Math.random() * 15) + 70, tip: 'Keep to 1 page for <3 years experience' },
                  ].map(item => (
                    <div key={item.category}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{item.category}</span>
                        <span className={`font-bold ${item.score >= 75 ? 'text-green-400' : item.score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{item.score}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden mb-1">
                        <div className={`h-full rounded-full ${item.score >= 75 ? 'bg-green-500' : item.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${item.score}%` }} />
                      </div>
                      <p className="text-gray-500 text-xs">💡 {item.tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Resume Feedback */}
              <div className="card">
                <h3 className="text-white font-semibold mb-3">🤖 AI Resume Feedback</h3>
                <div className="space-y-3">
                  {CRM_DATA.resumeFeedbackSamples.map(f => (
                    <div key={f.section} className={`p-3 rounded-xl border ${f.severity === 'high' ? 'border-red-500/30 bg-red-500/5' : f.severity === 'medium' ? 'border-yellow-500/30 bg-yellow-500/5' : 'border-green-500/30 bg-green-500/5'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`badge ${f.severity === 'high' ? 'badge-red' : f.severity === 'medium' ? 'badge-yellow' : 'badge-green'}`}>{f.severity}</span>
                        <span className="text-white font-medium text-sm">{f.section}</span>
                      </div>
                      <p className="text-gray-400 text-xs mb-1">❌ {f.issue}</p>
                      <p className="text-gray-300 text-xs">💡 {f.suggestion}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Skill Badges ─────────────────────────────────── */}
      {activeTab === 'skills' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">Skill Badges</h2>
          <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl text-sm text-gray-300">
            <p className="text-white font-bold mb-1">🏅 Skill Verification Badges</p>
            Take short quizzes to earn verified skill badges. Employers can see your badges and filter candidates who have them. Passing mark: <strong className="text-white">60%</strong>.
          </div>

          {/* Earned badges */}
          {badges.length > 0 && (
            <div className="card">
              <h3 className="text-white font-semibold mb-3">Your Earned Badges</h3>
              <div className="space-y-3">
                {badges.map(b => <SkillBadgeCard key={b.skill} {...b} />)}
              </div>
            </div>
          )}

          {/* Available tests */}
          <div className="card">
            <h3 className="text-white font-semibold mb-3">Available Skill Tests</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.keys(SKILL_TESTS).map(skill => {
                const earned = badges.find(b => b.skill === skill);
                return (
                  <div key={skill} className={`p-4 rounded-xl border text-center ${earned ? 'border-indigo-500/40 bg-indigo-500/10' : 'border-white/10 bg-white/5 hover:border-white/30'} transition-all`}>
                    <p className="text-2xl mb-1">{{'React': '⚛️', 'Python': '🐍', 'Digital Marketing': '📣', 'Finance': '💹'}[skill] || '🏅'}</p>
                    <p className="text-white font-semibold text-sm">{skill}</p>
                    {earned ? (
                      <>
                        <p className="text-green-400 text-xs mt-1">Score: {earned.score}%</p>
                        <span className="badge badge-green text-xs mt-1">Earned ✓</span>
                      </>
                    ) : (
                      <button onClick={() => setTestModal(skill)} className="btn-primary text-xs px-3 py-1 mt-2 w-full" id={`take-test-${skill}`}>Take Test</button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* More skills coming */}
            <div className="mt-3 p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs text-center">
                More tests coming soon: Node.js, SQL, AWS, Data Science, UI/UX, MS Excel, and more!
              </p>
            </div>
          </div>

          {testModal && <SkillTestModal skill={testModal} onClose={() => setTestModal(null)} onPass={handleBadgeEarned} />}
        </div>
      )}

      {/* ── AI Job Match ─────────────────────────────────── */}
      {activeTab === 'aimatch' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">AI Job Matching</h2>
          <div className="p-4 bg-gradient-to-r from-indigo-500/10 to-pink-500/10 border border-indigo-500/20 rounded-xl text-sm text-gray-300">
            <p className="text-white font-bold mb-1">✨ How AI Matching Works</p>
            Our ML model analyses your profile (skills, location, experience, applied jobs) and matches against all open positions. Scores greater than 80% are strong matches. Updated every 6 hours.
          </div>

          <div className="space-y-4">
            {aiMatches.map(job => (
              <div key={job._id} className="card border border-indigo-500/20 hover:border-indigo-500/40 transition-all">
                <div className="flex items-start gap-4 flex-wrap">
                  <div className="text-3xl">{job.companyLogo}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-white font-semibold">{job.title}</h3>
                      <span className="badge badge-blue">{job.type}</span>
                    </div>
                    <p className="text-gray-400 text-sm">{job.company} · {job.location}</p>
                    <p className="text-accent-400 font-semibold text-sm mt-1">
                      {job.stipend ? `₹${job.stipend.toLocaleString('en-IN')}/mo` : `₹${(job.salary / 100000).toFixed(1)}L PA`}
                    </p>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {job.skills?.slice(0, 4).map(s => <span key={s} className="text-xs px-1.5 py-0.5 bg-white/10 rounded text-gray-300">{s}</span>)}
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                      ✅ Why matched: {job.matchReasons?.join(' · ')}
                    </div>
                  </div>
                  <div className="text-center flex-shrink-0">
                    <div className="relative w-16 h-16">
                      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#1f2937" strokeWidth="12" />
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#6366f1" strokeWidth="12"
                          strokeDasharray={`${(job.matchScore / 100) * 251.2} 251.2`} strokeLinecap="round" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-bold text-white">{job.matchScore}%</span>
                      </div>
                    </div>
                    <p className="text-xs text-indigo-400 mt-1">AI Match</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <Link to={`/jobs/${job._id}`} className="btn-primary text-xs px-3 py-1.5">Apply Now →</Link>
                  <button onClick={() => toast.success('Job saved!')} className="btn-secondary text-xs px-3 py-1.5">❤️ Save</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Referrals ────────────────────────────────────── */}
      {activeTab === 'referral' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">Referral Program</h2>
          <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl text-sm text-gray-300">
            <p className="text-white font-bold mb-1">🔗 Earn ₹500 Per Successful Referral</p>
            Invite friends to CareerConnect. When they sign up and get hired, you earn ₹500 in platform credits. No limit on referrals!
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-white font-semibold mb-4">Your Referral Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Friends Referred', value: SEEKER_DATA.referrals.sent, icon: '📤' },
                  { label: 'Successful', value: SEEKER_DATA.referrals.conversions, icon: '✅' },
                  { label: 'Credits Earned', value: SEEKER_DATA.referrals.creditsEarned, icon: '💰' },
                  { label: 'Conversion Rate', value: `${Math.round((SEEKER_DATA.referrals.conversions / SEEKER_DATA.referrals.sent) * 100)}%`, icon: '📊' },
                ].map(s => (
                  <div key={s.label} className="p-3 bg-white/5 rounded-xl text-center">
                    <div className="text-xl mb-1">{s.icon}</div>
                    <p className="text-white font-bold">{s.value}</p>
                    <p className="text-gray-400 text-xs">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <h3 className="text-white font-semibold mb-3">Your Unique Referral Link</h3>
              <p className="text-gray-400 text-sm mb-3">Share this link. When someone signs up, you get credit when they get hired.</p>
              <div className="flex gap-2 mb-3">
                <input className="input flex-1 text-sm" value={SEEKER_DATA.referrals.link} readOnly />
                <button onClick={() => { navigator.clipboard.writeText(SEEKER_DATA.referrals.link); toast.success('Referral link copied!'); }} className="btn-primary text-sm px-3">Copy</button>
              </div>
              <div className="flex gap-2">
                <button onClick={() => toast.success('Shared on WhatsApp! (mock)')} className="btn-secondary text-xs px-3 py-1.5">📱 WhatsApp</button>
                <button onClick={() => toast.success('Shared on LinkedIn! (mock)')} className="btn-secondary text-xs px-3 py-1.5">💼 LinkedIn</button>
                <button onClick={() => toast.success('Email drafted! (mock)')} className="btn-secondary text-xs px-3 py-1.5">📧 Email</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Company News ─────────────────────────────────── */}
      {activeTab === 'news' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">Company Newsfeed</h2>
          <div className="p-4 bg-teal-500/10 border border-teal-500/20 rounded-xl text-sm text-gray-300">
            <p className="text-white font-bold mb-1">📰 Companies You Follow</p>
            Get real-time updates on hiring announcements, milestones, and news from companies you follow. Click "Follow" on any company page to add them here.
          </div>
          <div className="mb-3 flex flex-wrap gap-2">
            {followedCompanies.map(c => (
              <button key={c} onClick={() => setFollowedCompanies(prev => prev.filter(x => x !== c))} className="badge badge-blue hover:badge-red cursor-pointer transition-colors" id={`unfollow-${c.replace(/\s/g, '-')}`}>
                {c} ✕
              </button>
            ))}
          </div>
          <div className="space-y-4">
            {COMPANY_NEWS.map((news, i) => (
              <div key={i} className="card border border-white/10 flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">{news.logo}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <p className="text-white font-semibold">{news.title}</p>
                    <span className={`badge ${news.type === 'hiring' ? 'badge-green' : news.type === 'milestone' ? 'badge-purple' : 'badge-blue'}`}>{news.type}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{news.company} · {news.date}</p>
                  {followedCompanies.includes(news.company) && <span className="badge badge-blue text-xs mt-1">Following</span>}
                </div>
                <button onClick={() => toast.success('Opening news article...')} className="btn-secondary text-xs px-3 py-1.5 flex-shrink-0">Read →</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Premium ──────────────────────────────────────── */}
      {activeTab === 'premium' && (
        <div className="animate-fade-in">
          <h2 className="text-xl font-bold text-white mb-4">Premium Membership</h2>
          {user?.isPremium ? (
            <div className="card border border-yellow-500/30 bg-yellow-500/5 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">⭐</div>
                <div>
                  <p className="text-yellow-400 font-bold text-lg">Premium Active</p>
                  <p className="text-gray-400 text-sm">Auto-renews on {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['Premium job access', 'AI Resume Feedback', 'Early application (24hr)', 'Portfolio showcase'].map(f => (
                  <div key={f} className="p-2 bg-yellow-500/10 rounded-lg text-yellow-300 text-xs text-center">{f}</div>
                ))}
              </div>
            </div>
          ) : (
            <div className="card border border-primary-500/30 bg-primary-900/20 mb-6">
              <p className="text-white font-bold text-lg mb-2">🔓 Upgrade to Premium</p>
              <p className="text-gray-400 text-sm mb-4">Access 2,000+ exclusive jobs and AI-powered resume feedback.</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                {[
                  { label: '₹499/month', sublabel: 'Monthly', id: 'monthly' },
                  { label: '₹4,999/year', sublabel: '~₹417/mo · Save 17%', id: 'annual', tag: 'Best Value' },
                ].map(p => (
                  <div key={p.id} className={`p-4 rounded-xl border ${p.tag ? 'border-accent-500/40 bg-accent-500/5' : 'border-white/10'}`}>
                    {p.tag && <span className="badge badge-green mb-2">{p.tag}</span>}
                    <p className="text-white font-bold">{p.label}</p>
                    <p className="text-gray-400 text-xs mb-3">{p.sublabel}</p>
                    <Link to="/pricing" className="btn-primary text-sm w-full text-center block" id={`premium-${p.id}`}>Get {p.sublabel}</Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── CRM / Support ────────────────────────────────── */}
      {activeTab === 'crm' && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="text-xl font-bold text-white mb-4">CRM – Your Feedback & Support</h2>
          <p className="text-gray-400 text-sm p-3 bg-primary-500/10 border border-primary-500/20 rounded-xl">
            💡 <strong className="text-white">CRM Purpose:</strong> Every review, complaint, and ticket you submit is analysed by our team to improve the platform.
          </p>

          {/* Review */}
          <div className="card">
            <h3 className="text-white font-semibold mb-3">⭐ Leave a Company Review</h3>
            {submitted.review ? <p className="text-green-400">✅ Review submitted! Thank you.</p> : (
              <>
                <select className="input mb-3" value={reviewForm.company} onChange={e => setReviewForm({ ...reviewForm, company: e.target.value })} id="review-company">
                  <option value="" className="bg-gray-900">Select company...</option>
                  {['Infosys Ltd', 'TCS', 'Wipro Technologies', 'TechCorp Solutions', 'DesignHub Studio'].map(c => (
                    <option key={c} value={c} className="bg-gray-900">{c}</option>
                  ))}
                </select>
                <div className="flex gap-2 mb-3">
                  {[1,2,3,4,5].map(n => <button key={n} onClick={() => setReviewForm({...reviewForm, rating: n})} className={`text-2xl transition-transform hover:scale-110 ${n <= reviewForm.rating ? 'text-yellow-400' : 'text-gray-600'}`} id={`star-${n}`}>★</button>)}
                </div>
                <textarea id="review-comment" className="input mb-3 min-h-[80px] resize-none" placeholder="Share your experience..." value={reviewForm.comment} onChange={e => setReviewForm({...reviewForm, comment: e.target.value})} />
                <button onClick={() => handleSubmit('review')} className="btn-primary text-sm" id="submit-review-btn">Submit Review</button>
              </>
            )}
          </div>

          {/* Complaint */}
          <div className="card">
            <h3 className="text-white font-semibold mb-3">🚨 Submit a Complaint</h3>
            {submitted.complaint ? <p className="text-green-400">✅ Complaint logged and assigned to CRM team.</p> : (
              <>
                <select className="input mb-3" value={complaintForm.category} onChange={e => setComplaintForm({...complaintForm, category: e.target.value})} id="complaint-category">
                  {['Payment Issue', 'Application Bug', 'Slow Loading', 'Incorrect Job Info', 'Harassment', 'Other'].map(c => <option key={c} value={c} className="bg-gray-900">{c}</option>)}
                </select>
                <textarea id="complaint-description" className="input mb-3 min-h-[80px] resize-none" placeholder="Describe the issue..." value={complaintForm.description} onChange={e => setComplaintForm({...complaintForm, description: e.target.value})} />
                <button onClick={() => handleSubmit('complaint')} className="btn-danger text-sm" id="submit-complaint-btn">Submit Complaint</button>
              </>
            )}
          </div>

          {/* Ticket */}
          <div className="card">
            <h3 className="text-white font-semibold mb-3">🎫 Create Support Ticket</h3>
            {submitted.ticket ? (
              <div>
                <p className="text-green-400 mb-3">✅ Ticket created! ID: TKT-{Date.now().toString().slice(-5)}</p>
                <div className="space-y-2">
                  {CRM_DATA.tickets.slice(0, 3).map(t => (
                    <div key={t.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl text-sm">
                      <div><p className="text-white font-medium">{t.id}</p><p className="text-gray-400 text-xs">{t.subject}</p></div>
                      <span className={`status-${t.status}`}>{t.status.replace('_', ' ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <select className="input mb-3" value={ticketForm.category} onChange={e => setTicketForm({...ticketForm, category: e.target.value})} id="ticket-category">
                  {['Technical', 'Billing', 'Account', 'Application', 'Other'].map(c => <option key={c} value={c} className="bg-gray-900">{c}</option>)}
                </select>
                <input id="ticket-subject" className="input mb-3" placeholder="Brief subject..." value={ticketForm.subject} onChange={e => setTicketForm({...ticketForm, subject: e.target.value})} />
                <textarea id="ticket-description" className="input mb-3 min-h-[80px] resize-none" placeholder="Describe your issue..." value={ticketForm.description} onChange={e => setTicketForm({...ticketForm, description: e.target.value})} />
                <button onClick={() => handleSubmit('ticket')} className="btn-primary text-sm" id="create-ticket-btn">Create Ticket</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── Security ────────────────────────────────────── */}
      {activeTab === 'security' && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="text-xl font-bold text-white mb-4">Account Security</h2>
          <div className="card">
            <h3 className="text-white font-semibold mb-4">🛡️ Security Settings</h3>
            <div className="space-y-3">
              {[
                { label: 'Password', value: '••••••••••', action: 'Change', icon: '🔐' },
                { label: 'Email', value: user?.email || 'aarav@gmail.com', action: 'Verify', icon: '📧' },
                { label: '2FA Authentication', value: 'Disabled', action: 'Enable', icon: '📱' },
                { label: 'Login Devices', value: '2 active sessions', action: 'Manage', icon: '💻' },
                { label: 'Data Export (GDPR)', value: 'Request personal data', action: 'Export', icon: '📦' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                  <span className="text-xl">{item.icon}</span>
                  <div className="flex-1">
                    <p className="text-gray-400 text-xs">{item.label}</p>
                    <p className="text-white text-sm font-medium">{item.value}</p>
                  </div>
                  <button onClick={() => toast.success(`${item.action} action triggered`)} className="btn-secondary text-xs px-3 py-1.5" id={`security-${item.label.toLowerCase().replace(/\s/g, '-')}`}>{item.action}</button>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/privacy" className="card hover:bg-white/10 transition-all">
              <div className="text-2xl mb-2">📄</div>
              <h4 className="text-white font-semibold">Privacy Policy</h4>
              <p className="text-gray-400 text-sm">How we protect your data (GDPR compliant)</p>
            </Link>
            <Link to="/terms" className="card hover:bg-white/10 transition-all">
              <div className="text-2xl mb-2">📜</div>
              <h4 className="text-white font-semibold">Terms of Service</h4>
              <p className="text-gray-400 text-sm">Platform rules and user agreements</p>
            </Link>
          </div>
        </div>
      )}

      {/* Chat FAB */}
      <ChatFAB />
    </div>
  );
}
