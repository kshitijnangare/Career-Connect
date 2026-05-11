/**
 * seed.js – Populates the database with realistic mock data.
 * Run: npm run seed
 * This demonstrates how the platform works out-of-the-box for assignment purposes.
 */
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

import User from './models/User.js';
import Job from './models/Job.js';
import Application from './models/Application.js';
import Review from './models/Review.js';
import Complaint from './models/Complaint.js';
import Ticket from './models/Ticket.js';
import Order from './models/Order.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/careerconnect';

const hash = (pw) => bcrypt.hash(pw, 12);

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('📦  Connected to MongoDB');

  // Clear existing data
  await Promise.all([
    User.deleteMany(),
    Job.deleteMany(),
    Application.deleteMany(),
    Review.deleteMany(),
    Complaint.deleteMany(),
    Ticket.deleteMany(),
    Order.deleteMany(),
  ]);
  console.log('🗑   Cleared existing data');

  // ── Admin ──────────────────────────────────────────────
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@careerconnect.io',
    password: await hash('admin123'),
    role: 'admin',
    isPremium: true,
  });

  // ── Employers ──────────────────────────────────────────
  const employerData = [
    { name: 'Priya Sharma', email: 'priya@techcorp.io', company: 'TechCorp Solutions', postingCredits: 10 },
    { name: 'Rahul Mehta', email: 'rahul@growfast.com', company: 'GrowFast Marketing', postingCredits: 5 },
    { name: 'Neha Gupta', email: 'neha@finvest.in', company: 'FinVest Capital', postingCredits: 8 },
    { name: 'Arjun Patel', email: 'arjun@designhub.co', company: 'DesignHub Studio', postingCredits: 6 },
    { name: 'Meera Iyer', email: 'meera@cloudops.tech', company: 'CloudOps Tech', postingCredits: 12 },
  ];

  const employers = await Promise.all(
    employerData.map(({ name, email, company, postingCredits }) =>
      User.create({ name, email, password: bcrypt.hashSync('pass1234', 12), role: 'employer', company, postingCredits })
    )
  );

  // ── Job Seekers ─────────────────────────────────────────
  const seekerData = [
    { name: 'Aarav Singh', email: 'aarav@gmail.com', skills: ['React', 'Node.js', 'MongoDB'] },
    { name: 'Divya Nair', email: 'divya@gmail.com', skills: ['Python', 'Data Analysis', 'SQL'] },
    { name: 'Rohan Kumar', email: 'rohan@gmail.com', skills: ['Marketing', 'SEO', 'Content Writing'] },
    { name: 'Sakshi Verma', email: 'sakshi@gmail.com', skills: ['Java', 'Spring Boot', 'AWS'] },
    { name: 'Kiran Reddy', email: 'kiran@gmail.com', skills: ['Figma', 'Adobe XD', 'Prototyping'] },
    { name: 'Tanvi Shah', email: 'tanvi@gmail.com', skills: ['Finance', 'Excel', 'Financial Modeling'] },
    { name: 'Vivek Joshi', email: 'vivek@gmail.com', skills: ['React', 'TypeScript', 'GraphQL'] },
    { name: 'Ananya Rao', email: 'ananya@gmail.com', skills: ['HR', 'Recruitment', 'LinkedIn'] },
    { name: 'Nikhil Bhat', email: 'nikhil@gmail.com', skills: ['Sales', 'CRM', 'Negotiation'] },
    { name: 'Pooja Desai', email: 'pooja@gmail.com', skills: ['Python', 'Machine Learning', 'TensorFlow'] },
  ];

  const seekers = await Promise.all(
    seekerData.map(({ name, email, skills }) =>
      User.create({ name, email, password: bcrypt.hashSync('pass1234', 12), role: 'seeker', skills, isPremium: email === 'aarav@gmail.com', premiumExpiry: email === 'aarav@gmail.com' ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) : null })
    )
  );

  // ── Jobs / Internships ──────────────────────────────────
  const jobsData = [
    {
      title: 'Full Stack Developer Intern',
      company: 'TechCorp Solutions',
      type: 'internship',
      category: 'IT',
      stipend: 15000,
      location: 'Bangalore',
      isRemote: false,
      duration: '3 months',
      description: 'Join our agile team to build scalable web applications using React and Node.js. Work on real production code from day one.',
      requirements: ['B.Tech/MCA in CS or related field', 'Proficiency in JavaScript', 'Knowledge of REST APIs'],
      skills: ['React', 'Node.js', 'MongoDB', 'Express'],
      perks: ['Free lunch', 'Letter of recommendation', 'Pre-placement offer'],
      openings: 5,
      isFeatured: true,
      postedBy: employers[0]._id,
    },
    {
      title: 'Digital Marketing Intern',
      company: 'GrowFast Marketing',
      type: 'internship',
      category: 'Marketing',
      stipend: 8000,
      location: 'Mumbai',
      isRemote: true,
      duration: '2 months',
      description: 'Help us grow brand presence across social media channels, run Google Ads campaigns, and produce SEO-driven content.',
      requirements: ['Any graduation', 'Passion for digital marketing'],
      skills: ['SEO', 'Content Writing', 'Google Ads', 'Social Media'],
      perks: ['Work from home', 'Performance bonus', 'Certificate'],
      openings: 3,
      isFeatured: true,
      postedBy: employers[1]._id,
    },
    {
      title: 'Finance Analyst Intern',
      company: 'FinVest Capital',
      type: 'internship',
      category: 'Finance',
      stipend: 12000,
      location: 'Delhi',
      isRemote: false,
      duration: '6 months',
      description: 'Assist our analysts in financial modelling, portfolio management, and market research. Exposure to PE/VC industry.',
      requirements: ['MBA Finance or B.Com', 'Strong Excel skills'],
      skills: ['Finance', 'Excel', 'Financial Modeling', 'Bloomberg'],
      perks: ['Mentorship from CFA charterholders', 'PPO possibility', 'Networking events'],
      openings: 2,
      isPremiumOnly: true,
      postedBy: employers[2]._id,
    },
    {
      title: 'UI/UX Design Intern',
      company: 'DesignHub Studio',
      type: 'internship',
      category: 'Design',
      stipend: 10000,
      location: 'Pune',
      isRemote: true,
      duration: '3 months',
      description: 'Create wireframes, prototypes, and high-fidelity designs for SaaS products. Collaborate directly with the product team.',
      requirements: ['Portfolio required', 'Knowledge of Figma/Adobe XD'],
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      perks: ['Remote work', 'Portfolio enhancement', 'Certificate'],
      openings: 4,
      isFeatured: true,
      postedBy: employers[3]._id,
    },
    {
      title: 'Cloud Infrastructure Engineer',
      company: 'CloudOps Tech',
      type: 'job',
      category: 'IT',
      salary: 1200000,
      location: 'Hyderabad',
      isRemote: false,
      description: 'Manage and scale our AWS infrastructure, implement CI/CD pipelines, and ensure 99.9% uptime for 50+ microservices.',
      requirements: ['3+ years experience', 'AWS/Azure certification', 'DevOps knowledge'],
      skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
      perks: ['ESOPs', 'Health insurance', '5-day week', 'Flexible hours'],
      openings: 2,
      isFeatured: true,
      isPremiumOnly: true,
      postedBy: employers[4]._id,
    },
    {
      title: 'Business Development Executive',
      company: 'GrowFast Marketing',
      type: 'job',
      category: 'Sales',
      salary: 600000,
      location: 'Mumbai',
      isRemote: false,
      description: 'Drive B2B sales for our digital marketing agency. Hunt new clients, build relationships, and achieve revenue targets.',
      requirements: ['1-3 years B2B sales experience', 'Strong communication'],
      skills: ['Sales', 'CRM', 'Negotiation', 'Lead Generation'],
      perks: ['Uncapped commission', 'Health insurance', 'Travel allowance'],
      openings: 3,
      postedBy: employers[1]._id,
    },
    {
      title: 'HR Generalist',
      company: 'TechCorp Solutions',
      type: 'job',
      category: 'HR',
      salary: 500000,
      location: 'Bangalore',
      isRemote: false,
      description: 'Handle end-to-end recruitment, onboarding, payroll, and employee engagement initiatives for a 200+ person tech company.',
      requirements: ['MBA HR or equivalent', '1-2 years experience'],
      skills: ['HR', 'Recruitment', 'LinkedIn', 'HRMS', 'Payroll'],
      perks: ['5-day week', 'Annual bonus', 'Learning budget'],
      openings: 1,
      postedBy: employers[0]._id,
    },
    {
      title: 'Python/ML Engineer Intern',
      company: 'CloudOps Tech',
      type: 'internship',
      category: 'IT',
      stipend: 20000,
      location: 'Hyderabad',
      isRemote: true,
      duration: '6 months',
      description: 'Build and deploy ML models for anomaly detection in cloud infrastructure. Work with TensorFlow, PyTorch and real production data.',
      requirements: ['B.Tech CS or Data Science', 'Python proficiency', 'ML fundamentals'],
      skills: ['Python', 'Machine Learning', 'TensorFlow', 'Scikit-learn'],
      perks: ['Highest stipend tier', 'Research paper co-authorship opportunity', 'PPO'],
      openings: 2,
      isFeatured: true,
      isPremiumOnly: true,
      postedBy: employers[4]._id,
    },
    {
      title: 'Content Marketing Specialist',
      company: 'DesignHub Studio',
      type: 'job',
      category: 'Marketing',
      salary: 450000,
      location: 'Remote',
      isRemote: true,
      isPartTime: true,
      description: 'Create compelling blog posts, case studies, and social content that drives organic traffic and positions us as a design thought leader.',
      requirements: ['Portfolio of writing samples', 'SEO knowledge'],
      skills: ['Content Writing', 'SEO', 'WordPress', 'Social Media'],
      perks: ['100% remote', 'Flexible hours', 'Creative freedom'],
      openings: 2,
      postedBy: employers[3]._id,
    },
    {
      title: 'Investment Banking Analyst',
      company: 'FinVest Capital',
      type: 'job',
      category: 'Finance',
      salary: 1800000,
      location: 'Mumbai',
      isRemote: false,
      description: 'Model complex financial transactions, prepare pitch decks for M&A and IPO advisory mandates, and interact with clients.',
      requirements: ['MBA from top-tier institute', 'CFA Level 1 preferred', 'Excel/VBA expertise'],
      skills: ['Finance', 'Financial Modeling', 'Excel', 'Bloomberg', 'CFA'],
      perks: ['Top-tier salary', 'Signing bonus', 'International exposure', 'Fast-track promotion'],
      openings: 1,
      isFeatured: true,
      isPremiumOnly: true,
      postedBy: employers[2]._id,
    },
  ];

  const jobs = await Job.insertMany(jobsData);
  console.log(`💼  Inserted ${jobs.length} jobs`);

  // ── Applications ────────────────────────────────────────
  const applicationData = [
    { job: jobs[0]._id, applicant: seekers[0]._id, status: 'shortlisted', matchScore: 92, coverLetter: 'I am passionate about full stack development and have built 3 React projects.' },
    { job: jobs[0]._id, applicant: seekers[6]._id, status: 'pending', matchScore: 87, coverLetter: 'Looking to apply my React/TS skills in a production environment.' },
    { job: jobs[1]._id, applicant: seekers[2]._id, status: 'shortlisted', matchScore: 78, coverLetter: 'I have managed social media for 2 brands and run Google Ads campaigns.' },
    { job: jobs[1]._id, applicant: seekers[8]._id, status: 'rejected', matchScore: 45, coverLetter: 'Eager to learn digital marketing from the ground up.' },
    { job: jobs[2]._id, applicant: seekers[5]._id, status: 'pending', matchScore: 88, coverLetter: 'Finance graduate with strong Excel and modeling experience.' },
    { job: jobs[3]._id, applicant: seekers[4]._id, status: 'hired', matchScore: 95, coverLetter: 'UI/UX designer with 2 years of freelance experience. Portfolio: portfolio.kiran.io' },
    { job: jobs[4]._id, applicant: seekers[0]._id, status: 'pending', matchScore: 70, coverLetter: 'AWS Cloud Practitioner certified. Worked with Docker/K8s in internship.' },
    { job: jobs[4]._id, applicant: seekers[3]._id, status: 'shortlisted', matchScore: 82, coverLetter: 'AWS Solutions Architect with 3 years experience in enterprise Java apps.' },
    { job: jobs[5]._id, applicant: seekers[8]._id, status: 'pending', matchScore: 72, coverLetter: 'B2B sales experience at an ed-tech startup. Exceeded quota by 140%.' },
    { job: jobs[6]._id, applicant: seekers[7]._id, status: 'shortlisted', matchScore: 90, coverLetter: 'MBA HR. Currently managing recruitment for a 150-person company.' },
    { job: jobs[7]._id, applicant: seekers[1]._id, status: 'pending', matchScore: 80, coverLetter: 'Data Science graduate, published Kaggle notebook top 10% in ML competition.' },
    { job: jobs[7]._id, applicant: seekers[9]._id, status: 'pending', matchScore: 91, coverLetter: 'ML researcher with TensorFlow certifications and 2 research papers.' },
    { job: jobs[8]._id, applicant: seekers[2]._id, status: 'shortlisted', matchScore: 85, coverLetter: 'Content marketer with 50+ published articles and 10k monthly readers.' },
    { job: jobs[9]._id, applicant: seekers[5]._id, status: 'pending', matchScore: 76, coverLetter: 'CFA Level 1 cleared. MBA Finance from IIM. Passionate about IB.' },
    { job: jobs[0]._id, applicant: seekers[3]._id, status: 'rejected', matchScore: 40, coverLetter: 'Java developer looking to switch to full stack.' },
    { job: jobs[1]._id, applicant: seekers[4]._id, status: 'pending', matchScore: 60, coverLetter: 'Designer who also understands brand marketing.' },
    { job: jobs[2]._id, applicant: seekers[1]._id, status: 'pending', matchScore: 65, coverLetter: 'Data analyst with finance exposure via stock market modelling.' },
    { job: jobs[3]._id, applicant: seekers[6]._id, status: 'pending', matchScore: 55, coverLetter: 'Frontend developer with basic Figma knowledge.' },
    { job: jobs[5]._id, applicant: seekers[2]._id, status: 'hired', matchScore: 88, coverLetter: 'Marketing-to-sales transition candidate with best-in-class communication.' },
    { job: jobs[6]._id, applicant: seekers[9]._id, status: 'pending', matchScore: 50, coverLetter: 'ML engineer curious about the HR domain.' },
  ];

  await Application.insertMany(applicationData);
  // Update applicant counts
  for (const j of jobs) {
    const count = applicationData.filter((a) => a.job.toString() === j._id.toString()).length;
    await Job.findByIdAndUpdate(j._id, { applicantCount: count });
  }
  console.log('📝  Inserted 20 applications');

  // ── Reviews ─────────────────────────────────────────────
  const reviewsData = [
    { job: jobs[0]._id, company: 'TechCorp Solutions', reviewer: seekers[6]._id, reviewerName: 'Vivek J.', rating: 5, comment: 'Amazing work culture! Got a PPO. Highly recommend.', category: 'Overall', sentiment: 'positive' },
    { job: jobs[0]._id, company: 'TechCorp Solutions', reviewer: seekers[3]._id, reviewerName: 'Sakshi V.', rating: 3, comment: 'Good learning but workload was heavy.', category: 'Work Culture', sentiment: 'neutral' },
    { job: jobs[1]._id, company: 'GrowFast Marketing', reviewer: seekers[2]._id, reviewerName: 'Rohan K.', rating: 4, comment: 'Great exposure to real campaigns. Mentor was very supportive.', category: 'Interview Experience', sentiment: 'positive' },
    { job: jobs[2]._id, company: 'FinVest Capital', reviewer: seekers[5]._id, reviewerName: 'Tanvi S.', rating: 5, comment: 'Best internship experience. Worked on live PE deals.', category: 'Growth', sentiment: 'positive' },
    { job: jobs[3]._id, company: 'DesignHub Studio', reviewer: seekers[4]._id, reviewerName: 'Kiran R.', rating: 5, comment: 'Incredible team! My designs are now live in production.', category: 'Overall', sentiment: 'positive' },
    { job: jobs[4]._id, company: 'CloudOps Tech', reviewer: seekers[0]._id, reviewerName: 'Aarav S.', rating: 4, comment: 'Cutting-edge tech stack. Steep learning curve but worth it.', category: 'Growth', sentiment: 'positive' },
    { job: jobs[5]._id, company: 'GrowFast Marketing', reviewer: seekers[8]._id, reviewerName: 'Nikhil B.', rating: 2, comment: 'Stipend was delayed twice. Management was unresponsive.', category: 'Stipend', sentiment: 'negative' },
    { job: jobs[6]._id, company: 'TechCorp Solutions', reviewer: seekers[7]._id, reviewerName: 'Ananya R.', rating: 4, comment: 'Structured HR practices. Great onboarding process.', category: 'Work Culture', sentiment: 'positive' },
    { job: jobs[7]._id, company: 'CloudOps Tech', reviewer: seekers[1]._id, reviewerName: 'Divya N.', rating: 5, comment: 'Worked on real model deployment. Exceptional mentorship.', category: 'Growth', sentiment: 'positive' },
    { job: jobs[8]._id, company: 'DesignHub Studio', reviewer: seekers[2]._id, reviewerName: 'Rohan K.', rating: 3, comment: 'Good content work but pay could be higher for the output expected.', category: 'Stipend', sentiment: 'neutral' },
    { job: jobs[9]._id, company: 'FinVest Capital', reviewer: seekers[5]._id, reviewerName: 'Tanvi S.', rating: 5, comment: 'World-class mentors. Deal exposure at analyst level from day 1.', category: 'Overall', sentiment: 'positive' },
    { job: jobs[0]._id, company: 'TechCorp Solutions', reviewer: seekers[0]._id, reviewerName: 'Aarav S.', rating: 5, comment: 'The projects here accelerated my career by 2 years. Got a return offer!', category: 'Growth', sentiment: 'positive' },
    { job: jobs[1]._id, company: 'GrowFast Marketing', reviewer: seekers[4]._id, reviewerName: 'Kiran R.', rating: 4, comment: 'Creative agency with real client work. Perfect for freshers.', category: 'Interview Experience', sentiment: 'positive' },
    { job: jobs[3]._id, company: 'DesignHub Studio', reviewer: seekers[6]._id, reviewerName: 'Vivek J.', rating: 2, comment: 'Interview took 6 rounds and still no feedback. Poor process.', category: 'Interview Experience', sentiment: 'negative' },
    { job: jobs[4]._id, company: 'CloudOps Tech', reviewer: seekers[3]._id, reviewerName: 'Sakshi V.', rating: 5, comment: 'Best tech team I have worked with. ESOP package was generous.', category: 'Overall', sentiment: 'positive' },
  ];

  await Review.insertMany(reviewsData);
  console.log('⭐  Inserted 15 reviews');

  // ── Complaints ────────────────────────────────────────
  const complaintsData = [
    { user: seekers[0]._id, userName: 'Aarav S.', category: 'Payment Issue', description: 'My premium subscription was charged but not activated for 48 hours.', status: 'resolved', priority: 'critical' },
    { user: seekers[1]._id, userName: 'Divya N.', category: 'Application Bug', description: 'The application form crashes on mobile when uploading resume.', status: 'in_progress', priority: 'high' },
    { user: seekers[2]._id, userName: 'Rohan K.', category: 'Slow Loading', description: 'The job listing page takes 8+ seconds to load on 4G.', status: 'resolved', priority: 'medium' },
    { user: seekers[3]._id, userName: 'Sakshi V.', category: 'Payment Issue', description: 'Double charged for the same order. Need refund immediately.', status: 'flagged', priority: 'critical' },
    { user: seekers[4]._id, userName: 'Kiran R.', category: 'Incorrect Job Info', description: 'Job posted as remote but company insisted on-site after selection.', status: 'open', priority: 'high' },
    { user: seekers[5]._id, userName: 'Tanvi S.', category: 'Application Bug', description: 'Cannot see my application status even after 2 weeks.', status: 'in_progress', priority: 'medium' },
    { user: seekers[6]._id, userName: 'Vivek J.', category: 'Payment Issue', description: 'UPI payment timed out but money was debited.', status: 'flagged', priority: 'critical' },
    { user: seekers[7]._id, userName: 'Ananya R.', category: 'Slow Loading', description: 'Dashboard takes forever to load after login.', status: 'resolved', priority: 'low' },
    { user: seekers[8]._id, userName: 'Nikhil B.', category: 'Other', description: 'Received spam emails after signing up. Unsubscribe link broken.', status: 'in_progress', priority: 'medium' },
    { user: seekers[9]._id, userName: 'Pooja D.', category: 'Payment Issue', description: 'Credit card declined even though bank confirmed the transaction.', status: 'flagged', priority: 'critical' },
  ];

  await Complaint.insertMany(complaintsData);
  console.log('📋  Inserted 10 complaints');

  // ── Support Tickets ─────────────────────────────────────
  const ticketsData = [
    {
      user: seekers[0]._id, userName: 'Aarav S.', subject: 'Premium not activated after payment',
      description: 'I paid ₹999 for monthly premium but my dashboard still shows free plan.',
      category: 'Billing', status: 'resolved', priority: 'high',
      responses: [{ responder: 'Admin', message: 'We have manually activated your premium. Sorry for the inconvenience. Refund credited.', isAdmin: true }],
    },
    {
      user: seekers[1]._id, userName: 'Divya N.', subject: 'Cannot upload resume',
      description: 'The resume upload button is not working on Chrome mobile browser.',
      category: 'Technical', status: 'in_progress', priority: 'high',
      responses: [{ responder: 'Support', message: 'Our team is investigating. Expected resolution in 24 hours.', isAdmin: true }],
    },
    {
      user: seekers[2]._id, userName: 'Rohan K.', subject: 'Want refund for accidental purchase',
      description: 'I accidentally purchased 5 credits instead of premium subscription.',
      category: 'Billing', status: 'open', priority: 'medium', responses: [],
    },
    {
      user: seekers[4]._id, userName: 'Kiran R.', subject: 'Employer misrepresented job location',
      description: 'Job was listed as remote but employer demanded I relocate.',
      category: 'Application', status: 'in_progress', priority: 'high',
      responses: [{ responder: 'Admin', message: 'We have flagged this employer and are investigating. The job listing has been updated.', isAdmin: true }],
    },
    {
      user: seekers[6]._id, userName: 'Vivek J.', subject: 'UPI transaction failed but debited',
      description: 'Paid via PhonePe. Bank statement shows debit but order not created.',
      category: 'Billing', status: 'open', priority: 'high', responses: [],
    },
  ];

  await Ticket.insertMany(ticketsData);
  console.log('🎫  Inserted 5 tickets');

  // ── Sample Orders ───────────────────────────────────────
  const ordersData = [
    {
      user: seekers[0]._id,
      items: [{ name: 'Premium Monthly', type: 'premium_monthly', quantity: 1, price: 999 }],
      subtotal: 999, tax: 179.82, total: 1178.82,
      paymentMethod: 'card', paymentId: 'TXN-A1B2C3D4E5F6', paymentStatus: 'success',
      grantedPremium: true, grantedCredits: 0,
    },
    {
      user: seekers[9]._id,
      items: [{ name: 'Premium Annual', type: 'premium_annual', quantity: 1, price: 7999 }],
      subtotal: 7999, tax: 1439.82, total: 9438.82,
      paymentMethod: 'upi', paymentId: 'TXN-B2C3D4E5F6G7', paymentStatus: 'success',
      grantedPremium: true, grantedCredits: 0,
    },
    {
      user: employers[0]._id,
      items: [{ name: '20 Job Posting Credits', type: 'credits_20', quantity: 1, price: 13699 }],
      subtotal: 13699, tax: 2465.82, total: 16164.82,
      paymentMethod: 'netbanking', paymentId: 'TXN-C3D4E5F6G7H8', paymentStatus: 'success',
      grantedPremium: false, grantedCredits: 20,
    },
    {
      user: employers[2]._id,
      items: [{ name: '5 Job Posting Credits', type: 'credits_5', quantity: 1, price: 3649 }],
      subtotal: 3649, tax: 656.82, total: 4305.82,
      paymentMethod: 'card', paymentId: 'TXN-D4E5F6G7H8I9', paymentStatus: 'success',
      grantedPremium: false, grantedCredits: 5,
    },
    {
      user: seekers[3]._id,
      items: [{ name: 'Premium Monthly', type: 'premium_monthly', quantity: 1, price: 999 }],
      subtotal: 999, tax: 179.82, total: 1178.82,
      paymentMethod: 'card', paymentId: 'TXN-E5F6G7H8I9J0', paymentStatus: 'failed',
      grantedPremium: false, grantedCredits: 0,
    },
  ];

  await Order.insertMany(ordersData);
  console.log('💰  Inserted 5 orders');

  console.log('\n✅  Database seeded successfully!\n');
  console.log('🔐  Login credentials:');
  console.log('    Admin:    admin@careerconnect.io / admin123');
  console.log('    Seeker:   aarav@gmail.com / pass1234 (Premium)');
  console.log('    Seeker:   divya@gmail.com / pass1234');
  console.log('    Employer: priya@techcorp.io / pass1234');
  console.log('    Employer: rahul@growfast.com / pass1234\n');

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
