import { useState, useCallback } from 'react';
import { MOCK_COMPANIES } from '../data/mockData.js';
import toast from 'react-hot-toast';

// ── CRM Phase definitions ────────────────────────────────────
const PHASES = [
  {
    id: 'selection',
    label: 'Customer Selection',
    icon: '🎯',
    color: '#6366f1',
    bg: 'bg-indigo-500/10 border-indigo-500/30',
    desc: 'Companies identified as potential partners via research, LinkedIn, referrals.',
  },
  {
    id: 'acquisition',
    label: 'Customer Acquisition',
    icon: '📨',
    color: '#f59e0b',
    bg: 'bg-amber-500/10 border-amber-500/30',
    desc: 'Companies we have approached via invitation. Moving them to register & post.',
  },
  {
    id: 'retention',
    label: 'Customer Retention',
    icon: '🤝',
    color: '#10b981',
    bg: 'bg-emerald-500/10 border-emerald-500/30',
    desc: 'Registered companies posting jobs. Focus: keep them engaged and posting.',
  },
  {
    id: 'extension',
    label: 'Customer Extension',
    icon: '🚀',
    color: '#ec4899',
    bg: 'bg-pink-500/10 border-pink-500/30',
    desc: 'High-value accounts on enterprise plans. Cross-sell, up-sell, referral programs.',
  },
];

