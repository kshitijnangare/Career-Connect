/**
 * mockData.js – Complete India-centric data for all dashboards.
 * All monetary values in INR (₹). Locations: Indian cities.
 */

// ── Jobs / Internships ──────────────────────────────────────
export const MOCK_JOBS = [
  {
    _id: '1', title: 'Full Stack Developer Intern', company: 'TechCorp Solutions', companyLogo: '🏢',
    type: 'internship', category: 'IT', stipend: 15000, location: 'Bangalore', isRemote: false,
    isPartTime: false, duration: '3 months', status: 'open',
    description: 'Join our agile team to build scalable web applications using React and Node.js. Work on real production code from day one. Paired with a senior dev, ship features in week one.',
    requirements: ['B.Tech/MCA in CS or related', 'JavaScript proficiency', 'Knowledge of REST APIs'],
    skills: ['React', 'Node.js', 'MongoDB', 'Express'],
    perks: ['Free lunch', 'Letter of recommendation', 'Pre-placement offer'],
    openings: 5, applicantCount: 127, avgRating: 4.7, hiresCount: 8,
    isFeatured: true, isPremiumOnly: false, createdAt: '2024-06-01', applicationDeadline: '2024-07-15',
    approvalStatus: 'approved',
  },
  {
    _id: '2', title: 'Digital Marketing Intern', company: 'GrowFast Marketing', companyLogo: '📈',
    type: 'internship', category: 'Marketing', stipend: 8000, location: 'Mumbai', isRemote: true,
    isPartTime: false, duration: '2 months', status: 'open',
    description: 'Run Google Ads, manage social media, produce SEO-driven content. Manage live campaigns with real budgets.',
    requirements: ['Any graduation', 'Basic analytics knowledge'], skills: ['SEO', 'Content Writing', 'Google Ads', 'Social Media'],
    perks: ['Work from home', 'Performance bonus', 'Certificate'],
    openings: 3, applicantCount: 89, avgRating: 4.2, hiresCount: 5,
    isFeatured: true, isPremiumOnly: false, createdAt: '2024-06-03', applicationDeadline: '2024-07-10',
    approvalStatus: 'approved',
  },
  {
    _id: '3', title: 'Finance Analyst Intern', company: 'FinVest Capital', companyLogo: '💰',
    type: 'internship', category: 'Finance', stipend: 12000, location: 'Delhi', isRemote: false,
    isPartTime: false, duration: '6 months', status: 'open',
    description: 'Assist analysts in financial modelling, portfolio management, market research. Exposure to real PE/VC deals.',
    requirements: ['MBA Finance or B.Com', 'Strong Excel skills'], skills: ['Finance', 'Excel', 'Financial Modeling', 'Bloomberg'],
    perks: ['Mentorship from CFAs', 'PPO possibility', 'Networking events'],
    openings: 2, applicantCount: 342, avgRating: 4.9, hiresCount: 12,
    isFeatured: false, isPremiumOnly: true, createdAt: '2024-06-05', applicationDeadline: '2024-07-20',
    approvalStatus: 'approved',
  },
  {
    _id: '4', title: 'UI/UX Design Intern', company: 'DesignHub Studio', companyLogo: '🎨',
    type: 'internship', category: 'Design', stipend: 10000, location: 'Pune', isRemote: true,
    isPartTime: false, duration: '3 months', status: 'open',
    description: 'Create wireframes, prototypes, high-fidelity designs for real SaaS products. Collaborate with product team.',
    requirements: ['Portfolio required', 'Figma/Adobe XD knowledge'], skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
    perks: ['Remote work', 'Portfolio enhancement', 'Certificate'],
    openings: 4, applicantCount: 203, avgRating: 4.5, hiresCount: 7,
    isFeatured: true, isPremiumOnly: false, createdAt: '2024-06-07', applicationDeadline: '2024-07-25',
    approvalStatus: 'approved',
  },
  {
    _id: '5', title: 'Cloud Infrastructure Engineer', company: 'Infosys Ltd', companyLogo: '☁️',
    type: 'job', category: 'IT', salary: 1200000, location: 'Hyderabad', isRemote: false,
    isPartTime: false, status: 'open',
    description: 'Manage and scale AWS infrastructure, implement CI/CD pipelines, ensure 99.9% uptime for 50+ microservices.',
    requirements: ['3+ years experience', 'AWS/Azure certification', 'Kubernetes experience'],
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
    perks: ['ESOPs', 'Health insurance (family)', '5-day week', 'Flexible hours'],
    openings: 2, applicantCount: 456, avgRating: 4.8, hiresCount: 23,
    isFeatured: true, isPremiumOnly: true, createdAt: '2024-06-02', applicationDeadline: '2024-07-30',
    approvalStatus: 'approved',
  },
  {
    _id: '6', title: 'Business Development Executive', company: 'GrowFast Marketing', companyLogo: '📈',
    type: 'job', category: 'Sales', salary: 600000, location: 'Mumbai', isRemote: false,
    isPartTime: false, status: 'open',
    description: 'Drive B2B sales for our digital marketing agency. Hunt new clients, build relationships. Uncapped commission.',
    requirements: ['1-3 years B2B sales', 'Strong communication'], skills: ['Sales', 'CRM', 'Negotiation', 'Lead Generation'],
    perks: ['Uncapped commission', 'Health insurance', 'Travel allowance'],
    openings: 3, applicantCount: 178, avgRating: 3.9, hiresCount: 9,
    isFeatured: false, isPremiumOnly: false, createdAt: '2024-06-08', applicationDeadline: '2024-07-28',
    approvalStatus: 'approved',
  },
  {
    _id: '7', title: 'HR Generalist', company: 'TCS (Tata Consultancy Services)', companyLogo: '🏛️',
    type: 'job', category: 'HR', salary: 500000, location: 'Bangalore', isRemote: false,
    isPartTime: false, status: 'open',
    description: 'Handle end-to-end recruitment, onboarding, payroll for 200+ person tech company. Drive culture and people initiatives.',
    requirements: ['MBA HR or equivalent', '1-2 years experience'], skills: ['HR', 'Recruitment', 'LinkedIn', 'HRMS', 'Payroll'],
    perks: ['5-day week', 'Annual bonus', 'Learning budget', 'Health insurance'],
    openings: 1, applicantCount: 94, avgRating: 4.4, hiresCount: 4,
    isFeatured: false, isPremiumOnly: false, createdAt: '2024-06-10', applicationDeadline: '2024-07-22',
    approvalStatus: 'approved',
  },
  {
    _id: '8', title: 'Python/ML Engineer Intern', company: 'Wipro Technologies', companyLogo: '🤖',
    type: 'internship', category: 'IT', stipend: 20000, location: 'Hyderabad', isRemote: true,
    isPartTime: false, duration: '6 months', status: 'open',
    description: 'Build and deploy ML models for anomaly detection in cloud infra. Work with TensorFlow, PyTorch, real production data.',
    requirements: ['B.Tech CS/Data Science', 'Python proficiency', 'ML fundamentals'],
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Scikit-learn', 'Data Analysis'],
    perks: ['Highest stipend tier', 'Research paper opportunity', 'PPO', 'Remote work'],
    openings: 2, applicantCount: 512, avgRating: 4.9, hiresCount: 18,
    isFeatured: true, isPremiumOnly: true, createdAt: '2024-06-04', applicationDeadline: '2024-07-18',
    approvalStatus: 'approved',
  },
  {
    _id: '9', title: 'Content Marketing Specialist', company: 'Zoho Corporation', companyLogo: '📝',
    type: 'job', category: 'Marketing', salary: 450000, location: 'Chennai', isRemote: true,
    isPartTime: true, status: 'open',
    description: 'Create compelling blog posts, case studies, social content. Drive organic traffic, SEO-first content strategy.',
    requirements: ['Portfolio of writing samples', 'SEO knowledge'], skills: ['Content Writing', 'SEO', 'WordPress', 'Social Media'],
    perks: ['100% remote', 'Flexible hours', 'Creative autonomy'],
    openings: 2, applicantCount: 67, avgRating: 4.1, hiresCount: 3,
    isFeatured: false, isPremiumOnly: false, createdAt: '2024-06-11', applicationDeadline: '2024-08-01',
    approvalStatus: 'approved',
  },
  {
    _id: '10', title: 'Investment Banking Analyst', company: 'FinVest Capital', companyLogo: '💰',
    type: 'job', category: 'Finance', salary: 1800000, location: 'Mumbai', isRemote: false,
    isPartTime: false, status: 'closed',
    description: 'Model complex M&A and IPO transactions, prepare pitch decks for top-tier clients. Exceptional compensation.',
    requirements: ['MBA from top institute', 'CFA Level 1 preferred', 'Advanced Excel/VBA'],
    skills: ['Finance', 'Financial Modeling', 'Excel', 'Bloomberg', 'CFA', 'M&A'],
    perks: ['Top salary', 'Signing bonus ₹2L', 'International deal exposure'],
    openings: 1, applicantCount: 1247, avgRating: 4.8, hiresCount: 2,
    isFeatured: true, isPremiumOnly: true, createdAt: '2024-06-01', applicationDeadline: '2024-07-12',
    approvalStatus: 'approved',
  },
  // Pending approval jobs
  {
    _id: '11', title: 'React Native Developer', company: 'Paytm', companyLogo: '💳',
    type: 'job', category: 'IT', salary: 900000, location: 'Noida', isRemote: false,
    isPartTime: false, status: 'open',
    description: 'Build cross-platform mobile apps for Paytm ecosystem. Own feature end-to-end.',
    requirements: ['2+ years React Native', 'App Store/Play Store experience'],
    skills: ['React Native', 'JavaScript', 'Redux', 'iOS', 'Android'],
    perks: ['ESOPs', 'Free Paytm credits', 'Health insurance'],
    openings: 4, applicantCount: 0, avgRating: 4.6, hiresCount: 0,
    isFeatured: false, isPremiumOnly: false, createdAt: '2024-06-12', applicationDeadline: '2024-07-30',
    approvalStatus: 'pending',
  },
  {
    _id: '12', title: 'Data Science Intern', company: 'Razorpay', companyLogo: '🔷',
    type: 'internship', category: 'IT', stipend: 25000, location: 'Bangalore', isRemote: false,
    isPartTime: false, duration: '4 months', status: 'open',
    description: 'Build fraud detection models for one of India\'s largest payment gateways. Real transaction data analysis.',
    requirements: ['B.Tech/MCA Data Science', 'SQL proficiency'],
    skills: ['Python', 'SQL', 'Machine Learning', 'Statistics'],
    perks: ['Free meals', 'Gym access', 'Housing allowance'],
    openings: 3, applicantCount: 0, avgRating: 4.7, hiresCount: 0,
    isFeatured: true, isPremiumOnly: false, createdAt: '2024-06-12', applicationDeadline: '2024-07-28',
    approvalStatus: 'pending',
  },
];

