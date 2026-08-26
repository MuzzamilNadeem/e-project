import React, { useState, useEffect } from 'react';
import {
  UserCheck,
  Search,
  Bookmark,
  Clock,
  MapPin,
  MessageSquare,
  Building,
  X
} from 'lucide-react';
import axios from 'axios';

const AttendeePortalPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [bookmarkedSessions, setBookmarkedSessions] = useState(['S-01']);
  const [appointmentModalExhibitor, setAppointmentModalExhibitor] = useState(null);
  const [exhibitors, setExhibitors] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Artificial Intelligence', 'Renewable Power', 'Health Tech', 'Automation', 'Technology'];

  const defaultExhibitors = [
    {
      id: 'E-1',
      name: 'Quantum AI Systems',
      category: 'Artificial Intelligence',
      booth: 'Booth A-14',
      location: 'Hall A - High Tech Pavilion',
      rating: '4.9 ★',
      description: 'Autonomous AI agents and quantum hardware solutions for enterprise workflows.',
    },
    {
      id: 'E-2',
      name: 'EcoGreen Energy Corp',
      category: 'Renewable Power',
      booth: 'Booth B-02',
      location: 'Hall B - Energy Pavilion',
      rating: '4.8 ★',
      description: 'Commercial microgrids, ultra-dense battery storage, and smart solar grids.',
    },
    {
      id: 'E-3',
      name: 'Apex Robotics Inc.',
      category: 'Automation',
      booth: 'Booth A-08',
      location: 'Hall A - Robotics Arena',
      rating: '4.9 ★',
      description: 'Collaborative industrial robot arms and autonomous warehouse rovers.',
    },
  ];

  const defaultSessions = [
    {
      id: 'S-01',
      title: 'Keynote: Generative AI Infrastructure',
      time: '09:30 AM - 11:00 AM',
      location: 'Grand Auditorium - Hall A',
      speaker: 'Dr. Sarah Connor',
    },
    {
      id: 'S-02',
      title: 'Panel Discussion: Clean Energy Microgrids',
      time: '11:30 AM - 01:00 PM',
      location: 'Pavilion Room 3',
      speaker: 'Marcus Vance & Panel',
    },
  ];

  const fetchAttendeeData = async () => {
    try {
      const [exRes, sessRes] = await Promise.all([
        axios.get('http://localhost:3000/exhibitors'),
        axios.get('http://localhost:3000/getsession')
      ]);

      if (exRes.data && exRes.data.length > 0) {
        const mappedExhibitors = exRes.data.map((ex, idx) => ({
          id: ex._id || `E-${idx}`,
          name: ex.auth_company || ex.auth_name,
          category: 'Technology',
          booth: `Booth A-0${idx + 1}`,
          location: 'Hall A - High Tech Pavilion',
          rating: '4.9 ★',
          description: ex.auth_description || 'Leading innovation vendor participating in EventSphere 2026.'
        }));
        setExhibitors([...mappedExhibitors, ...defaultExhibitors]);
      } else {
        setExhibitors(defaultExhibitors);
      }

      if (sessRes.data?.schedule && sessRes.data.schedule.length > 0) {
        const mappedSessions = sessRes.data.schedule.map((s, idx) => ({
          id: s._id || `S-0${idx}`,
          title: s.sessionTopic,
          time: s.time,
          location: s.location,
          speaker: `${s.speakerName} (${s.speakerTitle})`
        }));
        setSessions([...mappedSessions, ...defaultSessions]);
      } else {
        setSessions(defaultSessions);
      }
    } catch (err) {
      console.log(err);
      setExhibitors(defaultExhibitors);
      setSessions(defaultSessions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendeeData();
  }, []);

  const toggleBookmark = (sessionId) => {
    if (bookmarkedSessions.includes(sessionId)) {
      setBookmarkedSessions(bookmarkedSessions.filter(id => id !== sessionId));
    } else {
      setBookmarkedSessions([...bookmarkedSessions, sessionId]);
    }
  };

  const filteredExhibitors = exhibitors.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || e.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-cyan-600" />
            <span>Attendee Event & Exhibitor Directory</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Discover exhibitors, filter categories, bookmark sessions, and schedule direct 1-on-1 appointments
          </p>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-white border border-slate-200 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exhibitors by category, product, or keyword..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 custom-scrollbar text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-cyan-50 text-cyan-700 border border-cyan-200 shadow-xs'
                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Exhibitor Directory & Bookmarked Schedule Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Exhibitors Directory Cards */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center justify-between">
            <span>Exhibitors ({filteredExhibitors.length})</span>
            <span className="text-xs text-slate-500">Click to view details or book appointment</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredExhibitors.map((exhibitor) => (
              <div
                key={exhibitor.id}
                className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-cyan-400 transition-all duration-300 shadow-sm hover:shadow-md space-y-3 flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-700 text-[10px] font-extrabold border border-cyan-200">
                      {exhibitor.category}
                    </span>
                    <span className="text-xs font-bold text-amber-600">{exhibitor.rating}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
                    {exhibitor.name}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{exhibitor.description}</p>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1 font-mono">
                    <p className="flex items-center gap-2">
                      <Building className="w-3.5 h-3.5 text-cyan-600" />
                      <strong className="text-cyan-700">{exhibitor.booth}</strong>
                    </p>
                    <p className="flex items-center gap-2 text-[11px] text-slate-500 font-sans">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      <span>{exhibitor.location}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setAppointmentModalExhibitor(exhibitor)}
                  className="w-full py-2 rounded-xl bg-slate-100 hover:bg-cyan-50 text-cyan-700 border border-slate-200 hover:border-cyan-300 text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Request 1-on-1 Meeting</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bookmarked Agenda Schedule Sidebar */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-cyan-600" />
              <span>Your Agenda Bookmarks</span>
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 text-[10px] font-extrabold">
              {bookmarkedSessions.length} Saved
            </span>
          </div>

          <div className="space-y-3">
            {sessions.map((session) => {
              const isSaved = bookmarkedSessions.includes(session.id);
              return (
                <div
                  key={session.id}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-cyan-700 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {session.time}
                    </span>
                    <button
                      onClick={() => toggleBookmark(session.id)}
                      className={`p-1 rounded-lg transition-colors ${
                        isSaved ? 'text-amber-500 fill-amber-500' : 'text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                    </button>
                  </div>

                  <h4 className="font-bold text-slate-900">{session.title}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">Speaker: {session.speaker}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Appointment Request Modal */}
      {appointmentModalExhibitor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Schedule Appointment</h3>
              <button onClick={() => setAppointmentModalExhibitor(null)} className="text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Requesting a 15-minute 1-on-1 booth meeting with <strong>{appointmentModalExhibitor.name}</strong> at <strong>{appointmentModalExhibitor.booth}</strong>.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); alert("1-on-1 Meeting appointment request sent!"); setAppointmentModalExhibitor(null); }} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Preferred Meeting Time</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none">
                  <option>Day 1 - 11:30 AM</option>
                  <option>Day 1 - 02:30 PM</option>
                  <option>Day 2 - 10:00 AM</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Message / Topic of Discussion</label>
                <textarea
                  rows={3}
                  placeholder="Introduce yourself and your interest in their products..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAppointmentModalExhibitor(null)}
                  className="px-4 py-2 rounded-xl text-slate-500 font-bold hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-md shadow-cyan-500/20"
                >
                  Send Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendeePortalPage;
