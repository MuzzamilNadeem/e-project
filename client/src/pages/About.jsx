import React from 'react';
import { Sparkles, Calendar, Users, Store, ArrowRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 bg-slate-50">
      
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 border border-cyan-200 text-xs font-bold text-cyan-800">
          <Sparkles className="w-4 h-4" />
          <span>About EventSphere</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Empowering Next-Gen Expos & Global Conferences
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          EventSphere is an end-to-end event execution platform tailored specifically for Organizers, Exhibitors, and Attendees.
        </p>
      </div>

      {/* 3 User Role Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-lg shadow-slate-200/50">
          <div className="p-3 rounded-2xl bg-cyan-100 text-cyan-700 w-fit">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">For Organizers & Admins</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Manage expos, allocate floor plan booth spaces, review exhibitor applications, construct real-time schedules, and monitor live telemetry analytics.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-lg shadow-slate-200/50">
          <div className="p-3 rounded-2xl bg-blue-100 text-blue-700 w-fit">
            <Store className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">For Exhibitors</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Register companies, showcase products/services, choose preferred floor plan booth locations, submit documents, and communicate with organizers and neighbors.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-lg shadow-slate-200/50">
          <div className="p-3 rounded-2xl bg-indigo-100 text-indigo-700 w-fit">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">For Attendees</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Search filterable exhibitor directories, bookmark keynote sessions, receive notifications, and schedule 1-on-1 booth appointments.
          </p>
        </div>
      </div>

      {/* CTA Box */}
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-center space-y-4 shadow-xl text-white relative overflow-hidden">
        <h2 className="text-2xl sm:text-3xl font-extrabold">Ready to Experience EventSphere?</h2>
        <p className="text-xs sm:text-sm text-cyan-100 max-w-xl mx-auto">
          Sign in to the Portal to access your Organizer, Exhibitor, or Attendee management tools.
        </p>
        <Link
          to="/auth"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 text-xs font-extrabold shadow-lg hover:bg-slate-100 transition-all hover:scale-[1.02]"
        >
          <Lock className="w-4 h-4 text-cyan-600" />
          <span>Sign In to Portal</span>
        </Link>
      </div>

    </div>
  );
};

export default About;