// ── Companies (CRM Kanban) ──────────────────────────────────
export const MOCK_COMPANIES = [
  // Selection phase
  { id: 'c1', name: 'Byju\'s', logo: '📚', phase: 'selection', contact: 'Arjun Naik', email: 'arjun@byjus.com', location: 'Bangalore', industry: 'EdTech', size: '50,000+', notes: 'Approached via LinkedIn. Decision maker identified.', addedOn: '2024-06-01' },
  { id: 'c2', name: 'PhonePe', logo: '📱', phase: 'selection', contact: 'Meera Pillai', email: 'meera@phonepe.com', location: 'Bangalore', industry: 'FinTech', size: '5,000+', notes: 'High potential. HR head contact obtained.', addedOn: '2024-06-03' },
  // Acquisition phase
  { id: 'c3', name: 'Swiggy', logo: '🍔', phase: 'acquisition', subStatus: 'Invitation Sent', contact: 'Pradeep Rao', email: 'pradeep@swiggy.in', location: 'Bangalore', industry: 'Food Tech', size: '10,000+', notes: 'Email sent June 2. No response yet.', addedOn: '2024-05-28', acquisitionStep: 1 },
  { id: 'c4', name: 'Nykaa', logo: '💄', phase: 'acquisition', subStatus: 'Negotiation', contact: 'Sunita Kapoor', email: 'sunita@nykaa.com', location: 'Mumbai', industry: 'Beauty/eCommerce', size: '2,500+', notes: 'Asked for 10% discount on Pro plan. Negotiating.', addedOn: '2024-05-20', acquisitionStep: 3 },
  { id: 'c5', name: 'OYO Rooms', logo: '🏨', phase: 'acquisition', subStatus: 'Invitation Viewed', contact: 'Rahul Bansal', email: 'rahul@oyo.com', location: 'Gurugram', industry: 'Hospitality', size: '8,000+', notes: 'Opened email. Will follow up.', addedOn: '2024-05-30', acquisitionStep: 2 },
  // Retention phase
  { id: 'c6', name: 'Infosys Ltd', logo: '☁️', phase: 'retention', subStatus: 'Active', contact: 'Suresh Menon', email: 'suresh@infosys.com', location: 'Hyderabad', industry: 'IT Services', size: '3,35,000+', notes: 'Active account. 12 jobs posted this quarter.', addedOn: '2024-03-01', hiresCount: 23, postsThisMonth: 5, planType: 'Enterprise' },
  { id: 'c7', name: 'TCS', logo: '🏛️', phase: 'retention', subStatus: 'Active', contact: 'Kaveri Iyer', email: 'kaveri@tcs.com', location: 'Mumbai', industry: 'IT Services', size: '6,00,000+', notes: 'Enterprise plan. 28 listings active.', addedOn: '2024-02-15', hiresCount: 41, postsThisMonth: 8, planType: 'Enterprise' },
  { id: 'c8', name: 'DesignHub Studio', logo: '🎨', phase: 'retention', subStatus: 'At Risk', contact: 'Akash Joshi', email: 'akash@designhub.io', location: 'Pune', industry: 'Design Agency', size: '120', notes: 'No posts in 35 days. Follow-up call needed.', addedOn: '2024-04-01', hiresCount: 7, postsThisMonth: 0, planType: 'Pro' },
  // Extension phase
  { id: 'c9', name: 'Wipro Technologies', logo: '🤖', phase: 'extension', contact: 'Dinesh Sharma', email: 'dinesh@wipro.com', location: 'Hyderabad', industry: 'IT Services', size: '2,50,000+', notes: 'Enterprise. Using API. Cross-sold featured slots.', addedOn: '2024-01-10', hiresCount: 67, postsThisMonth: 12,  planType: 'Enterprise+', referralsGiven: 3, featuredSlots: 15 },
  { id: 'c10', name: 'Razorpay', logo: '🔷', phase: 'extension', contact: 'Lakshmi Nair', email: 'lakshmi@razorpay.com', location: 'Bangalore', industry: 'FinTech', size: '3,500+', notes: 'Upsold API access and bulk resume downloads.', addedOn: '2024-01-20', hiresCount: 34, postsThisMonth: 9, planType: 'Enterprise', referralsGiven: 2, featuredSlots: 10 },
];

