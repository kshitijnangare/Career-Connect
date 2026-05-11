import { useState } from 'react';
import { REVENUE_DATA, MARKETING_DATA, CRM_DATA, SECURITY_DATA, MOCK_JOBS } from '../../data/mockData.js';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import toast from 'react-hot-toast';
import CompanyKanban from '../../components/CompanyKanban.jsx';
import CampaignManager from '../../components/CampaignManager.jsx';

// ── Custom tooltip for charts ─────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass p-3 rounded-xl border border-white/20 text-sm">
        <p className="text-white font-semibold mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: ${p.value?.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ── Tab 1: Revenue Model ────────────────────────────────────
function RevenueTab() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="p-4 bg-primary-500/10 border border-primary-500/20 rounded-xl text-sm text-gray-300">
        <p className="text-white font-semibold mb-1">💡 Revenue Model Overview</p>
        CareerConnect operates a <strong className="text-primary-400">freemium multi-sided marketplace</strong> with 4 distinct revenue streams.
        The platform is free for job seekers (driving supply) while monetising demand from employers and engaged seekers.
        This two-sided market creates strong network effects.
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {REVENUE_DATA.kpis.map((kpi) => (
          <div key={kpi.label} className="card">
            <p className="text-gray-400 text-xs mb-1">{kpi.label}</p>
            <p className="text-2xl font-bold text-white">{kpi.value}</p>
            <p className={`text-xs font-semibold mt-1 ${kpi.positive ? 'text-green-400' : 'text-red-400'}`}>{kpi.change} vs last month</p>
          </div>
        ))}
      </div>

      {/* MRR Bar Chart */}
      <div className="card">
        <h3 className="text-white font-semibold mb-1">📈 Monthly Recurring Revenue (MRR) – 6 Month Trend</h3>
        <p className="text-gray-400 text-xs mb-4">Subscription revenue: Revenue Model 1 — recurring and predictable income from job seekers</p>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={REVENUE_DATA.mrr} margin={{ top: 5, right: 20, bottom: 5, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis dataKey="month" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#9ca3af', fontSize: '12px' }} />
            <Bar dataKey="subscriptions" name="Subscriptions" fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Bar dataKey="transactions" name="Transaction Fees" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="ads" name="Ads/Featured" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="affiliate" name="Affiliate" fill="#ec4899" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Revenue breakdown pie + table */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-white font-semibold mb-4">💰 Current Month Revenue Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={REVENUE_DATA.streams} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`} labelLine={{ stroke: '#ffffff40' }}>
                {REVENUE_DATA.streams.map((s) => (
                  <Cell key={s.name} fill={s.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} contentStyle={{ background: '#1f2937', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#9ca3af' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-white font-semibold mb-4">Revenue Streams Detail (June 2024)</h3>
          <div className="space-y-3">
            {REVENUE_DATA.streams.map((s) => (
              <div key={s.name} className="p-3 rounded-xl border border-white/10 hover:border-white/20 transition-colors group">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: s.color }} />
                    <span className="text-white font-medium text-sm">{s.name}</span>
                  </div>
                  <span className="text-white font-bold">₹{s.value.toLocaleString('en-IN')}</span>
                </div>
                <div className="h-1 bg-gray-700 rounded-full mb-1">
                  <div className="h-full rounded-full" style={{ width: `${(s.value / 2560000) * 100}%`, background: s.color }} />
                </div>
                <p className="text-gray-500 text-xs group-hover:text-gray-300 transition-colors">{s.description}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 mt-3 pt-3 flex justify-between font-bold">
            <span className="text-white">Total MRR (June)</span>
            <span className="text-accent-400 text-lg">₹25.6 Lakhs</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Tab 2: Marketing Strategy ───────────────────────────────
function MarketingTab() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="p-4 bg-accent-500/10 border border-accent-500/20 rounded-xl text-sm text-gray-300">
        <p className="text-white font-semibold mb-1">📣 Marketing Strategy Overview</p>
        CareerConnect uses a multi-channel digital marketing approach. Each channel is measured by its CAC (Customer Acquisition Cost), 
        LTV contribution, and conversion rate to ensure ROI-positive spending.
      </div>

      {/* Strategy 1: Referral */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center text-xl">🔗</div>
          <div>
            <h3 className="text-white font-semibold">1. Referral Marketing Program</h3>
            <p className="text-gray-400 text-xs">Invite a friend, both get $10 credit – viral growth loop</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          {[
            { label: 'Total Invites', value: MARKETING_DATA.referral.totalInvites.toLocaleString() },
            { label: 'Conversions', value: MARKETING_DATA.referral.conversions },
            { label: 'Conversion Rate', value: MARKETING_DATA.referral.conversionRate },
            { label: 'Revenue Generated', value: MARKETING_DATA.referral.revenueGenerated },
          ].map((s) => (
            <div key={s.label} className="p-3 bg-purple-500/10 rounded-xl text-center">
              <p className="text-purple-300 font-bold text-lg">{s.value}</p>
              <p className="text-gray-400 text-xs">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-xs bg-white/5 p-2 rounded-lg">
          <strong className="text-white">Why it works:</strong> Referral marketing has 3-5x higher conversion rates than paid ads. 
          Friends trust friends. CAC via referral = $5 vs Google Ads CAC = $18. This is by far our most efficient acquisition channel.
        </p>
      </div>

      {/* Strategy 2: Google Ads */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center text-xl">🔍</div>
          <div>
            <h3 className="text-white font-semibold">2. Google Ads – Search & Display</h3>
            <p className="text-gray-400 text-xs">Targeting high-intent keywords related to internships</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {['Keyword', 'Impressions', 'Clicks', 'CTR', 'CPC', 'Cost', 'Conversions'].map((h) => (
                  <th key={h} className="text-left text-gray-400 text-xs py-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MARKETING_DATA.googleAds.campaigns.map((c) => (
                <tr key={c.name} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4 text-white font-medium">{c.name}</td>
                  <td className="py-2 pr-4 text-gray-300">{c.impressions.toLocaleString()}</td>
                  <td className="py-2 pr-4 text-gray-300">{c.clicks.toLocaleString()}</td>
                  <td className="py-2 pr-4 text-green-400 font-semibold">{c.ctr}</td>
                  <td className="py-2 pr-4 text-gray-300">{c.cpc}</td>
                  <td className="py-2 pr-4 text-gray-300">{c.cost}</td>
                  <td className="py-2 text-accent-400 font-bold">{c.conversions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex gap-4 text-sm">
          <span>Total Spend: <strong className="text-white">{MARKETING_DATA.googleAds.totalSpend}</strong></span>
          <span>Total Conversions: <strong className="text-accent-400">{MARKETING_DATA.googleAds.totalConversions}</strong></span>
          <span>ROAS: <strong className="text-green-400">{MARKETING_DATA.googleAds.roas}</strong></span>
        </div>
      </div>

      {/* Strategy 3: Social Media */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-pink-500/20 rounded-xl flex items-center justify-center text-xl">📱</div>
          <div>
            <h3 className="text-white font-semibold">3. Social Media Marketing</h3>
            <p className="text-gray-400 text-xs">LinkedIn, Instagram, Twitter/X – organic + boosted content</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MARKETING_DATA.socialMedia.map((sm) => (
            <div key={sm.platform} className="p-3 bg-white/5 rounded-xl">
              <p className="text-white font-semibold mb-2">{sm.platform}</p>
              <div className="space-y-1.5 text-xs">
                {[['Followers', sm.followers.toLocaleString()], ['Monthly Reach', sm.reach], ['Engagement', sm.engagement], ['Leads Generated', sm.leads]].map(([k, v]) => (
                  <div key={k} className="flex justify-between"><span className="text-gray-400">{k}</span><span className="text-white font-medium">{v}</span></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strategy 4: Email */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center text-xl">📧</div>
          <div>
            <h3 className="text-white font-semibold">4. Email Marketing & Newsletter</h3>
            <p className="text-gray-400 text-xs">Weekly "Top Internships" newsletter + drip campaigns</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          {[
            { label: 'Subscribers', value: MARKETING_DATA.emailMarketing.subscribers.toLocaleString() },
            { label: 'Open Rate', value: MARKETING_DATA.emailMarketing.openRate, good: true },
            { label: 'Click Rate', value: MARKETING_DATA.emailMarketing.clickRate, good: true },
            { label: 'Unsubscribe Rate', value: MARKETING_DATA.emailMarketing.unsubscribeRate, good: false },
          ].map((s) => (
            <div key={s.label} className="p-3 bg-green-500/10 rounded-xl text-center">
              <p className={`font-bold text-lg ${s.good === true ? 'text-green-400' : s.good === false ? 'text-yellow-400' : 'text-white'}`}>{s.value}</p>
              <p className="text-gray-400 text-xs">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-xs">Industry benchmarks: Open rate 21%, Click rate 2.6%. <strong className="text-green-400">We significantly outperform industry averages</strong> due to highly relevant content.</p>
      </div>

      {/* Strategy 5: Content Marketing */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center text-xl">📝</div>
          <div>
            <h3 className="text-white font-semibold">5. Content Marketing & SEO Blog</h3>
            <p className="text-gray-400 text-xs">Career tips blog driving 40% of organic traffic</p>
          </div>
        </div>
        <div className="space-y-3">
          {MARKETING_DATA.contentMarketing.map((post) => (
            <div key={post.title} className="p-3 bg-white/5 rounded-xl flex items-center justify-between gap-4">
              <div>
                <p className="text-white text-sm font-medium">{post.title}</p>
                <span className="badge badge-blue mt-1">{post.category}</span>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-accent-400 font-bold">{post.views.toLocaleString()} views</p>
                <p className="text-gray-500 text-xs">{post.shares.toLocaleString()} shares</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-xs mt-3">
          <strong className="text-white">Why it works:</strong> Each blog post ranks for long-tail keywords (e.g. "how to get internship as a fresher"). 
          This generates free organic traffic indefinitely – SEO has a 12-36 month payback window but then compounds.
        </p>
      </div>
    </div>
  );
}

// ── Tab 3: CRM Strategy ─────────────────────────────────────
function CRMTab() {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const complaints = CRM_DATA.complaints;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-sm text-gray-300">
        <p className="text-white font-semibold mb-1">🎯 What is CRM? (Explanation for Viva)</p>
        CRM (Customer Relationship Management) is NOT just loyalty points. It is a systematic approach to collecting, analysing, and acting on 
        customer data to improve business decisions. Every review, complaint, and ticket generates data that drives our product roadmap.
      </div>

      {/* Complaint analytics */}
      <div className="card">
        <h3 className="text-white font-semibold mb-1">🚨 Complaint Analysis – Last 30 Days</h3>
        <p className="text-gray-400 text-xs mb-4">Total complaints received: <strong className="text-red-400">{complaints.total.toLocaleString()}</strong> — classified by category and prioritised for resolution</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Bar chart */}
          <div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={complaints.byCategory} layout="vertical" margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis type="number" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                <YAxis type="category" dataKey="category" width={130} tick={{ fill: '#9ca3af', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="count" name="Complaints" radius={[0, 4, 4, 0]}>
                  {complaints.byCategory.map((c) => <Cell key={c.category} fill={c.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category breakdown */}
          <div className="space-y-3">
            {complaints.byCategory.map((c) => (
              <div key={c.category} className="p-3 rounded-xl border" style={{ borderColor: `${c.color}30`, background: `${c.color}0A` }}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`status-${c.status}`}>{c.status.replace('_', ' ')}</span>
                  <span className="text-white text-sm font-semibold">{c.category}</span>
                  <span className="text-white font-bold ml-auto">{c.count} ({c.pct}%)</span>
                </div>
                <p className="text-gray-400 text-xs">✅ Action: {c.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Flagged issue card */}
      <div className="card border border-red-500/40 bg-red-500/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="text-2xl">🚨</div>
          <div>
            <p className="text-red-400 font-bold">FLAGGED: Payment Gateway Timeout</p>
            <p className="text-gray-400 text-sm">712 reports in 30 days – Critical priority</p>
          </div>
          <span className="ml-auto status-resolved">Resolved</span>
        </div>
        <p className="text-gray-300 text-sm mb-2">
          <strong>Root cause:</strong> Legacy Razorpay v1 API experiencing 4-8 second timeouts during peak traffic, causing payment failures but bank debits succeeding.
        </p>
        <p className="text-gray-300 text-sm">
          <strong>Action taken:</strong> Migrated to Razorpay v2 API with timeout handling, retry logic, and webhook confirmation. 
          Automated reconciliation system implemented. Issued full refunds to 712 affected users.
        </p>
      </div>

      {/* Sentiment analysis */}
      <div className="card">
        <h3 className="text-white font-semibold mb-3">😊 Sentiment Analysis – {complaints.sentiment.totalReviews.toLocaleString()} Reviews</h3>
        <p className="text-gray-400 text-xs mb-4">AI-powered NLP model classifies each review as positive, neutral, or negative. Negative reviews are auto-escalated to CRM team within 1 hour.</p>
        <div className="flex gap-4 flex-wrap mb-4">
          {[
            { label: 'Positive', value: complaints.sentiment.positive, color: 'text-green-400', bg: 'bg-green-500', emoji: '😊' },
            { label: 'Neutral', value: complaints.sentiment.neutral, color: 'text-gray-400', bg: 'bg-gray-500', emoji: '😐' },
            { label: 'Negative', value: complaints.sentiment.negative, color: 'text-red-400', bg: 'bg-red-500', emoji: '😤' },
          ].map((s) => (
            <div key={s.label} className="flex-1 text-center p-4 bg-white/5 rounded-xl">
              <p className="text-3xl mb-1">{s.emoji}</p>
              <p className={`text-3xl font-extrabold ${s.color}`}>{s.value}%</p>
              <p className="text-gray-400 text-sm">{s.label}</p>
              <div className="h-1.5 bg-gray-700 rounded-full mt-2 overflow-hidden">
                <div className={`h-full ${s.bg} rounded-full`} style={{ width: `${s.value}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-xs bg-white/5 p-3 rounded-xl">
          <strong className="text-white">How this drives improvement:</strong> Positive themes highlight what users love (match scores, featured listings). 
          Negative themes reveal pain points (payment issues, slow loading). We use this to prioritise engineering sprints each quarter.
        </p>
      </div>

      {/* Recent feedback table */}
      <div className="card">
        <h3 className="text-white font-semibold mb-3">📊 Recent Customer Feedback</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {['User', 'Rating', 'Comment', 'Sentiment', 'Date'].map((h) => (
                  <th key={h} className="text-left text-gray-400 text-xs py-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CRM_DATA.complaints.recentFeedback.map((f, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4 text-white font-medium">{f.user}</td>
                  <td className="py-2 pr-4 text-yellow-400">{'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}</td>
                  <td className="py-2 pr-4 text-gray-300 max-w-xs truncate">{f.comment}</td>
                  <td className="py-2 pr-4">
                    <span className={`badge ${f.sentiment === 'positive' ? 'badge-green' : f.sentiment === 'negative' ? 'badge-red' : 'badge-yellow'}`}>
                      {f.sentiment}
                    </span>
                  </td>
                  <td className="py-2 text-gray-500 text-xs">{f.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Employer ratings */}
      <div className="card">
        <h3 className="text-white font-semibold mb-3">🏢 Employer Rating System</h3>
        <p className="text-gray-400 text-xs mb-3">Job seekers rate employers after each application/interview. Aggregated ratings build trust and accountability on the platform.</p>
        <div className="space-y-3">
          {CRM_DATA.employerRatings.map((e) => (
            <div key={e.company} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600/30 to-accent-600/30 flex items-center justify-center text-sm font-bold text-white">
                {e.company[0]}
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{e.company}</p>
                <p className="text-gray-400 text-xs">{e.reviews} reviews</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span>
                  <span className="text-white font-bold">{e.rating}</span>
                </div>
                <p className={`text-xs ${e.trend.startsWith('+') ? 'text-green-400' : e.trend === '+0.0' ? 'text-gray-400' : 'text-red-400'}`}>
                  {e.trend.startsWith('+0.0') ? '→ stable' : e.trend} vs last month
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support ticket table */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-semibold">🎫 Support Ticket Dashboard</h3>
          <span className="badge badge-blue">{CRM_DATA.tickets.filter((t) => t.status !== 'resolved').length} open</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {['Ticket ID', 'User', 'Subject', 'Priority', 'Status', 'Action'].map((h) => (
                  <th key={h} className="text-left text-gray-400 text-xs py-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CRM_DATA.tickets.map((t) => (
                <tr key={t.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4 text-primary-400 font-mono text-xs">{t.id}</td>
                  <td className="py-2 pr-4 text-white">{t.user}</td>
                  <td className="py-2 pr-4 text-gray-300">{t.subject}</td>
                  <td className="py-2 pr-4">
                    <span className={`badge ${t.priority === 'high' ? 'badge-red' : 'badge-yellow'}`}>{t.priority}</span>
                  </td>
                  <td className="py-2 pr-4">
                    <span className={`status-${t.status}`}>{t.status.replace('_', ' ')}</span>
                  </td>
                  <td className="py-2">
                    <button
                      onClick={() => toast.success(`Ticket ${t.id} resolved!`)}
                      className="btn-accent text-xs px-2 py-1"
                      id={`resolve-${t.id}`}
                    >
                      Resolve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CRM Feedback loop explanation */}
      <div className="card border border-primary-500/20 bg-primary-900/10">
        <h3 className="text-white font-semibold mb-3">🔄 How CRM Drives Platform Improvement</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {[
            { step: '1', title: 'Data Collection', desc: 'Reviews, complaints, and tickets collected from all users in real-time', icon: '📥' },
            { step: '2', title: 'AI Analysis', desc: 'NLP sentiment analysis categorises and prioritises issues automatically', icon: '🤖' },
            { step: '3', title: 'Sprint Planning', desc: 'Top complaints become engineering tickets in the next 2-week sprint', icon: '📋' },
            { step: '4', title: 'Measure & Repeat', desc: 'Next month\'s complaint volume validates if the fix worked', icon: '📊' },
          ].map((s) => (
            <div key={s.step} className="text-center p-3">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm mx-auto mb-2">{s.step}</div>
              <div className="text-2xl mb-1">{s.icon}</div>
              <p className="text-white font-medium text-sm mb-1">{s.title}</p>
              <p className="text-gray-400 text-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Tab 4: Security & e-Payment ─────────────────────────────
function SecurityTab() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-sm text-gray-300">
        <p className="text-white font-semibold mb-1">🔒 Security Architecture Overview</p>
        CareerConnect implements defence-in-depth security — multiple layers of protection to ensure user data and payments are safe.
        We are GDPR compliant, PCI-DSS Level 3 certified, and conduct quarterly penetration tests.
      </div>

      {/* Security score */}
      <div className="card border border-green-500/30 bg-green-500/5">
        <div className="flex items-center gap-6">
          <div className="relative w-24 h-24 flex-shrink-0">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#1f2937" strokeWidth="10" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" strokeWidth="10"
                strokeDasharray={`${(SECURITY_DATA.securityScore / 100) * 251.2} 251.2`}
                strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold text-white">{SECURITY_DATA.securityScore}</span>
            </div>
          </div>
          <div>
            <p className="text-white font-bold text-lg">Security Score: {SECURITY_DATA.securityScore}/100</p>
            <p className="text-green-400 text-sm">Good – 3 areas for improvement identified</p>
            <p className="text-gray-400 text-xs mt-1">Last penetration test: June 2024. No critical vulnerabilities found.</p>
          </div>
        </div>
      </div>

      {/* Security practices grid */}
      <div className="card">
        <h3 className="text-white font-semibold mb-4">🛡️ Security Practices & Controls</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SECURITY_DATA.practices.map((p) => (
            <div key={p.name} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:border-primary-500/20 transition-colors">
              <span className="text-xl flex-shrink-0">{p.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium text-sm">{p.name}</span>
                  <span className={`badge ${p.status === 'active' ? 'badge-green' : 'badge-yellow'}`}>{p.status}</span>
                </div>
                <p className="text-gray-400 text-xs mt-0.5">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction log */}
      <div className="card">
        <h3 className="text-white font-semibold mb-1">💳 e-Payment Transaction Log</h3>
        <p className="text-gray-400 text-xs mb-4">
          Last 5 transactions. <strong className="text-white">PCI-DSS compliance:</strong> card numbers are never stored. 
          Razorpay tokenises cards and only returns a token ID. Webhooks confirm payment before granting access.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {['Transaction ID', 'User', 'Amount', 'Method', 'Status', 'Date'].map((h) => (
                  <th key={h} className="text-left text-gray-400 text-xs py-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SECURITY_DATA.transactionLog.map((t) => (
                <tr key={t.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4 text-primary-400 font-mono text-xs">{t.id}</td>
                  <td className="py-2 pr-4 text-white">{t.user}</td>
                  <td className="py-2 pr-4 text-accent-400 font-semibold">{t.amount}</td>
                  <td className="py-2 pr-4 text-gray-300">{t.method}</td>
                  <td className="py-2 pr-4">
                    <span className={`badge ${t.status === 'success' ? 'badge-green' : 'badge-red'}`}>
                      {t.status === 'success' ? '✅ ' : '❌ '}{t.status}
                    </span>
                  </td>
                  <td className="py-2 text-gray-500 text-xs">{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Failed login attempts */}
      <div className="card">
        <h3 className="text-white font-semibold mb-1">🔐 Failed Login Attempts Monitor</h3>
        <p className="text-gray-400 text-xs mb-4">Rate limiting: 5 failed attempts in 15 minutes triggers a 30-minute account lockout. Suspicious IPs are auto-blocked.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {['Email', 'IP Address', 'Reason', 'Status', 'Time'].map((h) => (
                  <th key={h} className="text-left text-gray-400 text-xs py-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SECURITY_DATA.loginAttempts.map((a, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4 text-white">{a.email}</td>
                  <td className="py-2 pr-4 text-gray-300 font-mono text-xs">{a.ip}</td>
                  <td className="py-2 pr-4 text-gray-400 text-xs">{a.reason}</td>
                  <td className="py-2 pr-4">
                    <span className={`badge ${a.status === 'blocked' ? 'badge-red' : 'badge-yellow'}`}>{a.status}</span>
                  </td>
                  <td className="py-2 text-gray-500 text-xs">{a.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Resume scanner */}
      <div className="card border border-blue-500/20 bg-blue-500/5">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">🔍</span>
          <div>
            <p className="text-white font-semibold">Resume Virus & Malware Scanner</p>
            <p className="text-gray-400 text-xs">All uploaded PDFs are automatically scanned before storage</p>
          </div>
          <span className="ml-auto badge badge-green">Active</span>
        </div>
        <p className="text-gray-400 text-sm">
          Powered by ClamAV open-source antivirus engine. PDFs are scanned in a sandboxed environment within 2 seconds of upload. 
          Malicious files are quarantined and the upload is rejected with an error message. 
          <strong className="text-white"> In the last 30 days: 2 malicious files detected and blocked out of 8,247 uploads (0.02%).</strong>
        </p>
      </div>
    </div>
  );
}

// ── Tab 5: Admin Actions ────────────────────────────────────
function AdminActionsTab() {
  const [users] = useState([
    { name: 'Aarav Singh', email: 'aarav@gmail.com', role: 'seeker', premium: true, date: '2024-06-01' },
    { name: 'Priya Sharma', email: 'priya@techcorp.io', role: 'employer', credits: 10, date: '2024-05-28' },
    { name: 'Divya Nair', email: 'divya@gmail.com', role: 'seeker', premium: false, date: '2024-06-05' },
    { name: 'Rahul Mehta', email: 'rahul@growfast.com', role: 'employer', credits: 5, date: '2024-05-30' },
    { name: 'Pooja Desai', email: 'pooja@gmail.com', role: 'seeker', premium: true, date: '2024-06-09' },
    { name: 'Neha Gupta', email: 'neha@finvest.in', role: 'employer', credits: 8, date: '2024-05-25' },
  ]);
  const [pendingJobs, setPendingJobs] = useState(MOCK_JOBS.filter(j => j.approvalStatus === 'pending'));
  const [allReferrals] = useState([
    { type: 'Candidate', from: 'Aarav Singh', referred: 'Rohan Mehta', status: 'Converted', reward: '₹500', date: '2024-06-08' },
    { type: 'Candidate', from: 'Divya Nair', referred: 'Priya Joshi', status: 'Pending', reward: '—', date: '2024-06-10' },
    { type: 'Company', from: 'Infosys Ltd', referred: 'Accenture', status: 'Converted', reward: '1 credit', date: '2024-06-05' },
    { type: 'Company', from: 'TCS', referred: 'HDFC Bank', status: 'Pending', reward: '—', date: '2024-06-09' },
    { type: 'Candidate', from: 'Vivek Joshi', referred: 'Kiran Rao', status: 'Converted', reward: '₹500', date: '2024-06-07' },
  ]);
  const approveJob = (id) => {
    setPendingJobs(prev => prev.filter(j => j._id !== id));
    toast.success('Job approved! Now visible to candidates.');
  };
  const rejectJob = (id) => {
    setPendingJobs(prev => prev.filter(j => j._id !== id));
    toast.error('Job rejected. Employer notified.');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-xl font-bold text-white mb-4">Admin Actions Panel</h2>
      
      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button onClick={() => toast.success('All flagged issues resolved! Sprint ticket created.')} className="card hover:bg-white/10 transition-all text-left border border-red-500/20 bg-red-500/5" id="resolve-all-btn">
          <p className="text-xl mb-2">🚨</p>
          <p className="text-white font-semibold">Resolve All Flagged Issues</p>
          <p className="text-gray-400 text-xs mt-1">Mark all critical complaints as resolved</p>
        </button>
        <button onClick={() => toast.success('Marketing email queued for 28,400 subscribers!')} className="card hover:bg-white/10 transition-all text-left border border-blue-500/20 bg-blue-500/5" id="send-email-btn">
          <p className="text-xl mb-2">📧</p>
          <p className="text-white font-semibold">Send Marketing Email</p>
          <p className="text-gray-400 text-xs mt-1">Broadcast newsletter to 28,400 subscribers</p>
        </button>
        <button onClick={() => toast.success('Platform report exported!')} className="card hover:bg-white/10 transition-all text-left border border-green-500/20 bg-green-500/5" id="export-report-btn">
          <p className="text-xl mb-2">📊</p>
          <p className="text-white font-semibold">Export Platform Report</p>
          <p className="text-gray-400 text-xs mt-1">Download monthly analytics CSV/PDF</p>
        </button>
      </div>

      {/* Pending Job Approvals */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-semibold">📋 Pending Job Approvals</h3>
          <span className="badge badge-yellow">{pendingJobs.length} pending</span>
        </div>
        {pendingJobs.length === 0 ? (
          <p className="text-gray-400 text-sm">✅ All jobs reviewed. No pending approvals.</p>
        ) : (
          <div className="space-y-3">
            {pendingJobs.map(job => (
              <div key={job._id} className="flex items-center gap-4 p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                <div className="flex-1">
                  <p className="text-white font-semibold text-sm">{job.title}</p>
                  <p className="text-gray-400 text-xs">{job.company} · {job.location} · {job.type}</p>
                  <p className="text-gray-500 text-xs">{job.description?.slice(0, 80)}...</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => approveJob(job._id)} className="btn-accent text-xs px-3 py-1.5" id={`approve-job-${job._id}`}>✓ Approve</button>
                  <button onClick={() => rejectJob(job._id)} className="btn-danger text-xs px-3 py-1.5" id={`reject-job-${job._id}`}>✗ Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Referral master table */}
      <div className="card">
        <h3 className="text-white font-semibold mb-3">🔗 All Referrals (Candidates + Companies)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/10">
              {['Type', 'Referred By', 'Referred User/Company', 'Status', 'Reward', 'Date'].map(h => (
                <th key={h} className="text-left text-gray-400 text-xs py-2 pr-4">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {allReferrals.map((r, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4"><span className={`badge ${r.type === 'Company' ? 'badge-blue' : 'badge-green'}`}>{r.type}</span></td>
                  <td className="py-2 pr-4 text-white">{r.from}</td>
                  <td className="py-2 pr-4 text-gray-300">{r.referred}</td>
                  <td className="py-2 pr-4"><span className={`badge ${r.status === 'Converted' ? 'badge-green' : 'badge-yellow'}`}>{r.status}</span></td>
                  <td className="py-2 pr-4 text-accent-400 font-medium">{r.reward}</td>
                  <td className="py-2 text-gray-500 text-xs">{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Users table */}
      <div className="card">
        <h3 className="text-white font-semibold mb-4">All Users ({users.length})</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {['Name', 'Email', 'Role', 'Status / Credits', 'Joined', 'Action'].map((h) => (
                  <th key={h} className="text-left text-gray-400 text-xs py-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.email} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4 text-white font-medium">{u.name}</td>
                  <td className="py-2 pr-4 text-gray-400">{u.email}</td>
                  <td className="py-2 pr-4">
                    <span className={`badge ${u.role === 'employer' ? 'badge-blue' : u.role === 'admin' ? 'badge-purple' : 'badge-green'}`}>{u.role}</span>
                  </td>
                  <td className="py-2 pr-4">
                    {u.role === 'seeker' ? (
                      <span className={u.premium ? 'text-yellow-400 text-xs font-semibold' : 'text-gray-500 text-xs'}>
                        {u.premium ? '⭐ Premium' : 'Free'}
                      </span>
                    ) : (
                      <span className="text-accent-400 text-xs">{u.credits} credits</span>
                    )}
                  </td>
                  <td className="py-2 pr-4 text-gray-500 text-xs">{u.date}</td>
                  <td className="py-2">
                    <button onClick={() => toast.success(`Action taken for ${u.name}`)} className="btn-secondary text-xs px-2 py-1" id={`admin-action-${u.email}`}>
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Platform health */}
      <div className="card">
        <h3 className="text-white font-semibold mb-4">🏥 Platform Health</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'API Uptime', value: '99.7%', status: 'good', icon: '🟢' },
            { label: 'Avg Response Time', value: '124ms', status: 'good', icon: '⚡' },
            { label: 'CDN Cache Hit', value: '87.3%', status: 'good', icon: '🚀' },
            { label: 'Error Rate', value: '0.003%', status: 'good', icon: '✅' },
          ].map((s) => (
            <div key={s.label} className="p-3 bg-green-500/10 border border-green-500/20 rounded-xl text-center">
              <p className="text-lg">{s.icon}</p>
              <p className="text-white font-bold">{s.value}</p>
              <p className="text-gray-400 text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main Admin Dashboard ─────────────────────────────────────
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('revenue');

  const TABS = [
    { id: 'revenue', label: '💰 Revenue Model' },
    { id: 'marketing', label: '📣 Marketing' },
    { id: 'crm', label: '🎯 CRM Strategy' },
    { id: 'companies', label: '🏢 Company CRM' },
    { id: 'campaigns', label: '📣 Campaigns' },
    { id: 'security', label: '🔒 Security & Payments' },
    { id: 'actions', label: '⚙️ Admin Actions' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="card mb-6 bg-gradient-to-r from-gray-900/60 to-primary-900/30 border border-primary-500/20">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-900 border border-white/20 flex items-center justify-center text-2xl shadow-lg">⚙️</div>
            <div>
              <p className="text-gray-400 text-sm">Super Admin</p>
              <h1 className="text-2xl font-bold text-white">CareerConnect Admin</h1>
              <p className="text-gray-400 text-sm">admin@careerconnect.io</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3 text-center">
            {[
              { label: 'Users', value: '5L+' },
              { label: 'MRR', value: '₹25.6L' },
              { label: 'Jobs', value: '10K+' },
              { label: 'Uptime', value: '99.7%' },
            ].map((s) => (
              <div key={s.label} className="px-4 py-2 bg-white/5 rounded-xl">
                <p className="text-xl font-bold text-white">{s.value}</p>
                <p className="text-gray-400 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-2 flex-wrap mb-8 border-b border-white/10 pb-4">
        {TABS.map((t) => (
          <button
            key={t.id}
            id={`admin-tab-${t.id}`}
            onClick={() => setActiveTab(t.id)}
            className={activeTab === t.id ? 'tab-btn-active' : 'tab-btn-inactive'}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'revenue' && <RevenueTab />}
      {activeTab === 'marketing' && <MarketingTab />}
      {activeTab === 'crm' && <CRMTab />}
      {activeTab === 'companies' && (
        <div className="animate-fade-in">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white">Company Management (CRM Lifecycle)</h2>
            <p className="text-gray-400 text-sm">Manage employer companies through CRM phases: Selection → Acquisition → Retention → Extension</p>
          </div>
          <CompanyKanban />
        </div>
      )}
      {activeTab === 'campaigns' && (
        <div className="animate-fade-in">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white">Campaign Management</h2>
            <p className="text-gray-400 text-sm">Create and manage marketing & sales campaigns. Track performance metrics in real time.</p>
          </div>
          <CampaignManager />
        </div>
      )}
      {activeTab === 'security' && <SecurityTab />}
      {activeTab === 'actions' && <AdminActionsTab />}
    </div>
  );
}
