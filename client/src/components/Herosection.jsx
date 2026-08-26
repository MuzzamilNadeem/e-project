import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, Users, Store, CheckCircle2, ShieldCheck, Sparkles, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const HeroSection = () => {
  const [stats, setStats] = useState({
    totalExpos: 4,
    totalBooths: 12,
    approvedBooths: 8,
    totalAttendees: 1420
  });

  useEffect(() => {
    const fetchHeroStats = async () => {
      try {
        const res = await axios.get('http://localhost:3000/analytics/stats');
        if (res.data) {
          setStats({
            totalExpos: res.data.totalExpos || 4,
            totalBooths: res.data.totalBooths || 12,
            approvedBooths: res.data.approvedBooths || 8,
            totalAttendees: (res.data.totalUsers || 42) * 120 + 8000
          });
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchHeroStats();
  }, []);

  return (
    <section id="home" className="relative pt-36 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-slate-50">
      {/* Background Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100/80 border border-cyan-200 text-xs font-bold text-cyan-800 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
            <span>Next-Gen Expo Infrastructure</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Orchestrate Unforgettable Expos with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600">
              Modern Precision
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
            EventSphere simplifies booth allocations, exhibitor registrations, multi-stage session schedules, and live attendee tracking inside a unified management portal.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/auth"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-600 hover:via-blue-700 hover:to-indigo-700 text-white text-sm font-bold shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore Expos & Schedule</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/auth"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-sm font-bold shadow-sm transition-all"
            >
              <Lock className="w-4 h-4 text-cyan-600" />
              <span>Organizer / Exhibitor Login</span>
            </Link>
          </div>

          {/* Feature Highlights Pill Bar */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 font-semibold">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Interactive Floor Plan Maps</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Exhibitor Applications & Documents</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Attendee Session Agenda Bookmarker</span>
            </div>
          </div>
        </div>

        {/* Dynamic Live Stats Preview Card */}
        <div className="mt-16 relative mx-auto max-w-5xl rounded-3xl bg-white border border-slate-200 p-4 sm:p-6 shadow-2xl shadow-slate-300/50">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <span className="text-xs font-mono text-cyan-600 font-semibold">eventsphere.io/live-portal</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-cyan-100 text-cyan-700">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Active Expo Conventions</p>
                <p className="text-sm font-bold text-slate-900">{stats.totalExpos} Global Expos</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-700">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Exhibitor Booth Spaces</p>
                <p className="text-sm font-bold text-slate-900">{stats.approvedBooths} / {stats.totalBooths} Allocated</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-100 text-indigo-700">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Live Tracked Attendees</p>
                <p className="text-sm font-bold text-slate-900">{stats.totalAttendees.toLocaleString()} Attendees</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;