// ── Campaigns ───────────────────────────────────────────────
export const MOCK_CAMPAIGNS = [
  { id: 'camp1', name: 'Find Remote Jobs Amid Global Uncertainty', type: 'marketing', target: 'candidates', status: 'active', startDate: '2024-06-01', endDate: '2024-07-31', budget: '₹1,20,000', impressions: 4_52_000, clicks: 28_400, conversions: 3_120, ctr: '6.3%', cvr: '11.0%', description: 'Amid geopolitical tensions, "work from anywhere" is the new normal. Drives traffic to remote job listings.' },
  { id: 'camp2', name: 'Freshers Special – June 2024 Batch', type: 'marketing', target: 'candidates', status: 'active', startDate: '2024-06-05', endDate: '2024-06-30', budget: '₹80,000', impressions: 3_10_000, clicks: 19_800, conversions: 2_240, ctr: '6.4%', cvr: '11.3%', description: 'Targeted at 2024 engineering and MBA graduates entering the job market.' },
  { id: 'camp3', name: '20% Off Pro Plan – First 50 Companies', type: 'sales', target: 'companies', status: 'active', startDate: '2024-06-10', endDate: '2024-06-25', budget: '₹40,000', impressions: 18_000, clicks: 2_400, conversions: 48, ctr: '13.3%', cvr: '2.0%', description: 'Flash sale to drive Pro plan adoption among SME employers. Limited seats.' },
  { id: 'camp4', name: 'AI Resume Feedback – Free Trial Week', type: 'marketing', target: 'candidates', status: 'ended', startDate: '2024-05-20', endDate: '2024-05-27', budget: '₹25,000', impressions: 1_28_000, clicks: 12_600, conversions: 8_400, ctr: '9.8%', cvr: '66.7%', description: 'Free AI resume feedback for 7 days to drive premium upgrades.' },
  { id: 'camp5', name: 'Enterprise Plan Launch – Top 100 MNCs', type: 'sales', target: 'companies', status: 'draft', startDate: '2024-07-01', endDate: '2024-07-31', budget: '₹2,00,000', impressions: 0, clicks: 0, conversions: 0, ctr: '—', cvr: '—', description: 'Cold outreach to India\'s top 100 companies for Enterprise plan conversion.' },
  { id: 'camp6', name: 'Internship Season – July Rush', type: 'marketing', target: 'both', status: 'draft', startDate: '2024-07-01', endDate: '2024-07-31', budget: '₹1,50,000', impressions: 0, clicks: 0, conversions: 0, ctr: '—', cvr: '—', description: 'Peak hiring season push. Google Ads + LinkedIn + Email blast.' },
];

