import { useState } from 'react';
import { MOCK_CAMPAIGNS } from '../data/mockData.js';
import toast from 'react-hot-toast';

const STATUS_STYLES = {
  active: 'badge-green',
  ended: 'badge bg-gray-500/20 text-gray-400',
  draft: 'badge-yellow',
};

const TYPE_STYLES = {
  marketing: 'badge-blue',
  sales: 'badge-purple',
};

const EMPTY_FORM = {
  name: '', description: '', type: 'marketing', target: 'candidates',
  startDate: '', endDate: '', budget: '',
};

export default function CampaignManager() {
  const [campaigns, setCampaigns] = useState(MOCK_CAMPAIGNS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [filter, setFilter] = useState('all');

  const filtered = campaigns.filter(c => filter === 'all' || c.status === filter || c.type === filter);

  const handleCreate = () => {
    if (!form.name || !form.startDate || !form.endDate) { toast.error('Name and dates are required'); return; }
    const newCamp = {
      id: `camp${Date.now()}`,
      ...form,
      budget: form.budget ? `₹${parseInt(form.budget).toLocaleString('en-IN')}` : '₹0',
      status: 'draft',
      impressions: 0, clicks: 0, conversions: 0, ctr: '—', cvr: '—',
    };
    setCampaigns(prev => [newCamp, ...prev]);
    setForm(EMPTY_FORM);
    setShowForm(false);
    toast.success(`Campaign "${newCamp.name}" created in Draft!`);
  };

  const activateCampaign = (id) => {
    setCampaigns(prev => prev.map(c => c.id === id ? {
      ...c, status: 'active',
      // mock metrics on activation
      impressions: Math.floor(Math.random() * 5_00_000) + 50_000,
      clicks: Math.floor(Math.random() * 30_000) + 5_000,
      conversions: Math.floor(Math.random() * 3_000) + 500,
      ctr: (Math.random() * 5 + 3).toFixed(1) + '%',
      cvr: (Math.random() * 10 + 5).toFixed(1) + '%',
    } : c));
    toast.success('Campaign activated! Mock metrics generated.');
  };

  const endCampaign = (id) => {
    setCampaigns(prev => prev.map(c => c.id === id ? { ...c, status: 'ended' } : c));
    toast.success('Campaign ended.');
  };

  const totalImpressions = campaigns.filter(c => c.status === 'active').reduce((s, c) => s + (c.impressions || 0), 0);
  const totalConversions = campaigns.filter(c => c.status === 'active').reduce((s, c) => s + (c.conversions || 0), 0);

  return (
    <div className="animate-fade-in">
      {/* Explanation */}
      <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl mb-6 text-sm text-gray-300">
        <p className="text-white font-bold mb-1">📣 Campaign Management – CRM Marketing Automation</p>
        <p>Manage marketing campaigns (awareness, acquisition) and sales campaigns (promotions, discounts). Track real-time performance metrics. Each campaign targets candidates, companies, or both.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Active Campaigns', value: campaigns.filter(c => c.status === 'active').length, icon: '🚀' },
          { label: 'Total Impressions', value: totalImpressions.toLocaleString('en-IN'), icon: '👁️' },
          { label: 'Total Conversions', value: totalConversions.toLocaleString('en-IN'), icon: '🎯' },
          { label: 'Draft Campaigns', value: campaigns.filter(c => c.status === 'draft').length, icon: '📝' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className="text-xl font-bold text-white">{s.value}</p>
            <p className="text-gray-400 text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filter + Create */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div className="flex gap-2 flex-wrap">
          {['all', 'active', 'draft', 'ended', 'marketing', 'sales'].map(f => (
            <button key={f} onClick={() => setFilter(f)} id={`filter-${f}`}
              className={`text-xs px-3 py-1.5 rounded-lg capitalize transition-colors ${filter === f ? 'bg-primary-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>
              {f}
            </button>
          ))}
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm" id="create-campaign-btn">
          + Create Campaign
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <div className="card border border-purple-500/30 mb-4 animate-fade-in">
          <h3 className="text-white font-semibold mb-3">New Campaign</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="md:col-span-2">
              <input className="input text-sm" placeholder="Campaign Name (e.g. Freshers Special – July 2024) *" value={form.name} onChange={e => setForm({...form, name: e.target.value})} id="camp-name" />
            </div>
            <div className="md:col-span-2">
              <textarea className="input text-sm resize-none min-h-[80px]" placeholder="Description – what is this campaign about?" value={form.description} onChange={e => setForm({...form, description: e.target.value})} id="camp-desc" />
            </div>
            <div>
              <label className="label">Campaign Type</label>
              <select className="input text-sm" value={form.type} onChange={e => setForm({...form, type: e.target.value})} id="camp-type">
                <option value="marketing" className="bg-gray-900">Marketing</option>
                <option value="sales" className="bg-gray-900">Sales Promotion</option>
              </select>
            </div>
            <div>
              <label className="label">Target Audience</label>
              <select className="input text-sm" value={form.target} onChange={e => setForm({...form, target: e.target.value})} id="camp-target">
                <option value="candidates" className="bg-gray-900">Candidates</option>
                <option value="companies" className="bg-gray-900">Companies</option>
                <option value="both" className="bg-gray-900">Both</option>
              </select>
            </div>
            <div>
              <label className="label">Start Date *</label>
              <input type="date" className="input text-sm" value={form.startDate} onChange={e => setForm({...form, startDate: e.target.value})} id="camp-start" />
            </div>
            <div>
              <label className="label">End Date *</label>
              <input type="date" className="input text-sm" value={form.endDate} onChange={e => setForm({...form, endDate: e.target.value})} id="camp-end" />
            </div>
            <div>
              <label className="label">Budget (₹)</label>
              <input type="number" className="input text-sm" placeholder="e.g. 120000" value={form.budget} onChange={e => setForm({...form, budget: e.target.value})} id="camp-budget" />
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={handleCreate} className="btn-primary text-sm">Save as Draft</button>
            <button onClick={() => setShowForm(false)} className="btn-secondary text-sm">Cancel</button>
          </div>
        </div>
      )}

      {/* Campaign list */}
      <div className="space-y-4">
        {filtered.map(camp => (
          <div key={camp.id} className="card border border-white/10 hover:border-white/20 transition-all" id={`camp-${camp.id}`}>
            <div className="flex items-start gap-4 flex-wrap">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h3 className="text-white font-semibold">{camp.name}</h3>
                  <span className={`badge ${STATUS_STYLES[camp.status]}`}>{camp.status}</span>
                  <span className={`badge ${TYPE_STYLES[camp.type]}`}>{camp.type}</span>
                  <span className="badge bg-white/10 text-gray-300">👥 {camp.target}</span>
                </div>
                <p className="text-gray-400 text-sm mb-2">{camp.description}</p>
                <div className="flex gap-4 text-xs text-gray-500 flex-wrap">
                  <span>📅 {camp.startDate} → {camp.endDate}</span>
                  <span>💰 Budget: {camp.budget}</span>
                </div>
              </div>

              {/* Metrics */}
              {camp.status !== 'draft' && (
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: 'Impressions', value: camp.impressions?.toLocaleString('en-IN') || '—' },
                    { label: 'Clicks', value: camp.clicks?.toLocaleString('en-IN') || '—' },
                    { label: 'Conversions', value: camp.conversions?.toLocaleString('en-IN') || '—' },
                  ].map(m => (
                    <div key={m.label} className="p-2 bg-white/5 rounded-xl min-w-[70px]">
                      <p className="text-white font-bold text-sm">{m.value}</p>
                      <p className="text-gray-500 text-xs">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Extended metrics */}
            {camp.status === 'active' && (
              <div className="flex gap-4 mt-3 pt-3 border-t border-white/10 text-sm flex-wrap">
                <span className="text-green-400">CTR: <strong>{camp.ctr}</strong></span>
                <span className="text-accent-400">CVR: <strong>{camp.cvr}</strong></span>
                <span className="text-gray-400">ROAS: <strong>~4.8x</strong> (est.)</span>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 mt-3">
              {camp.status === 'draft' && (
                <button onClick={() => activateCampaign(camp.id)} className="btn-accent text-xs px-3 py-1.5" id={`activate-${camp.id}`}>
                  🚀 Activate
                </button>
              )}
              {camp.status === 'active' && (
                <button onClick={() => endCampaign(camp.id)} className="btn-secondary text-xs px-3 py-1.5" id={`end-${camp.id}`}>
                  ⏹ End Campaign
                </button>
              )}
              <button onClick={() => toast.success('Campaign report exported (mock)')} className="btn-secondary text-xs px-3 py-1.5">
                📊 Export Report
              </button>
              {camp.type === 'sales' && (
                <span className="text-xs text-gray-500 flex items-center">💡 Coupon code: <strong className="text-primary-400 ml-1">CC{camp.id.toUpperCase().slice(-6)}</strong></span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
