import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Lock, Shield, User, LogOut, MessageSquarePlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ onOpenFeedback }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = () => {
      const saved = localStorage.getItem('user');
      if (saved) setUser(JSON.parse(saved));
      else setUser(null);
    };

    checkUser();
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const isPortalUser = user?.role === 'Admin' || user?.role === 'Admin/Organizer' || user?.role === 'Exhibitor';
  const isAttendee = user?.role === 'Attendee';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4">
      <div className="max-w-7xl mx-auto rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-lg shadow-slate-200/50 px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-300">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex flex-col">
            <img src="./logoEvent.png" width={80} />
          </div>
        </Link>

        {/* Public Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <Link to="/" className="hover:text-cyan-600 transition-colors py-1">
            Home
          </Link>
          <Link to="/about" className="hover:text-cyan-600 transition-colors py-1">
            About EventSphere
          </Link>
          {isAttendee && (
            <button
              onClick={onOpenFeedback}
              className="flex items-center gap-1.5 text-cyan-700 hover:text-cyan-800 font-bold transition-colors py-1"
            >
              <MessageSquarePlus className="w-4 h-4 text-cyan-600" />
              <span>Give Feedback</span>
            </button>
          )}
        </nav>

        {/* CTA & User Status Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              {/* User Profile Tag */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs">
                <div className="w-6 h-6 rounded-lg bg-cyan-500 text-white font-bold flex items-center justify-center text-[11px]">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-bold text-slate-900 leading-none">{user.name}</span>
                  <span className="text-[10px] text-cyan-600 font-semibold leading-tight">{user.role}</span>
                </div>
              </div>

              {/* Portal Dashboard Button (Admins / Exhibitors) */}
              {isPortalUser && (
                <Link
                  to="/dashboard"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold shadow-md shadow-cyan-500/20 hover:scale-[1.02] transition-all"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </Link>
              )}

              {/* Sign Out Button */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors"
                title="Sign Out of Account"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/auth"
                className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-cyan-600 hover:bg-slate-100 rounded-xl transition-all border border-slate-200"
              >
                Sign In
              </Link>
              <Link
                to="/auth"
                className="flex items-center gap-2 px-4.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-600 hover:via-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Portal Login / Register</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-7xl mx-auto rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200 p-6 flex flex-col gap-4 text-slate-700 text-sm font-semibold shadow-xl">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-600 py-1">Home</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-600 py-1">About Us</Link>

          {user ? (
            <>
              <div className="p-3 rounded-xl bg-slate-100 text-xs font-bold text-slate-800 flex justify-between items-center">
                <span>{user.name} ({user.role})</span>
                {isPortalUser && (
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="text-cyan-600 hover:underline">
                    Dashboard →
                  </Link>
                )}
              </div>
              <button
                onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                className="text-center py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <hr className="border-slate-200 my-2" />
              <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="text-center py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold shadow-md shadow-cyan-500/20">Sign In / Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;