// ── Chat Messages (mock) ────────────────────────────────────
export const MOCK_CONVERSATIONS = [
  {
    id: 'conv1', with: 'Priya Sharma (TechCorp Solutions)', avatar: '🏢', unread: 2, lastMessage: 'Hi! We liked your profile. Are you available for a quick call?', time: '10:32 AM',
    messages: [
      { id: 'm1', from: 'employer', text: 'Hi Aarav! We reviewed your application for Full Stack Developer Intern.', time: '10:20 AM' },
      { id: 'm2', from: 'employer', text: 'Your React skills look great. Would you be available for a technical round this week?', time: '10:21 AM' },
      { id: 'm3', from: 'me', text: 'Hello! Yes, I\'m available. Thank you for considering my application.', time: '10:25 AM' },
      { id: 'm4', from: 'employer', text: 'Perfect! Are you comfortable with a video interview on Thursday at 3 PM?', time: '10:30 AM' },
      { id: 'm5', from: 'employer', text: 'Hi! We liked your profile. Are you available for a quick call?', time: '10:32 AM' },
    ],
  },
  {
    id: 'conv2', with: 'Suresh Menon (Infosys)', avatar: '☁️', unread: 0, lastMessage: 'Assignment deadline is June 20. Please submit before that.', time: 'Yesterday',
    messages: [
      { id: 'm6', from: 'employer', text: 'Hello! We are sending you a technical assignment.', time: 'Yesterday 2:00 PM' },
      { id: 'm7', from: 'me', text: 'Thank you! I will complete it by the deadline.', time: 'Yesterday 2:15 PM' },
      { id: 'm8', from: 'employer', text: 'Assignment deadline is June 20. Please submit before that.', time: 'Yesterday 2:20 PM' },
    ],
  },
  {
    id: 'conv3', with: 'Kaveri Iyer (TCS)', avatar: '🏛️', unread: 1, lastMessage: 'Congratulations! You have been selected for the next round.', time: 'Mon',
    messages: [
      { id: 'm9', from: 'employer', text: 'We reviewed your application for HR Generalist.', time: 'Mon 11:00 AM' },
      { id: 'm10', from: 'employer', text: 'Congratulations! You have been selected for the next round.', time: 'Mon 11:05 AM' },
    ],
  },
];

// ── Assignments (mock) ──────────────────────────────────────
export const MOCK_ASSIGNMENTS = [
  { id: 'asgn1', jobTitle: 'Full Stack Developer Intern', company: 'TechCorp Solutions', title: 'Build a To-Do App with React + Node.js', description: 'Create a full-stack To-Do application. Requirements: (1) React frontend with CRUD operations, (2) Express backend with REST API, (3) MongoDB for persistence, (4) Basic authentication. Submit GitHub repo link.', deadline: '2024-06-20', status: 'pending', submittedAt: null, rating: null },
  { id: 'asgn2', jobTitle: 'Python/ML Engineer Intern', company: 'Wipro Technologies', title: 'Anomaly Detection Mini-Project', description: 'Implement a basic anomaly detection algorithm on the provided dataset. Use Python and Scikit-learn. Present results in a Jupyter notebook with visualizations.', deadline: '2024-06-18', status: 'submitted', submittedAt: '2024-06-15', rating: 'Accepted' },
  { id: 'asgn3', jobTitle: 'Digital Marketing Intern', company: 'GrowFast Marketing', title: 'Social Media Content Calendar', description: 'Create a 30-day content calendar for a hypothetical brand. Include post ideas, hashtags, and best posting times for Instagram and LinkedIn.', deadline: '2024-06-25', status: 'pending', submittedAt: null, rating: null },
];

