# CareerConnect – MERN Stack Career Services Platform

A full-featured career services platform (Internshala clone with advanced ecommerce & CRM features) built as a MERN stack application for a university assignment.

## 🎯 Business Concepts Demonstrated

| Concept | Where to Find |
|---------|--------------|
| **Ecommerce** | Job listings as products, Cart, Checkout, Payment gateway |
| **Revenue Models** | Admin Dashboard → Revenue Model tab |
| **Marketing Strategies** | Admin Dashboard → Marketing tab |
| **CRM Strategy** | Admin Dashboard → CRM tab + Seeker/Employer dashboards |
| **Security** | Admin Dashboard → Security tab + Login/Signup pages |
| **e-Payment** | Checkout page + PaymentModal |
| **Entrepreneurship** | Business Model card on Home page |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (ESM support)
- MongoDB (local or Atlas)

### 1. Setup Environment Variables

```bash
# In server/ directory:
cp .env.example .env
# Edit .env and set your MONGO_URI and JWT_SECRET
```

### 2. Install Dependencies

```bash
# Server
cd server
npm install

# Client
cd ../client
npm install
```

### 3. Seed the Database

```bash
cd server
npm run seed
```

This creates:
- 1 Admin user
- 5 Employer users
- 10 Job Seeker users  
- 10 Jobs / Internships
- 20 Applications
- 15 Reviews
- 10 Complaints
- 5 Support Tickets
- 5 Sample Orders

### 4. Start the Application

**Terminal 1 – Backend:**
```bash
cd server
npm run dev
```
Server runs on http://localhost:5000

**Terminal 2 – Frontend:**
```bash
cd client
npm run dev
```
Client runs on http://localhost:5173

---

## 🔐 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@careerconnect.io | admin123 |
| **Job Seeker (Premium)** | aarav@gmail.com | pass1234 |
| **Job Seeker (Free)** | divya@gmail.com | pass1234 |
| **Employer** | priya@techcorp.io | pass1234 |
| **Employer** | rahul@growfast.com | pass1234 |

> 💡 **Quick Login**: The Login page has demo buttons to log in instantly without typing credentials.

---

## 📁 Project Structure

```
Assignment2/
├── client/                    # React + Vite frontend
│   └── src/
│       ├── components/        # Navbar, Footer, JobCard, PaymentModal, ProtectedRoute
│       ├── context/           # AuthContext (JWT), CartContext (shopping cart)
│       ├── data/              # mockData.js (all hardcoded dashboard data)
│       └── pages/
│           ├── Home.jsx       # Landing page with business model card
│           ├── Listings.jsx   # Job/internship browse with filters
│           ├── JobDetail.jsx  # Full job page with apply modal
│           ├── Cart.jsx       # Shopping cart (ecommerce)
│           ├── Checkout.jsx   # Billing form + payment simulation
│           ├── Login.jsx      # Auth with quick demo buttons
│           ├── Signup.jsx     # Role selection + password strength
│           ├── Pricing.jsx    # Premium plans + employer credits
│           ├── Privacy.jsx    # GDPR-compliant privacy policy
│           ├── Terms.jsx      # Terms of service
│           └── dashboards/
│               ├── SeekerDashboard.jsx    # Applications, CRM widgets, AI feedback
│               ├── EmployerDashboard.jsx  # Post jobs, candidate matching, referrals
│               └── AdminDashboard.jsx     # All 5 tabs (Revenue/Marketing/CRM/Security/Actions)
│
└── server/                    # Express + MongoDB backend
    ├── models/                # User, Job, Application, Review, Complaint, Ticket, Order
    ├── routes/                # auth, jobs, applications, payments, admin
    ├── middleware/            # auth.js (JWT + RBAC), validation.js
    ├── seed.js                # Database seeder
    └── server.js              # Express app entry point
```

---

## 💡 Assignment Quick Reference

### Revenue Model (4 Streams)
1. **Subscriptions** – ₹999/month premium from job seekers
2. **Transaction Fees** – 5% when candidate is hired through platform
3. **Advertising** – Featured job listings (₹18,000–₹37,000)
4. **Affiliate** – Coursera/Udemy course commission

### Marketing Strategy (5 Channels)
1. Referral Program – 28.7% conversion rate
2. Google Ads – 7.2x ROAS
3. Social Media – LinkedIn, Instagram, Twitter
4. Email Marketing – 32.4% open rate
5. Content Marketing / SEO Blog

### CRM Features
- Complaint categorisation → bar chart analysis
- Sentiment analysis (NLP mock) → 78% positive
- Employer rating system → aggregated from all reviews
- AI Resume Feedback (mock)
- Candidate Matching Score (skill-based algorithm)
- Support Ticket System (full CRUD)
- Feedback loop explanation

### Security Features
- bcrypt password hashing (cost factor 12)
- JWT authentication (7-day expiry)
- Role-Based Access Control (RBAC)
- Input validation (express-validator)
- Rate limiting (5 attempts/15min)
- HTTPS/TLS 1.3 enforcement
- 2FA toggle (demo)
- Resume virus scanner (ClamAV mock)
- GDPR compliance (Privacy + Terms pages)
- PCI-DSS tokenisation via Razorpay

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| State Management | React Context (Auth + Cart) |
| Charts | Recharts |
| HTTP Client | Axios |
| Backend | Node.js 18+, Express 4, ESM modules |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Validation | express-validator |
| Notifications | react-hot-toast |

All files are `.js` / `.jsx` — **no TypeScript**.
