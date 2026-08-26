import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Users,
  TrendingUp,
  Store,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Plus,
  ChevronRight,
  Sparkles,
  Building
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { io } from 'socket.io-client';

const Dashboard = () => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [recentApplications, setRecentApplications] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [statsData, setStatsData] = useState(null);

  const role = user?.role || 'Admin';

  const fetchData = async () => {
    try {
      const [appsRes, sessRes, statsRes] = await Promise.all([
        axios.get('http://localhost:3000/booth/applications'),
        axios.get('http://localhost:3000/getsession'),
        axios.get('http://localhost:3000/analytics/stats')
      ]);

      setRecentApplications(appsRes.data || []);
      if (sessRes.data?.schedule) {
        setUpcomingSessions(sessRes.data.schedule);
      }
      setStatsData(statsRes.data || {});
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();

    const socket = io('http://localhost:3000');
    socket.on('booth_updated', () => fetchData());
    socket.on('expo_updated', () => fetchData());
    socket.on('schedule_updated', () => fetchData());

    return () => {
      socket.disconnect();
    };
  }, []);

  const adminStats = [
    { label: 'Active Expos', value: `${statsData?.totalExpos || 4} Events`, change: 'Live Sync Active', icon: Calendar, color: 'text-cyan-600', bg: 'bg-cyan-100 border-cyan-200' },
    { label: 'Booth Applications', value: `${statsData?.totalBooths || 12}`, change: `${statsData?.pendingBooths || 0} Pending Review`, icon: Store, color: 'text-blue-600', bg: 'bg-blue-100 border-blue-200' },
    { label: 'Scheduled Sessions', value: `${statsData?.totalSessions || 8}`, change: 'Capacity Filled', icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-100 border-indigo-200' },
    { label: 'Registered Platform Users', value: `${statsData?.totalUsers || 42}`, change: `${statsData?.totalExhibitors || 14} Exhibitors`, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-100 border-emerald-200' },
  ];

  const exhibitorStats = [
    { label: 'Your Booth Allocation', value: 'Booth A-01', change: 'Confirmed & Approved', icon: Building, color: 'text-cyan-600', bg: 'bg-cyan-100 border-cyan-200' },
    { label: 'Showcased Products', value: '3 Products', change: '1 Featured LLM Engine', icon: Store, color: 'text-blue-600', bg: 'bg-blue-100 border-blue-200' },
    { label: 'Scheduled 1-on-1s', value: '6 Meetings', change: 'Next at 11:30 AM', icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-100 border-indigo-200' },
    { label: 'Document Status', value: '3 Verified', change: 'Tax & License Clear', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100 border-emerald-200' },
  ];

  const getStats = () => {
    if (role === 'Exhibitor') return exhibitorStats;
    return adminStats;
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white shadow-xl relative overflow-hidden">
        <div className="space-y-1 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-xs font-bold text-white backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{role.toUpperCase()} CONTROL CENTER</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {user?.name || 'Organizer'}!
          </h1>
          <p className="text-xs sm:text-sm text-cyan-100 max-w-xl">
            {role === 'Exhibitor'
              ? 'Manage your booth allocation, showcased products, document verifications, and real-time chat.'
              : 'Real-time event tracking, booth space allocations, exhibitor requests, and attendee analytics.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          {role !== 'Exhibitor' ? (
            <Link
              to="/dashboard/expos"
              className="flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 text-cyan-600" />
              <span>Create Expo Event</span>
            </Link>
          ) : (
            <Link
              to="/dashboard/company-profile"
              className="flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Building className="w-4 h-4 text-cyan-600" />
              <span>Company Profile</span>
            </Link>
          )}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {getStats().map((stat, i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-cyan-400 transition-all duration-300 shadow-sm hover:shadow-md group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500">{stat.label}</span>
              <div className={`p-2.5 rounded-xl ${stat.bg} border group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 tracking-tight">{stat.value}</div>
            <div className="flex items-center gap-1 mt-1 text-xs font-bold text-emerald-600">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Section: Applications or Overview */}
        <div className="lg:col-span-2 rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {role === 'Exhibitor' ? 'Expo Hall Booth Allocations' : 'Exhibitor Applications & Registrations'}
              </h2>
              <p className="text-xs text-slate-500">Live directory and booth space assignments</p>
            </div>
            <Link
              to={role === 'Exhibitor' ? "/dashboard/floor-plan" : "/dashboard/exhibitors"}
              className="flex items-center gap-1 text-xs font-bold text-cyan-600 hover:text-cyan-700 transition-colors"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-500 border-b border-slate-100 pb-2">
                  <th className="pb-3 font-bold">Company Name</th>
                  <th className="pb-3 font-bold">Category</th>
                  <th className="pb-3 font-bold">Booth Assigned</th>
                  <th className="pb-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentApplications.slice(0, 5).map((app, idx) => (
                  <tr key={app._id || idx} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 font-bold text-slate-900 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700 font-bold text-xs">
                        {app.booth_company ? app.booth_company.charAt(0) : 'E'}
                      </div>
                      <div>
                        <span>{app.booth_company || 'Quantum AI Systems'}</span>
                      </div>
                    </td>
                    <td className="py-3 text-slate-600 font-medium">{app.booth_category || 'Technology'}</td>
                    <td className="py-3 text-slate-700 font-mono font-semibold">{app.booth_assigned || 'Unassigned'}</td>
                    <td className="py-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          app.booth_status === 'Approved'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : app.booth_status === 'Pending'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {app.booth_status === 'Approved' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                        {app.booth_status === 'Pending' && <AlertCircle className="w-3 h-3 text-amber-600" />}
                        {app.booth_status || 'Approved'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Timetable Overview Card */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Live Session Schedule</h2>
              <p className="text-xs text-slate-500">Today's active expo timetable</p>
            </div>
            <Link to="/dashboard/schedules" className="p-1 text-cyan-600 hover:text-cyan-700">
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {(upcomingSessions.length > 0 ? upcomingSessions.slice(0, 3) : [
              { sessionTopic: 'Keynote: The Future of Autonomous AI', speakerName: 'Dr. Sarah Connor', speakerTitle: 'AI Lead', time: '10:00 AM - 11:30 AM', location: 'Main Stage Hall A' },
              { sessionTopic: 'Exhibitor Spotlight: Green Energy Tech', speakerName: 'Marcus Vance', speakerTitle: 'CEO', time: '01:00 PM - 02:15 PM', location: 'Pavilion Room 3' },
            ]).map((session, idx) => (
              <div
                key={session._id || idx}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-cyan-700 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-600" />
                    {session.time}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-[10px] font-semibold">
                    {session.location}
                  </span>
                </div>
                <h3 className="text-xs font-bold text-slate-900">{session.sessionTopic}</h3>
                <p className="text-[11px] text-slate-500">Speaker: {session.speakerName} ({session.speakerTitle})</p>
              </div>
            ))}
          </div>

          <Link
            to="/dashboard/schedules"
            className="block text-center w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition-colors border border-slate-200"
          >
            Manage Complete Schedule
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