// ── Interviews (mock) ───────────────────────────────────────
export const MOCK_INTERVIEWS = [
  { id: 'int1', jobTitle: 'Full Stack Developer Intern', company: 'TechCorp Solutions', scheduledAt: '2024-06-20 15:00', duration: '45 mins', roomId: 'CC-TechCorp-A1B2C3', status: 'scheduled', interviewer: 'Priya Sharma', type: 'Technical' },
  { id: 'int2', jobTitle: 'Cloud Infrastructure Engineer', company: 'Infosys Ltd', scheduledAt: '2024-06-22 11:00', duration: '60 mins', roomId: 'CC-Infosys-D4E5F6', status: 'scheduled', interviewer: 'Suresh Menon', type: 'System Design' },
  { id: 'int3', jobTitle: 'Python/ML Engineer Intern', company: 'Wipro Technologies', scheduledAt: '2024-06-15 14:00', duration: '30 mins', roomId: 'CC-Wipro-G7H8I9', status: 'completed', interviewer: 'Dinesh Sharma', type: 'HR Round', result: 'Selected' },
];

// ── Skill Tests & Badges ────────────────────────────────────
export const SKILL_TESTS = {
  'React': {
    questions: [
      { q: 'What hook is used for side effects in React?', options: ['useState', 'useEffect', 'useContext', 'useRef'], ans: 1 },
      { q: 'What does JSX stand for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JS Extra'], ans: 0 },
      { q: 'Which method is used to render React components to the DOM?', options: ['render()', 'mount()', 'ReactDOM.render()', 'display()'], ans: 2 },
      { q: 'What is a "key" prop in React lists used for?', options: ['Styling', 'Unique identification for reconciliation', 'Event handling', 'Data fetching'], ans: 1 },
      { q: 'Which of these is NOT a React lifecycle method?', options: ['componentDidMount', 'componentWillUpdate', 'useEffect', 'componentDidCreate'], ans: 3 },
    ],
  },
  'Python': {
    questions: [
      { q: 'Which of these is a Python list comprehension?', options: ['[x for x in range(10)]', '{x: x for x in range(10)}', '(x for x in range(10))', 'list(x for x in range(10))'], ans: 0 },
      { q: 'What is the output of print(type([]))?', options: ['list', '<class \'list\'>', 'array', 'None'], ans: 1 },
      { q: 'Which keyword is used to define a function in Python?', options: ['function', 'def', 'func', 'define'], ans: 1 },
      { q: 'How do you open a file for reading in Python?', options: ['open(file, \'r\')', 'file.open()', 'read(file)', 'File(file)'], ans: 0 },
      { q: 'What is a decorator in Python?', options: ['A design pattern', 'A function that modifies another function', 'A class attribute', 'A type hint'], ans: 1 },
    ],
  },
  'Digital Marketing': {
    questions: [
      { q: 'What does SEO stand for?', options: ['Search Engine Optimization', 'Social Engagement Online', 'Search Engine Operation', 'Site Engagement Optima'], ans: 0 },
      { q: 'What metric measures the percentage of visitors who leave after one page?', options: ['CTR', 'CPM', 'Bounce Rate', 'Conversion Rate'], ans: 2 },
      { q: 'What does CPC stand for?', options: ['Cost Per Click', 'Cost Per Campaign', 'Click Per Conversion', 'Content Per Channel'], ans: 0 },
      { q: 'Which platform is BEST for B2B marketing?', options: ['Instagram', 'TikTok', 'LinkedIn', 'Pinterest'], ans: 2 },
      { q: 'What is a "landing page"?', options: ['The first page of a website', 'A page designed for ad conversions', 'A contact form page', 'The about page'], ans: 1 },
    ],
  },
  'Finance': {
    questions: [
      { q: 'What is EBITDA?', options: ['Earnings Before Income Tax Depreciation and Amortisation', 'Enterprise Business Tax Deductions and Accounts', 'Earnings Before Impact Tax Depreciation Allowance', 'None of the above'], ans: 0 },
      { q: 'What does P/E ratio stand for?', options: ['Profit/Equity', 'Price/Earnings', 'Performance/Experience', 'Principal/Expense'], ans: 1 },
      { q: 'What is the risk-free rate commonly used in India?', options: ['10-year G-Sec yield', 'RBI repo rate', 'Sensex return', 'MCLR'], ans: 0 },
      { q: 'What is a mutual fund NAV?', options: ['Net Asset Value', 'National Account Value', 'Net Annual Value', 'Nominal Asset Value'], ans: 0 },
      { q: 'What is working capital?', options: ['Revenue minus cost', 'Current assets minus current liabilities', 'Total assets minus total liabilities', 'Cash and equivalents'], ans: 1 },
    ],
  },
};

// ── Company Subscription Plans ──────────────────────────────
export const COMPANY_PLANS = {
  basic: { name: 'Basic', price: 0, period: 'free forever', color: '#6b7280', features: ['Post 3 jobs/month', 'Basic applicant list', 'Email support', 'Standard listing duration (15 days)'] },
  pro: { name: 'Pro', price: 1999, period: 'per month', color: '#6366f1', features: ['Post 20 jobs/month', '5 featured slots', 'Access candidate ATS scores', 'Priority support', '30-day listing duration', 'Bulk applicant CSV export'], tag: 'Most Popular' },
  enterprise: { name: 'Enterprise', price: 9999, period: 'per month', color: '#10b981', features: ['Unlimited job posts', 'Unlimited featured slots', 'Dedicated account manager', 'API access (mock)', 'Custom branding on listings', 'Real-time analytics', 'Candidate management CRM'], tag: 'Best Value' },
};

