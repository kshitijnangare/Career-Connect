import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout, isAdmin, isEmployer } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const dashboardPath = isAdmin ? '/admin' : isEmployer ? '/employer' : '/dashboard';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm shadow-lg group-hover:scale-110 transition-transform">
              CC
            </div>
            <span className="font-bold text-xl gradient-text">CareerConnect</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/jobs" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Browse Jobs</Link>
            <Link to="/pricing" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Pricing</Link>
            {user && (
              <Link to={dashboardPath} className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Dashboard</Link>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-400 hover:text-white transition-colors" id="cart-btn">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-9H5.4m0 0L7 13m0 0l-2.5 5M7 13l-2.5 5m0 0h13M17 18a1 1 0 100-2 1 1 0 000 2zm-8 0a1 1 0 100-2 1 1 0 000 2z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-sm font-semibold">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white leading-none">{user.name?.split(' ')[0]}</span>
                    <span className="text-xs text-gray-400 capitalize">{user.role}</span>
                  </div>
                </div>
                {user.isPremium && (
                  <span className="hidden md:inline badge bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-400 border border-yellow-500/30">
                    ⭐ Premium
                  </span>
                )}
                <button onClick={logout} className="btn-secondary text-sm px-3 py-1.5" id="logout-btn">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-sm px-4 py-2" id="login-btn">Login</Link>
                <Link to="/signup" className="btn-primary text-sm px-4 py-2" id="signup-btn">Sign Up Free</Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button className="md:hidden p-2 text-gray-400 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-white/10 px-4 py-3 space-y-2 animate-fade-in">
          <Link to="/jobs" className="block py-2 text-gray-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>Browse Jobs</Link>
          <Link to="/pricing" className="block py-2 text-gray-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>Pricing</Link>
          {user && (
            <Link to={dashboardPath} className="block py-2 text-gray-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>Dashboard</Link>
          )}
        </div>
      )}
    </nav>
  );
}
