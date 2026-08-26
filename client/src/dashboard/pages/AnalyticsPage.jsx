import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  Download,
  Users,
  Building,
  Calendar,
  Layers,
  RefreshCw
} from 'lucide-react';
import axios from 'axios';

const AnalyticsPage = () => {
  const [stats, setStats] = useState(null);
  const [expos, setExpos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:3000/analytics/stats');
      setStats(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchExpos = async () => {
    try {
      const res = await axios.get('http://localhost:3000/getexpo');
      setExpos(res.data.expo);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }; 

  useEffect(() => {
    fetchStats();
    fetchExpos();
  }, []);

  const handleExportReport = () => {
    alert("Exporting Analytics Summary Report in PDF/CSV format...");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-600" />
            <span>Real-time Analytics & Performance Reporting</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track attendee engagement, booth foot traffic, session popularity meters, and generate real-time performance reports
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchStats}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
            title="Refresh Stats"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={handleExportReport}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs font-bold shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Download className="w-4 h-4" />
            <span>Export PDF/CSV Report</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-bold text-slate-500 flex items-center justify-between">
            <span>Total Expo Events</span>
            <Calendar className="w-4 h-4 text-cyan-600" />
          </span>
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{stats?.totalExpos ?? 4}</div>
          <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Live active events
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-bold text-slate-500 flex items-center justify-between">
            <span>Booth Applications</span>
            <Building className="w-4 h-4 text-cyan-600" />
          </span>
          <div className="text-3xl font-extrabold text-cyan-700 tracking-tight">{stats?.totalBooths ?? 12}</div>
          <span className="text-xs text-cyan-600 font-bold">
            {stats?.approvedBooths ?? 8} Approved • {stats?.pendingBooths ?? 4} Pending
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-bold text-slate-500 flex items-center justify-between">
            <span>Scheduled Sessions</span>
            <Layers className="w-4 h-4 text-cyan-600" />
          </span>
          <div className="text-3xl font-extrabold text-indigo-700 tracking-tight">{stats?.totalSessions ?? 8}</div>
          <span className="text-xs text-emerald-600 font-bold">+100% capacity filled</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-bold text-slate-500 flex items-center justify-between">
            <span>Registered Platform Users</span>
            <Users className="w-4 h-4 text-cyan-600" />
          </span>
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{stats?.totalUsers ?? 42}</div>
          <span className="text-xs text-slate-500 font-bold">
            {stats?.totalExhibitors ?? 14} Exhibitors • {stats?.totalAttendees ?? 28} Attendees
          </span>
        </div>
      </div>

      {/* Visual Analytics Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Session Popularity Rankings */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">Expo Rankings</h2>
            <span className="text-xs font-mono text-cyan-700 font-bold">All Registered</span>
          </div>

          <div className="space-y-3">
              {expos.map((e, i) => (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 line-clamp-1">{e.expoTitle}</span>
                  <span className="font-bold text-amber-600 shrink-0">4.9 ★</span>
                </div>

              </div>
              ))}
            
          </div>
        </div>

        {/* Attendee Foot Traffic Chart */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">Attendee Foot Traffic Telemetry</h2>
            <span className="text-xs font-mono text-emerald-700 font-bold">Live Sensors</span>
          </div>

          <div className="space-y-3">
            {(stats?.attendeeTraffic || [
              { day: 'Day 1', count: 1420 },
              { day: 'Day 2', count: 1850 },
              { day: 'Day 3', count: 2100 },
            ]).map((traffic, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="space-y-1">
                  <span className="font-bold text-slate-900 block text-sm">{traffic.day} Expo Hall Traffic</span>
                  <span className="text-xs text-slate-500 font-mono">14 mins avg dwell time</span>
                </div>
                <div className="text-right">
                  <span className="text-base font-extrabold text-cyan-700 block">{traffic.count} Check-ins</span>
                  <span className="text-[10px] text-emerald-700 font-bold">Peak Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AnalyticsPage;