// ── Company News Feed (for candidates) ─────────────────────
export const COMPANY_NEWS = [
  { company: 'Infosys Ltd', logo: '☁️', type: 'hiring', title: 'Infosys to hire 50,000 freshers in FY2025', date: '2024-06-10', link: '#' },
  { company: 'Razorpay', logo: '🔷', type: 'milestone', title: 'Razorpay crosses ₹10L crore in payment processing', date: '2024-06-08', link: '#' },
  { company: 'TCS', logo: '🏛️', type: 'hiring', title: 'TCS opens 25,000 positions for campus placement 2025', date: '2024-06-07', link: '#' },
  { company: 'Wipro Technologies', logo: '🤖', type: 'news', title: 'Wipro AI Center of Excellence launches in Bangalore', date: '2024-06-05', link: '#' },
  { company: 'Zoho Corporation', logo: '📝', type: 'hiring', title: 'Zoho hiring 2,000 engineers – no degree required', date: '2024-06-03', link: '#' },
];

// ── Revenue / Marketing / CRM / Security Data (unchanged keys, updated values to INR) ──
export const REVENUE_DATA = {
  mrr: [
    { month: 'Jan', revenue: 18_40_000, subscriptions: 8_20_000, ads: 3_50_000, affiliate: 1_50_000, transactions: 5_20_000 },
    { month: 'Feb', revenue: 19_80_000, subscriptions: 8_60_000, ads: 3_90_000, affiliate: 1_60_000, transactions: 5_70_000 },
    { month: 'Mar', revenue: 22_00_000, subscriptions: 9_40_000, ads: 4_20_000, affiliate: 1_80_000, transactions: 6_60_000 },
    { month: 'Apr', revenue: 20_80_000, subscriptions: 8_90_000, ads: 4_00_000, affiliate: 1_70_000, transactions: 6_20_000 },
    { month: 'May', revenue: 23_00_000, subscriptions: 10_20_000, ads: 4_40_000, affiliate: 1_80_000, transactions: 6_60_000 },
    { month: 'Jun', revenue: 25_60_000, subscriptions: 11_30_000, ads: 4_90_000, affiliate: 2_00_000, transactions: 7_40_000 },
  ],
  streams: [
    { name: 'Premium Subscriptions', value: 1020000, color: '#6366f1', description: 'Monthly & annual premium plans from job seekers (₹499/mo or ₹4,999/yr).' },
    { name: 'Transaction Fees', value: 660000, color: '#10b981', description: '5% success fee when a candidate is formally hired through the platform.' },
    { name: 'Featured Listings', value: 440000, color: '#f59e0b', description: 'Employers pay ₹2,499–₹4,999 to boost listings to top of search results.' },
    { name: 'Affiliate Commissions', value: 180000, color: '#ec4899', description: 'Commission from NISM, Coursera, and UpGrad course referrals.' },
    { name: 'Company Subscriptions', value: 360000, color: '#8b5cf6', description: 'Pro (₹1,999/mo) and Enterprise (₹9,999/mo) plans from employers.' },
  ],
  kpis: [
    { label: 'MRR (June)', value: '₹25.6L', change: '+11.3%', positive: true },
    { label: 'ARR Run Rate', value: '₹3.07 Cr', change: '+38%', positive: true },
    { label: 'Paying Users', value: '4,247', change: '+14%', positive: true },
    { label: 'Avg Revenue / User', value: '₹812', change: '+5.2%', positive: true },
    { label: 'Churn Rate', value: '3.2%', change: '-0.4%', positive: true },
    { label: 'LTV / CAC Ratio', value: '4.1x', change: '+0.3x', positive: true },
  ],
};

export const MARKETING_DATA = {
  referral: { totalInvites: 2341, conversions: 672, conversionRate: '28.7%', revenueGenerated: '₹6,72,000', avgRewardPaid: '₹500', monthlyGrowth: '+23%' },
  googleAds: {
    campaigns: [
      { name: '"internships in India 2024"', impressions: 45200, clicks: 2312, ctr: '5.1%', cpc: '₹42', cost: '₹97,104', conversions: 184 },
      { name: '"fresher jobs bangalore"', impressions: 38700, clicks: 1892, ctr: '4.9%', cpc: '₹49', cost: '₹92,708', conversions: 156 },
      { name: '"work from home internship"', impressions: 29100, clicks: 1647, ctr: '5.7%', cpc: '₹38', cost: '₹62,586', conversions: 132 },
    ],
    totalSpend: '₹2,52,398', totalConversions: 472, roas: '7.2x',
  },
  emailMarketing: { subscribers: 28400, openRate: '32.4%', clickRate: '11.8%', unsubscribeRate: '0.3%', lastCampaign: 'June Newsletter – Top 10 Internships', sent: 28400, opened: 9202, clicked: 3351 },
  socialMedia: [
    { platform: 'LinkedIn', followers: 42300, reach: '1.28L', engagement: '6.2%', posts: 24, leads: 312 },
    { platform: 'Instagram', followers: 31200, reach: '89K', engagement: '4.8%', posts: 48, leads: 187 },
    { platform: 'Twitter/X', followers: 18700, reach: '45K', engagement: '3.1%', posts: 72, leads: 94 },
  ],
  contentMarketing: [
    { title: '10 High-Paying Internships You Can Apply to Right Now', views: 24700, shares: 1847, category: 'List Posts' },
    { title: 'How to Write a Cover Letter That Gets Shortlisted (with Examples)', views: 31200, shares: 2341, category: 'How-to Guide' },
    { title: 'CTC vs Stipend: What Every Student in India Needs to Know', views: 18900, shares: 987, category: 'Finance Explains' },
  ],
};

