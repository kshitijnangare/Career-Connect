import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gray-950/80 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-xs">CC</div>
              <span className="font-bold gradient-text">CareerConnect</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">India's fastest-growing career platform. Connecting 500K+ students with 10K+ employers.</p>
            <div className="flex gap-3 mt-4">
              {['🔗', '🐦', '📘', '▶️'].map((icon, i) => (
                <button key={i} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm transition-colors">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* For Job Seekers */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Job Seekers</h4>
            <ul className="space-y-2">
              {['Browse Internships', 'Browse Full-Time Jobs', 'Premium Plans', 'AI Resume Feedback', 'Career Blog'].map((item) => (
                <li key={item}><Link to="/jobs" className="text-gray-400 hover:text-white text-sm transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Employers</h4>
            <ul className="space-y-2">
              {['Post a Job', 'Buy Posting Credits', 'Candidate Search', 'Employer Dashboard', 'Featured Listings'].map((item) => (
                <li key={item}><Link to="/employer" className="text-gray-400 hover:text-white text-sm transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {[['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['About Us', '/'], ['Contact', '/'], ['Security', '/']].map(([label, path]) => (
                <li key={label}><Link to={path} className="text-gray-400 hover:text-white text-sm transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 CareerConnect. All rights reserved. Made with ❤️ for students.</p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>All systems operational</span>
            <span>🔒 SSL Secured</span>
            <span>🇮🇳 Made in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
