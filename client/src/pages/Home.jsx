import React, { useState, useEffect } from 'react';
import HeroSection from '../components/Herosection';
import About from './About';
import { Calendar, Clock, MapPin, CheckCircle2, MessageSquarePlus, Sparkles, UserCheck } from 'lucide-react';
import axios from 'axios';
import FeedbackSupportModal from '../components/FeedbackSupportModal';

const Home = () => {
  const [sessions, setSessions] = useState([]);
  const [registeredSessions, setRegisteredSessions] = useState([]);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  const defaultSessions = [
    {
      _id: 'S1',
      sessionTopic: 'Keynote: Generative AI Infrastructure 2026',
      speakerName: 'Dr. Sarah Connor',
      speakerTitle: 'Lead AI Scientist',
      time: '09:30 AM - 11:00 AM',
      location: 'Grand Auditorium - Hall A'
    },
    {
      _id: 'S2',
      sessionTopic: 'Panel: Clean Energy Microgrids & Battery Tech',
      speakerName: 'Marcus Vance & Panel',
      speakerTitle: 'Energy Director',
      time: '11:30 AM - 01:00 PM',
      location: 'Pavilion Room 3'
    },
    {
      _id: 'S3',
      sessionTopic: 'Workshop: Collaborative Industrial Robotics',
      speakerName: 'Elena Rostova',
      speakerTitle: 'Head of Automation',
      time: '02:30 PM - 04:00 PM',
      location: 'Robotics Arena - Hall B'
    }
  ];

  const fetchPublicSessions = async () => {
    try {
      const res = await axios.get('http://localhost:3000/getsession');
      if (res.data?.schedule && res.data.schedule.length > 0) {
        setSessions(res.data.schedule);
      } else {
        setSessions(defaultSessions);
      }
    } catch (err) {
      console.log(err);
      setSessions(defaultSessions);
    }
  };

  useEffect(() => {
    fetchPublicSessions();
  }, []);

  const handleRegisterSession = (sessionId, sessionTitle) => {
    if (registeredSessions.includes(sessionId)) {
      setRegisteredSessions(registeredSessions.filter(id => id !== sessionId));
    } else {
      setRegisteredSessions([...registeredSessions, sessionId]);
      alert(`Successfully registered for session: "${sessionTitle}"! Your pass is confirmed.`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden antialiased">
      <main className="relative z-10">
        <HeroSection />

        {/* Public Attendee Sessions & Event Timetable Showcase */}
        <section className="py-16 bg-white border-t border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Public Event Agenda</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Featured Expo Sessions & Workshops
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Attendees can browse schedules, reserve seats, and attend live sessions directly from the website.
                </p>
              </div>

              <button
                onClick={() => setShowFeedbackModal(true)}
                className="flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-slate-100 hover:bg-cyan-50 text-slate-800 hover:text-cyan-700 border border-slate-200 hover:border-cyan-300 text-xs font-bold transition-all w-fit"
              >
                <MessageSquarePlus className="w-4 h-4 text-cyan-600" />
                <span>Submit Feedback to Organizers</span>
              </button>
            </div>

            {/* Sessions Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sessions.map((session, idx) => {
                const isRegistered = registeredSessions.includes(session._id || idx);
                return (
                  <div
                    key={session._id || idx}
                    className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-cyan-400 transition-all duration-300 shadow-sm space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-cyan-700 flex items-center gap-1.5 font-mono">
                          <Clock className="w-3.5 h-3.5 text-cyan-600" />
                          {session.time}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-[10px] font-semibold">
                          Day 1
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {session.sessionTopic}
                      </h3>

                      <div className="space-y-1 text-xs text-slate-600">
                        <p className="font-medium">
                          <strong>Speaker:</strong> {session.speakerName} ({session.speakerTitle})
                        </p>
                        <p className="flex items-center gap-1.5 text-slate-500 font-mono text-[11px]">
                          <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span>{session.location}</span>
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRegisterSession(session._id || idx, session.sessionTopic)}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                        isRegistered
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-md shadow-cyan-500/20'
                      }`}
                    >
                      {isRegistered ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Seat Registered ✓</span>
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-4 h-4" />
                          <span>Register for Session</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <About />
      </main>

      <FeedbackSupportModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
      />
    </div>
  );
};

export default Home;