export const CRM_DATA = {
  complaints: {
    total: 1247,
    byCategory: [
      { category: 'Payment System Issues', count: 712, pct: 57, status: 'flagged', action: 'Integrated Razorpay v2. Retry logic added.', color: '#ef4444' },
      { category: 'Application Form Bugs', count: 312, pct: 25, status: 'in_progress', action: 'Mobile Safari fix deployed. 80% resolved.', color: '#f59e0b' },
      { category: 'Slow Loading', count: 123, pct: 10, status: 'resolved', action: 'CDN + lazy loading reduced LCP by 68%.', color: '#10b981' },
      { category: 'Other Issues', count: 100, pct: 8, status: 'open', action: 'Being triaged by support team.', color: '#6b7280' },
    ],
    recentFeedback: [
      { user: 'Aarav S.', rating: 5, comment: 'Best platform for freshers. Got shortlisted in 2 days!', date: '2024-06-10', sentiment: 'positive' },
      { user: 'Divya N.', rating: 2, comment: 'Resume upload fails on mobile. Please fix ASAP.', date: '2024-06-09', sentiment: 'negative' },
      { user: 'Rohan K.', rating: 4, comment: 'Good variety of internships. Premium worth it.', date: '2024-06-08', sentiment: 'positive' },
      { user: 'Sakshi V.', rating: 3, comment: 'Payment processing is slow. Took 2 days to confirm.', date: '2024-06-08', sentiment: 'neutral' },
      { user: 'Kiran R.', rating: 5, comment: 'Got hired through this platform! Life changing.', date: '2024-06-07', sentiment: 'positive' },
      { user: 'Tanvi S.', rating: 1, comment: 'Double charged! Refund process is terrible.', date: '2024-06-06', sentiment: 'negative' },
      { user: 'Vivek J.', rating: 4, comment: 'Great employer rating feature. Avoidled a bad company.', date: '2024-06-05', sentiment: 'positive' },
      { user: 'Ananya R.', rating: 5, comment: 'AI resume feedback is incredibly helpful for freshers.', date: '2024-06-04', sentiment: 'positive' },
    ],
    sentiment: { positive: 78, neutral: 15, negative: 7, totalReviews: 2345 },
  },
  tickets: [
    { id: 'TKT-001', user: 'Aarav S.', subject: 'Premium not activated after payment', status: 'resolved', priority: 'high', date: '2024-06-08' },
    { id: 'TKT-002', user: 'Divya N.', subject: 'Resume upload failure on mobile', status: 'in_progress', priority: 'high', date: '2024-06-09' },
    { id: 'TKT-003', user: 'Rohan K.', subject: 'Accidental credit purchase – refund request', status: 'open', priority: 'medium', date: '2024-06-10' },
    { id: 'TKT-004', user: 'Kiran R.', subject: 'Employer misrepresented internship location', status: 'in_progress', priority: 'high', date: '2024-06-07' },
    { id: 'TKT-005', user: 'Vivek J.', subject: 'UPI debit without order confirmation', status: 'open', priority: 'high', date: '2024-06-10' },
  ],
  employerRatings: [
    { company: 'Wipro Technologies', rating: 4.8, reviews: 128, trend: '+0.2' },
    { company: 'TCS', rating: 4.6, reviews: 203, trend: '+0.1' },
    { company: 'Infosys Ltd', rating: 4.7, reviews: 89, trend: '+0.3' },
    { company: 'DesignHub Studio', rating: 4.3, reviews: 67, trend: '-0.1' },
    { company: 'GrowFast Marketing', rating: 3.9, reviews: 112, trend: '+0.0' },
  ],
  resumeFeedbackSamples: [
    { section: 'Summary', issue: 'Generic objective statement detected', suggestion: 'Replace with a specific value proposition: "React developer with 2 internship projects delivering 40% performance gains"', severity: 'high' },
    { section: 'Experience', issue: 'Duties-based bullet points', suggestion: 'Add quantifiable achievements: "Reduced page load by 2.3s" vs "Improved performance"', severity: 'high' },
    { section: 'Skills', issue: 'Skills section missing ratings', suggestion: 'Group by proficiency: Expert (React, JS), Intermediate (Node.js), Beginner (AWS)', severity: 'medium' },
    { section: 'Education', issue: 'CGPA missing', suggestion: 'If CGPA ≥ 7.5, always include it. Recruiters scan for this.', severity: 'low' },
    { section: 'Format', issue: 'Resume is 3 pages', suggestion: 'Compress to 1 page for <3 years experience. Recruiters spend avg 6.2 seconds.', severity: 'high' },
  ],
};

