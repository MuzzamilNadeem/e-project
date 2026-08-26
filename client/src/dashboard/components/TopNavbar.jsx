import React, { useState, useEffect } from 'react';
import {
  Search,
  Bell,
  Plus,
  Filter,
  Calendar as CalendarIcon,
  ChevronDown,
  Globe,
  CheckCircle2,
  MessageSquarePlus
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const TopNavbar = ({ onOpenFeedback }) => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const isAdmin = !user?.role || user.role === 'Admin' || user.role === 'Admin/Organizer';

  return (
    <header className="sticky top-0 z-20 h-16 w-full bg-white/90 backdrop-blur-xl border-b border-slate-200 px-6 flex items-center justify-between gap-4 shadow-xs">
      {/* Left: Search & Quick Actions */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search expos, exhibitors, sessions, or floor plans (Cmd + K)..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400
              focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500/40 transition-all"
          />
          <kbd className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono px-1.5 py-0.5 text-slate-500 bg-slate-200/80 rounded border border-slate-300">
            ⌘K
          </kbd>
        </div>

        <button className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors">
          <Filter className="w-3.5 h-3.5 text-cyan-600" />
          <span>Filter</span>
        </button>
      </div>

      {/* Right: Status Pill, Notifications, Quick Actions */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Live Region Indicator */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Real-time Engine Active</span>
        </div>

        {/* Global Event Selector Dropdown */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 cursor-pointer hover:bg-slate-200/80 transition-colors">
          <Globe className="w-3.5 h-3.5 text-cyan-600" />
          <span>Global Tech Expo 2026</span>
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </div>

        {/* Feedback Trigger Button */}
        <button
          onClick={onOpenFeedback}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-xs font-semibold text-slate-700 hover:text-cyan-700 transition-colors"
          title="Submit Feedback or Report Issue"
        >
          <MessageSquarePlus className="w-3.5 h-3.5 text-cyan-600" />
          <span>Feedback</span>
        </button>

        {/* Notification Center */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-500 rounded-full ring-2 ring-white animate-ping" />
          </button>

          {/* Notifications Dropdown Window */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-3 w-80 rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 space-y-3 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-sm font-bold text-slate-900">System Notifications</span>
                <span className="text-[10px] bg-cyan-100 text-cyan-700 px-2 py-0.5 rounded-full border border-cyan-200 font-bold">
                  2 Unread
                </span>
              </div>
              <div className="space-y-2">
                <div className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors text-xs flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-slate-800 font-semibold">Exhibitor Application Approved</p>
                    <span className="text-[10px] text-slate-500">CyberTech Solutions assigned Booth A-12</span>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors text-xs flex gap-3">
                  <CalendarIcon className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-slate-800 font-semibold">Schedule Updated</p>
                    <span className="text-[10px] text-slate-500">Keynote session time slot updated for Day 2</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Create Event Action - ADMIN ONLY */}
        {isAdmin && (
          <Link
            to="/dashboard/expos"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-600 hover:via-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Expo Event</span>
          </Link>
        )}
      </div>
    </header>
  );
};

export default TopNavbar;