// ── Acquisition Stepper Modal ────────────────────────────────
function AcquisitionModal({ company, onClose, onComplete }) {
  const [step, setStep] = useState(company.acquisitionStep || 1);
  const [notes, setNotes] = useState(company.notes || '');
  const [completedSteps, setCompletedSteps] = useState(
    Array.from({ length: company.acquisitionStep || 1 }, (_, i) => i)
  );

  const STEPS = [
    { label: 'Initial Contact', icon: '📧', desc: 'Send initial outreach email introducing CareerConnect and its value proposition.' },
    { label: 'Invitation Viewed', icon: '👁️', desc: 'Confirm company has received and viewed the invitation. Follow up if needed.' },
    { label: 'Negotiation', icon: '💬', desc: 'Discuss pricing, plan features, and any custom requirements. Add notes below.' },
    { label: 'Contract Signed', icon: '✍️', desc: 'Company agrees to terms. Digital agreement sent via DocuSign (mock).' },
    { label: 'Onboarding', icon: '🎉', desc: 'Company receives login credentials, tutorial, and dedicated account manager contact.' },
  ];

  const markStep = (idx) => {
    if (!completedSteps.includes(idx - 1) && idx > 0) { toast.error('Complete the previous step first'); return; }
    setCompletedSteps(prev => [...new Set([...prev, idx])]);
    setStep(idx + 1);
    toast.success(`Step ${idx + 1} marked complete!`);
  };

  const handleComplete = () => {
    if (completedSteps.length < 5) { toast.error('Complete all 5 steps to onboard company'); return; }
    onComplete(company.id);
    toast.success(`${company.name} moved to Retention phase! Account created.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl card border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white">Company Acquisition Process</h2>
            <p className="text-gray-400 text-sm">{company.name} · {company.industry}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
        </div>

        {/* Company info bar */}
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl mb-5">
          <div className="text-3xl">{company.logo}</div>
          <div className="flex-1">
            <p className="text-white font-semibold">{company.name}</p>
            <p className="text-gray-400 text-sm">{company.contact} · {company.email}</p>
          </div>
          <span className="badge badge-blue">{company.location}</span>
        </div>

        {/* Step tracker */}
        <div className="space-y-3 mb-5">
          {STEPS.map((s, i) => {
            const done = completedSteps.includes(i);
            const current = step === i + 1 && !done;
            return (
              <div key={i} className={`p-4 rounded-xl border transition-all ${done ? 'border-green-500/40 bg-green-500/8' : current ? 'border-indigo-500/50 bg-indigo-500/10' : 'border-white/10 bg-white/3 opacity-60'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${done ? 'bg-green-500 text-white' : current ? 'bg-indigo-600 text-white' : 'bg-white/10 text-gray-400'}`}>
                    {done ? '✓' : i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="mr-1">{s.icon}</span>
                      <p className="text-white font-medium text-sm">{s.label}</p>
                      {done && <span className="badge badge-green text-xs">Done</span>}
                      {current && <span className="badge bg-indigo-500/20 text-indigo-400 text-xs">Current</span>}
                    </div>
                    <p className="text-gray-400 text-xs mt-0.5">{s.desc}</p>
                  </div>
                  {(current || (done && i === step - 2)) && !done && (
                    <button onClick={() => markStep(i)} className="btn-accent text-xs px-3 py-1.5" id={`step-${i}-done`}>
                      Mark Done ✓
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Notes */}
        <div className="mb-4">
          <label className="label">Negotiation Notes</label>
          <textarea
            className="input min-h-[80px] resize-none text-sm"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Add notes about pricing discussion, special requirements, discount offered, etc."
            id="acquisition-notes"
          />
        </div>

        <div className="flex gap-3">
          {completedSteps.length >= 5 ? (
            <button onClick={handleComplete} className="btn-accent flex-1 justify-center" id="complete-acquisition-btn">
              🎉 Complete Onboarding – Move to Retention
            </button>
          ) : (
            <p className="text-gray-400 text-sm flex-1">Complete all 5 steps to move company to Retention phase.</p>
          )}
          <button onClick={onClose} className="btn-secondary">Close</button>
        </div>
      </div>
    </div>
  );
}

// ── Company Detail Modal ─────────────────────────────────────
function CompanyDetailModal({ company, onClose, onMovePhase }) {
  const phaseIdx = PHASES.findIndex(p => p.id === company.phase);
  const nextPhase = PHASES[phaseIdx + 1];
  const [showAcquisition, setShowAcquisition] = useState(false);

  const handleMoveNext = () => {
    if (company.phase === 'acquisition') { setShowAcquisition(true); return; }
    onMovePhase(company.id, nextPhase.id);
    toast.success(`${company.name} moved to ${nextPhase.label}!`);
    onClose();
  };

  if (showAcquisition) {
    return <AcquisitionModal company={company} onClose={() => setShowAcquisition(false)} onComplete={id => { onMovePhase(id, 'retention'); onClose(); }} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg card border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Company Profile</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="text-5xl">{company.logo}</div>
          <div>
            <h3 className="text-white font-bold text-lg">{company.name}</h3>
            <p className="text-gray-400 text-sm">{company.industry} · {company.location}</p>
            <p className="text-gray-400 text-sm">Size: {company.size}</p>
          </div>
          <span className={`ml-auto badge ${PHASES.find(p => p.id === company.phase)?.id === 'retention' ? 'badge-green' : 'badge-blue'}`}>
            {PHASES.find(p => p.id === company.phase)?.label}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 bg-white/5 rounded-xl">
            <p className="text-gray-400 text-xs">Contact Person</p>
            <p className="text-white font-medium">{company.contact}</p>
          </div>
          <div className="p-3 bg-white/5 rounded-xl">
            <p className="text-gray-400 text-xs">Email</p>
            <p className="text-white font-medium text-sm">{company.email}</p>
          </div>
          {company.hiresCount !== undefined && (
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Total Hires</p>
              <p className="text-white font-bold">{company.hiresCount}</p>
            </div>
          )}
          {company.postsThisMonth !== undefined && (
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Posts This Month</p>
              <p className={`font-bold ${company.postsThisMonth === 0 ? 'text-red-400' : 'text-white'}`}>{company.postsThisMonth}</p>
            </div>
          )}
          {company.planType && (
            <div className="p-3 bg-white/5 rounded-xl col-span-2">
              <p className="text-gray-400 text-xs">Subscription Plan</p>
              <p className="text-accent-400 font-bold">{company.planType}</p>
            </div>
          )}
        </div>

        <div className="p-3 bg-white/5 rounded-xl mb-4">
          <p className="text-gray-400 text-xs mb-1">Notes</p>
          <p className="text-gray-300 text-sm">{company.notes}</p>
        </div>

        {company.phase === 'retention' && company.postsThisMonth === 0 && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl mb-4">
            <p className="text-red-400 text-sm font-semibold">⚠️ At Risk: No job posts in 35+ days</p>
            <p className="text-gray-400 text-xs">Recommended action: Schedule retention call, offer posting credits or discount.</p>
          </div>
        )}

        <div className="flex gap-3">
          {nextPhase && (
            <button onClick={handleMoveNext} className="btn-primary flex-1 justify-center text-sm" id={`move-${company.id}`}>
              Move to {nextPhase.label} →
            </button>
          )}
          <button onClick={onClose} className="btn-secondary text-sm">Close</button>
        </div>
      </div>
    </div>
  );
}

// ── Company Card ─────────────────────────────────────────────
function CompanyCard({ company, onClick }) {
  const phase = PHASES.find(p => p.id === company.phase);
  return (
    <div
      className="card border border-white/10 hover:border-indigo-500/30 hover:-translate-y-0.5 transition-all cursor-pointer group mb-3"
      onClick={onClick}
      id={`company-card-${company.id}`}
    >
      <div className="flex items-start gap-3">
        <div className="text-2xl flex-shrink-0">{company.logo}</div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm group-hover:text-indigo-300 transition-colors truncate">{company.name}</p>
          <p className="text-gray-400 text-xs">{company.contact}</p>
          <p className="text-gray-500 text-xs">{company.industry} · {company.location}</p>
          {company.subStatus && (
            <span className={`badge mt-1.5 text-xs ${company.subStatus.includes('At Risk') ? 'badge-red' : company.subStatus.includes('Active') ? 'badge-green' : 'badge-yellow'}`}>
              {company.subStatus}
            </span>
          )}
          {company.planType && <span className="badge badge-purple mt-1.5 text-xs ml-1">{company.planType}</span>}
        </div>
        <div className="text-gray-400 text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</div>
      </div>
      {company.phase === 'retention' && company.postsThisMonth === 0 && (
        <div className="mt-2 text-xs text-red-400 flex items-center gap-1">⚠️ No posts in 35 days</div>
      )}
      {company.hiresCount > 0 && (
        <div className="mt-2 text-xs text-gray-500">{company.hiresCount} hires · {company.postsThisMonth || 0} posts this month</div>
      )}
    </div>
  );
}

// ── Main Kanban Board ─────────────────────────────────────────
export default function CompanyKanban() {
  const [companies, setCompanies] = useState(MOCK_COMPANIES);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCompany, setNewCompany] = useState({ name: '', contact: '', email: '', location: '', industry: '', notes: '' });
  const [dragOver, setDragOver] = useState(null);
  const [dragging, setDragging] = useState(null);

  const byPhase = (phase) => companies.filter(c => c.phase === phase);

  const handleMovePhase = useCallback((companyId, newPhase) => {
    setCompanies(prev => prev.map(c => c.id === companyId ? { ...c, phase: newPhase, subStatus: newPhase === 'retention' ? 'Active' : undefined } : c));
  }, []);

  const handleAddCompany = () => {
    if (!newCompany.name || !newCompany.contact || !newCompany.email) { toast.error('Name, contact, and email required'); return; }
    const id = `c${Date.now()}`;
    setCompanies(prev => [...prev, { ...newCompany, id, logo: '🏢', phase: 'selection', addedOn: new Date().toISOString().split('T')[0], size: 'Unknown' }]);
    setNewCompany({ name: '', contact: '', email: '', location: '', industry: '', notes: '' });
    setShowAddForm(false);
    toast.success(`${newCompany.name} added to Selection phase!`);
  };

  // HTML5 drag and drop
  const handleDragStart = (e, company) => {
    setDragging(company);
    e.dataTransfer.effectAllowed = 'move';
  };
  const handleDrop = (e, phase) => {
    e.preventDefault();
    if (dragging && dragging.phase !== phase) {
      handleMovePhase(dragging.id, phase);
      toast.success(`${dragging.name} moved to ${PHASES.find(p => p.id === phase)?.label}!`);
    }
    setDragOver(null);
    setDragging(null);
  };

  return (
    <div className="animate-fade-in">
      {/* CRM explanation */}
      <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl mb-6 text-sm text-gray-300">
        <p className="text-white font-bold mb-1">🎯 CRM Company Lifecycle Management</p>
        <p>This board manages companies through the 4 CRM phases: <strong className="text-indigo-400">Customer Selection → Acquisition → Retention → Extension</strong>. Drag cards between phases or click to view/progress the company through the pipeline.</p>
      </div>

      {/* Add company + stats */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div className="flex gap-4">
          {PHASES.map(p => (
            <div key={p.id} className="text-center">
              <p className="text-xl font-bold text-white">{byPhase(p.id).length}</p>
              <p className="text-gray-400 text-xs">{p.icon} {p.label.split(' ').pop()}</p>
            </div>
          ))}
        </div>
        <button onClick={() => setShowAddForm(!showAddForm)} className="btn-primary text-sm" id="add-company-btn">
          + Add Company to Pipeline
        </button>
      </div>

      {/* Add company form */}
      {showAddForm && (
        <div className="card border border-indigo-500/30 mb-4 animate-fade-in">
          <h3 className="text-white font-semibold mb-3">Add New Company to Selection</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <input className="input text-sm" placeholder="Company Name *" value={newCompany.name} onChange={e => setNewCompany({...newCompany, name: e.target.value})} id="new-co-name" />
            <input className="input text-sm" placeholder="Contact Person *" value={newCompany.contact} onChange={e => setNewCompany({...newCompany, contact: e.target.value})} id="new-co-contact" />
            <input className="input text-sm" placeholder="Email *" value={newCompany.email} onChange={e => setNewCompany({...newCompany, email: e.target.value})} id="new-co-email" />
            <input className="input text-sm" placeholder="Location (e.g. Bangalore)" value={newCompany.location} onChange={e => setNewCompany({...newCompany, location: e.target.value})} id="new-co-location" />
            <input className="input text-sm" placeholder="Industry" value={newCompany.industry} onChange={e => setNewCompany({...newCompany, industry: e.target.value})} id="new-co-industry" />
            <input className="input text-sm" placeholder="Initial Notes" value={newCompany.notes} onChange={e => setNewCompany({...newCompany, notes: e.target.value})} id="new-co-notes" />
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={handleAddCompany} className="btn-primary text-sm">Add to Pipeline</button>
            <button onClick={() => setShowAddForm(false)} className="btn-secondary text-sm">Cancel</button>
          </div>
        </div>
      )}

      {/* Kanban columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {PHASES.map(phase => (
          <div
            key={phase.id}
            className={`rounded-2xl border p-3 min-h-[400px] transition-all ${dragOver === phase.id ? 'border-indigo-400/60 bg-indigo-500/10' : phase.bg}`}
            onDragOver={e => { e.preventDefault(); setDragOver(phase.id); }}
            onDragLeave={() => setDragOver(null)}
            onDrop={e => handleDrop(e, phase.id)}
          >
            {/* Column header */}
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{phase.icon}</span>
                <h3 className="text-white font-bold text-sm">{phase.label}</h3>
                <span className="ml-auto badge badge-blue text-xs">{byPhase(phase.id).length}</span>
              </div>
              <p className="text-gray-500 text-xs leading-tight">{phase.desc}</p>
            </div>

            {/* Cards */}
            {byPhase(phase.id).map(company => (
              <div
                key={company.id}
                draggable
                onDragStart={e => handleDragStart(e, company)}
              >
                <CompanyCard
                  company={company}
                  onClick={() => setSelectedCompany(company)}
                />
              </div>
            ))}

            {byPhase(phase.id).length === 0 && (
              <div className="text-center py-8 text-gray-600 text-sm">
                <p className="text-2xl mb-1">📭</p>
                <p>Drop companies here or click "Add Company"</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Company detail modal */}
      {selectedCompany && (
        <CompanyDetailModal
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
          onMovePhase={(id, phase) => { handleMovePhase(id, phase); setSelectedCompany(null); }}
        />
      )}
    </div>
  );
}