export const SECURITY_DATA = {
  transactionLog: [
    { id: 'TXN-A1B2C3D4E5F6', user: 'aarav@gmail.com', amount: '₹589', method: 'Visa •4242', status: 'success', date: '2024-06-10 14:23' },
    { id: 'TXN-B2C3D4E5F6G7', user: 'pooja@gmail.com', amount: '₹4,719', method: 'UPI – PhonePe', status: 'success', date: '2024-06-09 10:11' },
    { id: 'TXN-C3D4E5F6G7H8', user: 'priya@techcorp.io', amount: '₹2,358', method: 'Net Banking – HDFC', status: 'success', date: '2024-06-08 16:45' },
    { id: 'TXN-D4E5F6G7H8I9', user: 'neha@finvest.in', amount: '₹9,999', method: 'Visa •9090', status: 'success', date: '2024-06-07 09:32' },
    { id: 'TXN-E5F6G7H8I9J0', user: 'sakshi@gmail.com', amount: '₹589', method: 'Mastercard •7878', status: 'failed', date: '2024-06-06 11:22' },
  ],
  loginAttempts: [
    { email: 'admin@careerconnect.io', ip: '192.168.1.105', status: 'failed', reason: 'Wrong password', time: '2024-06-10 02:14' },
    { email: 'priya@techcorp.io', ip: '45.67.89.123', status: 'failed', reason: 'Wrong password (3rd attempt)', time: '2024-06-10 03:47' },
    { email: 'unknown@hacker.ru', ip: '185.220.101.45', status: 'blocked', reason: 'Rate limit exceeded (50 attempts)', time: '2024-06-10 04:12' },
    { email: 'aarav@gmail.com', ip: '103.21.58.47', status: 'failed', reason: 'Account not verified', time: '2024-06-09 21:33' },
    { email: 'unknown@spam.com', ip: '185.199.110.1', status: 'blocked', reason: 'Known malicious IP – blacklisted', time: '2024-06-09 18:01' },
  ],
  securityScore: 84,
  practices: [
    { name: 'Password Hashing', detail: 'bcrypt with cost factor 12 – industry standard', status: 'active', icon: '🔐' },
    { name: 'JWT Authentication', detail: '7-day expiry, HS256 signing', status: 'active', icon: '🎫' },
    { name: 'HTTPS / TLS 1.3', detail: 'All API calls encrypted in transit.', status: 'active', icon: '🔒' },
    { name: 'Input Validation', detail: 'express-validator on all routes', status: 'active', icon: '✅' },
    { name: 'Rate Limiting', detail: 'Login: 5 attempts/15min (Redis-backed)', status: 'active', icon: '🛡️' },
    { name: 'CORS Policy', detail: 'Whitelist: careerconnect.io only', status: 'active', icon: '🌐' },
    { name: 'Two-Factor Auth (2FA)', detail: 'TOTP for admin. Optional for users.', status: 'partial', icon: '📱' },
    { name: 'GDPR Compliance', detail: 'Data export, right-to-erasure, cookie consent', status: 'active', icon: '🇪🇺' },
    { name: 'Resume Virus Scanner', detail: 'PDFs scanned via ClamAV', status: 'active', icon: '🔍' },
    { name: 'PCI-DSS Compliance', detail: 'Tokenised by Razorpay. Cards never stored.', status: 'active', icon: '💳' },
  ],
};

export const EMPLOYER_DATA = {
  postedJobs: MOCK_JOBS.filter(j => ['1','2','3','4','5'].includes(j._id)).map((j) => ({
    ...j,
    applicants: [
      { name: 'Aarav Singh', matchScore: 92, status: 'shortlisted', skills: ['React', 'Node.js', 'MongoDB'], atsScore: 84, rating: 4.5, phone: '+91 98765 43210' },
      { name: 'Vivek Joshi', matchScore: 87, status: 'pending', skills: ['React', 'TypeScript', 'GraphQL'], atsScore: 78, rating: null, phone: '+91 87654 32109' },
      { name: 'Pooja Desai', matchScore: 71, status: 'pending', skills: ['Python', 'ML', 'TensorFlow'], atsScore: 65, rating: null, phone: '+91 76543 21098' },
    ],
  })),
  referrals: { sent: 147, accepted: 43, pendingReward: '₹21,500', totalEarned: '₹62,000', link: 'https://careerconnect.io/r/EMPLOYER-ABC123' },
  verification: { email: true, phone: true, website: false, social: true },
  subscription: { plan: 'Pro', expiresAt: '2024-07-31', creditsRemaining: 14 },
};

export const SEEKER_DATA = {
  applications: [
    { jobTitle: 'Full Stack Developer Intern', company: 'TechCorp Solutions', status: 'shortlisted', date: '2024-06-05', stipend: 15000, jobId: '1' },
    { jobTitle: 'Cloud Infrastructure Engineer', company: 'Infosys Ltd', status: 'pending', date: '2024-06-03', salary: 1200000, jobId: '5' },
    { jobTitle: 'Python/ML Engineer Intern', company: 'Wipro Technologies', status: 'rejected', date: '2024-06-01', stipend: 20000, jobId: '8' },
  ],
  savedJobs: MOCK_JOBS.filter(j => ['2','3','4'].includes(j._id)),
  atsScore: 74,
  followedCompanies: ['Infosys Ltd', 'Razorpay', 'TCS'],
  referrals: { sent: 23, conversions: 7, creditsEarned: '₹3,500', link: 'https://careerconnect.io/r/SEEKER-XYZ789' },
};
