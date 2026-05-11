import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { EMPLOYER_DATA, MOCK_INTERVIEWS, MOCK_ASSIGNMENTS, COMPANY_PLANS } from '../../data/mockData.js';
import { useCart, PRODUCTS } from '../../context/CartContext.jsx';
import HireCertificateModal from '../../components/HireCertificateModal.jsx';
import { ChatFAB } from '../../components/ChatWindow.jsx';
import toast from 'react-hot-toast';

export default function EmployerDashboard() {
  const { user } = useAuth();
  const { addItem } = useCart();
  const [activeTab, setActiveTab] = useState('jobs');
  const [jobForm, setJobForm] = useState({ title: '', description: '', category: 'IT', type: 'internship', stipend: '', location: '', isRemote: false, skills: '' });
  const [posted, setPosted] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [hireModal, setHireModal] = useState(null); // { candidate, job }
  const [jobs, setJobs] = useState(EMPLOYER_DATA.postedJobs);
  const [verification, setVerification] = useState(EMPLOYER_DATA.verification);

  // Assignment state
  const [assignmentForm, setAssignmentForm] = useState({ title: '', description: '', deadline: '', candidateName: '' });
  const [sentAssignments, setSentAssignments] = useState(MOCK_ASSIGNMENTS);

  // Interview state
  const [interviewForm, setInterviewForm] = useState({ candidateName: '', date: '', time: '', type: 'Technical' });
  const [interviews, setInterviews] = useState(MOCK_INTERVIEWS);

  const TABS = [
    { id: 'jobs', label: '📋 Posted Jobs' },
    { id: 'post', label: '➕ Post a Job' },
    { id: 'interviews', label: '🎥 Interviews' },
    { id: 'assignments', label: '📝 Assignments' },
    { id: 'credits', label: '🎯 Credits & Plans' },
    { id: 'crm', label: '💬 Reviews & CRM' },
    { id: 'referral', label: '🔗 Referrals' },
    { id: 'profile', label: '🏢 Company Profile' },
  ];

  const postJob = () => {
    if (!jobForm.title || !jobForm.description) { toast.error('Title and description required'); return; }
    const newJob = {
      ...jobForm, _id: `j${Date.now()}`, company: user?.company || user?.name,
      applicants: [], applicantCount: 0, isFeatured: false, approvalStatus: 'pending',
      status: 'open', avgRating: 0, createdAt: new Date().toISOString().split('T')[0],
    };
    setJobs(prev => [newJob, ...prev]);
    setPosted(true);
    toast.success('Job submitted for admin approval! 1 credit consumed.');
  };

  const handleHireComplete = (jobId, candidate) => {
    setJobs(prev => prev.map(j => j._id === jobId ? { ...j, status: 'closed' } : j));
    setHireModal(null);
  };

  const sendAssignment = () => {
    if (!assignmentForm.title || !assignmentForm.description || !assignmentForm.deadline || !assignmentForm.candidateName) {
      toast.error('All fields required'); return;
    }
    setSentAssignments(prev => [{
      id: `asgn${Date.now()}`, ...assignmentForm, status: 'pending', submittedAt: null, rating: null,
      jobTitle: 'Current Position', company: user?.company || user?.name,
    }, ...prev]);
    setAssignmentForm({ title: '', description: '', deadline: '', candidateName: '' });
    toast.success(`Assignment sent to ${assignmentForm.candidateName}!`);
  };

  const scheduleInterview = () => {
    if (!interviewForm.candidateName || !interviewForm.date || !interviewForm.time) { toast.error('Fill all interview fields'); return; }
    const roomId = `CC-${(user?.company || 'EMP').replace(/\s/g, '').slice(0, 6)}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setInterviews(prev => [{
      id: `int${Date.now()}`, ...interviewForm,
      scheduledAt: `${interviewForm.date} ${interviewForm.time}`,
      duration: '45 mins', roomId, status: 'scheduled',
      interviewer: user?.name || 'HR Team',
      jobTitle: 'Current Opening', company: user?.company || user?.name,
    }, ...prev]);
    setInterviewForm({ candidateName: '', date: '', time: '', type: 'Technical' });
    toast.success(`Interview scheduled! Room: ${roomId}`);
  };

  const verifyField = (field) => {
    setVerification(prev => ({ ...prev, [field]: true }));
    toast.success(`${field.charAt(0).toUpperCase() + field.slice(1)} verified! ✓`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="card mb-6 bg-gradient-to-r from-accent-900/40 to-primary-900/20 border border-accent-500/30">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {user?.company?.[0]?.toUpperCase() || '🏢'}
            </div>
            <div>
              <p className="text-gray-400 text-sm">Employer Dashboard</p>
              <h1 className="text-2xl font-bold text-white">{user?.company || user?.name}</h1>
              <div className="flex gap-1 mt-1 flex-wrap">
                {verification.email && <span className="badge badge-green text-xs">✉ Email Verified</span>}
                {verification.phone && <span className="badge badge-green text-xs">📱 Phone Verified</span>}
                {verification.website && <span className="badge badge-green text-xs">🌐 Website Verified</span>}
                {verification.social && <span className="badge badge-green text-xs">💼 Social Linked</span>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-center">
              <p className="text-2xl font-bold text-accent-400">{user?.postingCredits ?? 14}</p>
              <p className="text-gray-400 text-xs">Credits remaining</p>
            </div>
            <div className="text-center px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
              <p className="text-white font-bold text-sm">{EMPLOYER_DATA.subscription.plan}</p>
              <p className="text-gray-400 text-xs">Plan · Exp {EMPLOYER_DATA.subscription.expiresAt}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Active Listings', value: jobs.filter(j => j.status === 'open').length, icon: '📋' },
          { label: 'Total Applicants', value: jobs.reduce((s, j) => s + (j.applicantCount || 0), 0), icon: '👥' },
          { label: 'Pending Interviews', value: interviews.filter(i => i.status === 'scheduled').length, icon: '🎥' },
          { label: 'Total Hires', value: jobs.reduce((s, j) => s + (j.hiresCount || 0), 0), icon: '🎉' },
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
          <button key={t.id} id={`employer-tab-${t.id}`} onClick={() => setActiveTab(t.id)} className={activeTab === t.id ? 'tab-btn-active' : 'tab-btn-inactive'}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Posted Jobs ─────────────────────────────────── */}
      {activeTab === 'jobs' && (
        <div className="animate-fade-in">
          <h2 className="text-xl font-bold text-white mb-4">Posted Jobs & Applicants</h2>
          <div className="space-y-4">
            {jobs.map(job => (
              <div key={job._id} className="card">
                <div className="flex items-start justify-between mb-3 flex-wrap gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-white font-semibold">{job.title}</h3>
                      <span className={`badge ${job.status === 'closed' ? 'badge-red' : 'badge-green'}`}>{job.status}</span>
                      {job.approvalStatus === 'pending' && <span className="badge badge-yellow">⏳ Pending Approval</span>}
                    </div>
                    <div className="flex gap-2 mt-1 flex-wrap">
                      <span className="badge badge-blue capitalize">{job.type}</span>
                      <span className="badge badge-purple">{job.category}</span>
                      {job.isFeatured && <span className="badge bg-yellow-500/20 text-yellow-400">⭐ Featured</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm">{job.applicantCount} applicants</span>
                    <button
                      onClick={() => setSelectedJob(selectedJob === job._id ? null : job._id)}
                      className="btn-secondary text-xs px-3 py-1.5"
                      id={`view-applicants-${job._id}`}
                    >
                      {selectedJob === job._id ? 'Hide' : 'View Applicants'}
                    </button>
                  </div>
                </div>

                {selectedJob === job._id && (
                  <div className="border-t border-white/10 pt-4 animate-fade-in">
                    <p className="text-gray-400 text-xs mb-3">🤖 Ranked by AI Match Score · ATS scores visible (Pro plan)</p>
                    <div className="space-y-3">
                      {(job.applicants || []).map(a => (
                        <div key={a.name} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl flex-wrap">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                            {a.name[0]}
                          </div>
                          <div className="flex-1 min-w-[120px]">
                            <p className="text-white text-sm font-medium">{a.name}</p>
                            <p className="text-gray-500 text-xs">{a.phone}</p>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {a.skills?.slice(0, 3).map(s => <span key={s} className="text-xs px-1.5 py-0.5 bg-white/10 rounded text-gray-300">{s}</span>)}
                            </div>
                          </div>
                          {/* ATS score */}
                          <div className="text-center">
                            <p className="text-xs text-gray-400">ATS Score</p>
                            <p className={`text-sm font-bold ${a.atsScore >= 80 ? 'text-green-400' : a.atsScore >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{a.atsScore}%</p>
                          </div>
                          {/* Match score */}
                          <div className="text-center w-20">
                            <div className="h-1.5 bg-gray-700 rounded-full mb-1 overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" style={{ width: `${a.matchScore}%` }} />
                            </div>
                            <p className="text-xs font-bold text-accent-400">{a.matchScore}% match</p>
                          </div>
                          {/* Status */}
                          <span className={`badge ${a.status === 'shortlisted' ? 'badge-green' : 'badge-yellow'}`}>{a.status}</span>
                          {/* Actions */}
                          <div className="flex gap-1 flex-wrap">
                            <button onClick={() => toast.success(`${a.name} shortlisted!`)} className="btn-accent text-xs px-2 py-1" id={`shortlist-${a.name.replace(' ', '-')}`}>✓ Shortlist</button>
                            <button onClick={() => toast.success(`Assignment sent to ${a.name}!`)} className="btn-secondary text-xs px-2 py-1">📝 Assign</button>
                            <button onClick={() => toast.success(`Interview scheduled with ${a.name}!`)} className="btn-secondary text-xs px-2 py-1">🎥 Interview</button>
                            {job.status !== 'closed' && (
                              <button onClick={() => setHireModal({ candidate: a, job })} className="btn-primary text-xs px-2 py-1" id={`hire-${a.name.replace(' ', '-')}`}>🎉 Hire</button>
                            )}
                          </div>
                        </div>
                      ))}
                      {(!job.applicants || job.applicants.length === 0) && (
                        <p className="text-gray-500 text-sm">No applicants yet for this position.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Post a Job ───────────────────────────────────── */}
      {activeTab === 'post' && (
        <div className="animate-fade-in">
          <h2 className="text-xl font-bold text-white mb-4">Post a New Job / Internship</h2>
          <div className="card border border-white/20 max-w-2xl">
            {posted ? (
              <div className="text-center py-8">
                <p className="text-4xl mb-4">🎉</p>
                <p className="text-xl font-bold text-white mb-2">Job Submitted for Approval!</p>
                <p className="text-gray-400 mb-4">Admin will review and approve within 24 hours. 1 credit consumed.</p>
                <div className="flex gap-3 justify-center">
                  <button onClick={() => { setPosted(false); setJobForm({ title: '', description: '', category: 'IT', type: 'internship', stipend: '', location: '', isRemote: false, skills: '' }); }} className="btn-secondary">Post Another</button>
                  <button onClick={() => setActiveTab('jobs')} className="btn-primary">View Posted Jobs</button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-sm text-yellow-400">
                  ⚠️ New jobs go through admin approval. 1 credit will be consumed on approval. You have <strong>{user?.postingCredits ?? 14} credits</strong>.
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2"><label className="label">Job Title *</label><input id="job-title" className="input" placeholder="e.g. React Developer Intern" value={jobForm.title} onChange={e => setJobForm({ ...jobForm, title: e.target.value })} /></div>
                  <div><label className="label">Category</label>
                    <select id="job-category" className="input" value={jobForm.category} onChange={e => setJobForm({ ...jobForm, category: e.target.value })}>
                      {['IT', 'Marketing', 'Finance', 'Design', 'HR', 'Sales', 'Operations', 'Education', 'Healthcare', 'Other'].map(c => (
                        <option key={c} value={c} className="bg-gray-900">{c}</option>
                      ))}
                    </select>
                  </div>
                  <div><label className="label">Type</label>
                    <select id="job-type" className="input" value={jobForm.type} onChange={e => setJobForm({ ...jobForm, type: e.target.value })}>
                      <option value="internship" className="bg-gray-900">Internship</option>
                      <option value="job" className="bg-gray-900">Full-time Job</option>
                    </select>
                  </div>
                  <div><label className="label">{jobForm.type === 'internship' ? 'Stipend (₹/month)' : 'Salary (₹ LPA)'}</label>
                    <input id="job-comp" className="input" type="number" placeholder={jobForm.type === 'internship' ? '15000' : '600000'} value={jobForm.stipend} onChange={e => setJobForm({ ...jobForm, stipend: e.target.value })} />
                  </div>
                  <div><label className="label">Location</label>
                    <select id="job-location" className="input" value={jobForm.location} onChange={e => setJobForm({ ...jobForm, location: e.target.value })}>
                      {['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad', 'Noida', 'Gurugram', 'Remote'].map(c => (
                        <option key={c} value={c} className="bg-gray-900">{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-2"><label className="label">Skills Required (comma-separated)</label><input id="job-skills" className="input" placeholder="React, Node.js, MongoDB" value={jobForm.skills} onChange={e => setJobForm({ ...jobForm, skills: e.target.value })} /></div>
                  <div className="col-span-2"><label className="label">Job Description *</label><textarea id="job-description" className="input min-h-[100px] resize-none" placeholder="Describe the role, responsibilities..." value={jobForm.description} onChange={e => setJobForm({ ...jobForm, description: e.target.value })} /></div>
                  <div className="col-span-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" id="job-remote" checked={jobForm.isRemote} onChange={e => setJobForm({ ...jobForm, isRemote: e.target.checked })} className="accent-primary-500" />
                      <span className="text-gray-300 text-sm">🌐 Work from Home / Remote</span>
                    </label>
                  </div>
                </div>
                <button onClick={postJob} className="btn-primary w-full justify-center mt-4" id="post-job-submit">Post Job (–1 Credit)</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── Interviews ───────────────────────────────────── */}
      {activeTab === 'interviews' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">Online Interview Scheduler</h2>
          <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-sm text-gray-300">
            <p className="font-semibold text-white mb-1">🎥 Powered by Jitsi Meet (integrated)</p>
            Each interview generates a unique encrypted room. Candidate receives link via chat/email. Join from any device — no installation required.
          </div>

          {/* Schedule form */}
          <div className="card border border-white/20">
            <h3 className="text-white font-semibold mb-3">Schedule New Interview</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2"><label className="label">Candidate Name</label><input className="input text-sm" placeholder="e.g. Aarav Singh" value={interviewForm.candidateName} onChange={e => setInterviewForm({...interviewForm, candidateName: e.target.value})} id="int-candidate" /></div>
              <div><label className="label">Date</label><input type="date" className="input text-sm" value={interviewForm.date} onChange={e => setInterviewForm({...interviewForm, date: e.target.value})} id="int-date" /></div>
              <div><label className="label">Time</label><input type="time" className="input text-sm" value={interviewForm.time} onChange={e => setInterviewForm({...interviewForm, time: e.target.value})} id="int-time" /></div>
              <div className="col-span-2"><label className="label">Interview Type</label>
                <select className="input text-sm" value={interviewForm.type} onChange={e => setInterviewForm({...interviewForm, type: e.target.value})} id="int-type">
                  {['Technical', 'HR Round', 'System Design', 'Case Study', 'Cultural Fit'].map(t => <option key={t} value={t} className="bg-gray-900">{t}</option>)}
                </select>
              </div>
            </div>
            <button onClick={scheduleInterview} className="btn-primary mt-3 text-sm" id="schedule-interview-btn">Schedule Interview & Generate Room</button>
          </div>

          {/* Interview list */}
          <div className="space-y-3">
            {interviews.map(int => (
              <div key={int.id} className="card border border-white/10">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="text-white font-semibold">{int.candidateName || int.interviewer}</p>
                    <p className="text-gray-400 text-sm">{int.type} · {int.scheduledAt} · {int.duration}</p>
                    <p className="text-gray-500 text-xs font-mono">Room: {int.roomId}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`badge ${int.status === 'scheduled' ? 'badge-blue' : int.status === 'completed' ? 'badge-green' : 'badge-yellow'}`}>{int.status}</span>
                    {int.status === 'scheduled' && (
                      <button
                        onClick={() => window.open(`https://meet.jit.si/${int.roomId}`, '_blank')}
                        className="btn-primary text-xs px-3 py-1.5"
                        id={`join-${int.id}`}
                      >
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
        </div>
      )}

      {/* ── Assignments ───────────────────────────────────── */}
      {activeTab === 'assignments' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">Assignment Management</h2>

          {/* Send assignment form */}
          <div className="card border border-white/20">
            <h3 className="text-white font-semibold mb-3">Send New Assignment</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div><label className="label">Candidate Name</label><input className="input text-sm" placeholder="e.g. Aarav Singh" value={assignmentForm.candidateName} onChange={e => setAssignmentForm({...assignmentForm, candidateName: e.target.value})} id="asgn-candidate" /></div>
              <div><label className="label">Assignment Title</label><input className="input text-sm" placeholder="e.g. Build a REST API" value={assignmentForm.title} onChange={e => setAssignmentForm({...assignmentForm, title: e.target.value})} id="asgn-title" /></div>
              <div className="md:col-span-2"><label className="label">Description</label><textarea className="input text-sm resize-none min-h-[80px]" placeholder="Detailed assignment instructions..." value={assignmentForm.description} onChange={e => setAssignmentForm({...assignmentForm, description: e.target.value})} id="asgn-desc" /></div>
              <div><label className="label">Deadline</label><input type="date" className="input text-sm" value={assignmentForm.deadline} onChange={e => setAssignmentForm({...assignmentForm, deadline: e.target.value})} id="asgn-deadline" /></div>
            </div>
            <button onClick={sendAssignment} className="btn-primary mt-3 text-sm" id="send-assignment-btn">📤 Send Assignment</button>
          </div>

          {/* Assignment list */}
          <div className="space-y-3">
            {sentAssignments.map(a => (
              <div key={a.id} className="card border border-white/10">
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div className="flex-1">
                    <p className="text-white font-semibold">{a.title}</p>
                    <p className="text-gray-400 text-sm">👤 {a.candidateName || 'Aarav Singh'} · Deadline: {a.deadline}</p>
                    <p className="text-gray-500 text-xs mt-1">{a.description?.slice(0, 100)}...</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`badge ${a.status === 'submitted' ? 'badge-blue' : a.status === 'pending' ? 'badge-yellow' : 'badge-green'}`}>{a.status}</span>
                    {a.status === 'submitted' && (
                      <div className="flex gap-2">
                        <button onClick={() => toast.success('Assignment accepted!')} className="btn-accent text-xs px-2 py-1">✓ Accept</button>
                        <button onClick={() => toast.error('Assignment rejected')} className="btn-danger text-xs px-2 py-1">✗ Reject</button>
                      </div>
                    )}
                  </div>
                </div>
                {a.submittedAt && <p className="text-gray-500 text-xs mt-2">Submitted: {a.submittedAt}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Credits & Plans ───────────────────────────────── */}
      {activeTab === 'credits' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">Credits & Company Plans</h2>

          {/* Company plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.values(COMPANY_PLANS).map(plan => (
              <div key={plan.name} className={`card flex flex-col ${plan.name === 'Pro' ? 'border-indigo-500/50' : plan.name === 'Enterprise' ? 'border-emerald-500/50' : 'border-white/10'}`}>
                {plan.tag && <span className="badge badge-green mb-2 self-start">{plan.tag}</span>}
                <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
                <p className="text-2xl font-extrabold mb-0.5" style={{ color: plan.color }}>
                  {plan.price === 0 ? 'Free' : `₹${plan.price.toLocaleString('en-IN')}`}
                </p>
                <p className="text-gray-400 text-xs mb-3">{plan.period}</p>
                <ul className="space-y-1.5 mb-4 flex-1">
                  {plan.features.map(f => <li key={f} className="text-gray-300 text-sm flex items-center gap-2"><span className="text-accent-400">✓</span>{f}</li>)}
                </ul>
                <button
                  onClick={() => { addItem({ id: plan.name.toLowerCase(), name: `${plan.name} Plan`, price: plan.price, type: 'subscription' }); }}
                  className={`w-full justify-center text-sm font-semibold py-2.5 rounded-xl transition-all ${plan.price === 0 ? 'btn-secondary' : 'btn-primary'}`}
                  id={`buy-plan-${plan.name.toLowerCase()}`}
                  disabled={plan.price === 0}
                >
                  {plan.price === 0 ? 'Current Plan' : 'Upgrade Now →'}
                </button>
              </div>
            ))}
          </div>

          {/* Posting credits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { ...PRODUCTS.credits_5, features: ['5 job postings', 'AI match scores', '30-day listing'] },
              { ...PRODUCTS.credits_20, features: ['20 job postings', 'Featured boost', 'Priority support'], tag: 'Best Value' },
            ].map(p => (
              <div key={p.id} className={`card flex flex-col ${p.tag ? 'border-accent-500/50' : 'border-white/10'}`}>
                {p.tag && <span className="badge badge-green mb-2 self-start">{p.tag}</span>}
                <h3 className="text-white font-bold">{p.name}</h3>
                <p className="text-accent-400 text-xl font-bold">₹{p.price.toLocaleString('en-IN')}</p>
                <ul className="mt-2 space-y-1 mb-4 flex-1">{p.features.map(f => <li key={f} className="text-gray-300 text-xs flex items-center gap-1"><span className="text-accent-400">✓</span>{f}</li>)}</ul>
                <button onClick={() => addItem(PRODUCTS[p.id])} className="btn-accent text-sm w-full justify-center" id={`buy-credits-${p.id}`}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Reviews & CRM ────────────────────────────────── */}
      {activeTab === 'crm' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">Reviews & CRM</h2>
          <div className="card">
            <h3 className="text-white font-semibold mb-3">⭐ Company Rating</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-5xl font-extrabold text-white">4.6</div>
              <div>
                <div className="flex text-yellow-400 text-xl">★★★★★</div>
                <p className="text-gray-400 text-sm">Based on 203 reviews from CareerConnect candidates</p>
                <p className="text-green-400 text-xs">↑ +0.1 from last month</p>
              </div>
            </div>
            <div className="space-y-2">
              {[['Work Culture', 4.7], ['Stipend/Salary', 4.2], ['Growth Opportunity', 4.8], ['Interview Process', 4.5], ['Management', 4.3]].map(([cat, r]) => (
                <div key={cat} className="flex items-center gap-2">
                  <span className="text-gray-400 text-xs w-36">{cat}</span>
                  <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full" style={{ width: `${(r / 5) * 100}%` }} />
                  </div>
                  <span className="text-white text-xs w-5">{r}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-white font-semibold mb-3">Recent Reviews</h3>
            <div className="space-y-3">
              {['Vivek J.', 'Sakshi V.', 'Aarav S.'].map((name, i) => (
                <div key={i} className="p-3 bg-white/5 rounded-xl">
                  <div className="flex gap-2 mb-1">
                    <span className="text-yellow-400">{'★'.repeat(5 - i)}</span>
                    <span className="text-gray-400 text-xs">{name}</span>
                    {i === 0 && <span className="badge badge-purple text-xs">Anonymous</span>}
                  </div>
                  <p className="text-gray-300 text-sm">"{['Amazing work culture! Got PPO. Highly recommend.', 'Good learning but workload was heavy.', 'Best internship. Projects accelerated my career.'][i]}"</p>
                  <button onClick={() => toast.success('Reply sent!')} className="mt-2 text-xs text-primary-400 hover:underline">Reply as Employer →</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Referrals ────────────────────────────────────── */}
      {activeTab === 'referral' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">Company Referral Program</h2>
          <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl text-sm text-gray-300">
            <p className="font-semibold text-white mb-1">🔗 How it works</p>
            Refer another company to CareerConnect. When they register and post their first job, you earn <strong className="text-accent-400">1 free job posting credit</strong> (max 5 credits/month). Candidates earn ₹500 per successful referral.
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-white font-semibold mb-4">Company Referral Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Companies Referred', value: 8, icon: '🏢' },
                  { label: 'Registered', value: 3, icon: '✅' },
                  { label: 'Credits Earned', value: 3, icon: '🎯' },
                  { label: 'This Month', value: 1, icon: '📅' },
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
              <h3 className="text-white font-semibold mb-3">Your Referral Links</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 text-xs mb-1">For Companies</p>
                  <div className="flex gap-2">
                    <input className="input flex-1 text-sm" value={EMPLOYER_DATA.referrals.link} readOnly />
                    <button onClick={() => { navigator.clipboard.writeText(EMPLOYER_DATA.referrals.link); toast.success('Company referral link copied!'); }} className="btn-primary text-sm px-3">Copy</button>
                  </div>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">For Candidates (earn ₹500/hire)</p>
                  <div className="flex gap-2">
                    <input className="input flex-1 text-sm" value="https://careerconnect.io/r/CAND-XYZ789" readOnly />
                    <button onClick={() => { navigator.clipboard.writeText('https://careerconnect.io/r/CAND-XYZ789'); toast.success('Candidate referral link copied!'); }} className="btn-secondary text-sm px-3">Copy</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Company Profile ──────────────────────────────── */}
      {activeTab === 'profile' && (
        <div className="animate-fade-in space-y-5">
          <h2 className="text-xl font-bold text-white">Company Profile & Verification</h2>
          <div className="card">
            <h3 className="text-white font-semibold mb-3">🏅 Verification Badges</h3>
            <p className="text-gray-400 text-sm mb-4">Verified companies get 3x more applications. Candidates check these badges before applying.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.entries(verification).map(([field, verified]) => (
                <div key={field} className={`p-3 rounded-xl border text-center transition-all ${verified ? 'border-green-500/40 bg-green-500/10' : 'border-white/10 bg-white/5'}`}>
                  <p className="text-2xl mb-1">{field === 'email' ? '✉️' : field === 'phone' ? '📱' : field === 'website' ? '🌐' : '💼'}</p>
                  <p className="text-white text-sm font-medium capitalize">{field} {field === 'social' ? 'Profile' : ''}</p>
                  {verified ? (
                    <span className="badge badge-green text-xs mt-1">Verified ✓</span>
                  ) : (
                    <button onClick={() => verifyField(field)} className="btn-accent text-xs px-2 py-1 mt-1" id={`verify-${field}`}>Verify</button>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="text-white font-semibold mb-3">Company Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { label: 'Company Name', value: user?.company || 'TechCorp Solutions' },
                { label: 'Industry', value: 'Information Technology' },
                { label: 'Company Size', value: '201–500 employees' },
                { label: 'Founded', value: '2015' },
                { label: 'Website', value: 'www.techcorp.io' },
                { label: 'LinkedIn', value: 'linkedin.com/company/techcorp' },
                { label: 'Location', value: 'Bangalore, Karnataka' },
                { label: 'CIN', value: 'U72900KA2015PTC123456' },
              ].map(item => (
                <div key={item.label} className="p-3 bg-white/5 rounded-xl">
                  <p className="text-gray-400 text-xs">{item.label}</p>
                  <p className="text-white font-medium text-sm">{item.value}</p>
                </div>
              ))}
            </div>
            <button onClick={() => toast.success('Profile updated!')} className="btn-primary mt-4 text-sm" id="update-profile-btn">Save Profile</button>
          </div>
        </div>
      )}

      {/* Hire Certificate Modal */}
      {hireModal && (
        <HireCertificateModal
          candidate={hireModal.candidate}
          job={hireModal.job}
          onClose={() => setHireModal(null)}
          onHireComplete={() => handleHireComplete(hireModal.job._id, hireModal.candidate)}
        />
      )}

      {/* Chat FAB */}
      <ChatFAB />
    </div>
  );
}
