import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  MessageSquare,
  FileText,
  CheckCircle2,
  ChevronDown,
  Inbox,
  Clock,
  Search,
  Filter,
  RefreshCw
} from 'lucide-react';
import axios from 'axios';
import { io } from 'socket.io-client';

const SupportPage = () => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const isAdmin = !user?.role || user.role === 'Admin' || user.role === 'Admin/Organizer';

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);

  // Form state for non-admin / exhibitor inquiries
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [category, setCategory] = useState('Booth Allocation Assistance');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const fetchTickets = async () => {
    try {
      const res = await axios.get('http://localhost:3000/feedback');
      setTickets(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();

    const socket = io('http://localhost:3000');
    socket.on('feedback_submitted', (newTicket) => {
      setTickets(prev => [newTicket, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleSubmitInquiry = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/feedback', {
        name,
        email,
        category,
        subject,
        message
      });
      setSubmitted(true);
      setSubject('');
      setMessage('');
      fetchTickets();
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      console.log(err);
    }
  };

  const faqs = [
    {
      q: 'How do exhibitors apply for booth spaces?',
      a: 'Exhibitors can register via the Exhibitor Portal, choose their preferred booth tier on the floor map, and submit required business verification documents for organizer review.'
    },
    {
      q: 'How does real-time schedule updating work?',
      a: 'Organizers can modify sessions, speaker assignments, and room locations in the Schedule Builder. Updates sync instantly across all attendee portals.'
    },
    {
      q: 'Can attendees book 1-on-1 meetings with exhibitors?',
      a: 'Yes, attendees can search the exhibitor directory, inspect booth locations, and submit direct meeting appointment requests.'
    },
  ];

  const filteredTickets = tickets.filter(t => {
    const matchesSearch = (t.name?.toLowerCase() || '').includes(searchFilter.toLowerCase()) ||
                          (t.subject?.toLowerCase() || '').includes(searchFilter.toLowerCase()) ||
                          (t.message?.toLowerCase() || '').includes(searchFilter.toLowerCase());
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-cyan-600" />
            <span>{isAdmin ? 'Received Support & Feedback Tickets' : 'Exhibitor Support & Inquiries'}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {isAdmin
              ? 'View and inspect user feedback, technical bug reports, and inquiries submitted from attendees and exhibitors'
              : 'Submit inquiries to event organizers or view platform FAQs'}
          </p>
        </div>

        <button
          onClick={fetchTickets}
          className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-bold transition-colors flex items-center gap-1.5 w-fit"
        >
          <RefreshCw className="w-4 h-4 text-cyan-600" />
          <span>Refresh Tickets</span>
        </button>
      </div>

      {isAdmin ? (
        /* ADMIN VIEW: READ-ONLY TICKET INSPECTION TABLE */
        <div className="space-y-4">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-white border border-slate-200 shadow-sm">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Search tickets by user, subject, or message..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto text-xs w-full sm:w-auto">
              {['All', 'Platform Suggestion', 'Technical Bug / Issue', 'Booth Allocation Assistance', 'General Inquiry'].map(cat => (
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

          {/* Tickets List */}
          <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <span className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Inbox className="w-4 h-4 text-cyan-600" />
                Submitted Feedback Inbox ({filteredTickets.length})
              </span>
              <span className="text-xs text-emerald-700 font-bold">● Live Real-time Broadcast</span>
            </div>

            <div className="divide-y divide-slate-100">
              {loading && (
                <div className="p-8 text-center text-xs text-slate-400">Loading support tickets...</div>
              )}

              {!loading && filteredTickets.length === 0 && (
                <div className="p-12 text-center text-xs text-slate-400 space-y-2">
                  <Inbox className="w-8 h-8 mx-auto text-slate-300" />
                  <p className="font-semibold">No feedback tickets match your filter criteria.</p>
                </div>
              )}

              {filteredTickets.map((ticket) => (
                <div key={ticket._id} className="p-5 hover:bg-slate-50 transition-colors space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-slate-900 text-sm">{ticket.name}</span>
                      <span className="text-slate-400 font-mono">&lt;{ticket.email}&gt;</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-700 text-[10px] font-extrabold border border-cyan-200">
                        {ticket.category}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {ticket.createdAt ? new Date(ticket.createdAt).toLocaleString() : 'Recently'}
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-slate-800">{ticket.subject}</h3>
                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
                    {ticket.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* EXHIBITOR VIEW: INQUIRY FORM + FAQs */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-cyan-600" />
              <span>Submit Inquiry to Event Organizers</span>
            </h2>

            {submitted ? (
              <div className="p-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Inquiry Submitted Successfully!</h3>
                <p className="text-xs text-slate-500">The organizer team has received your ticket.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Company / Contact Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Subject</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Booth power upgrade request, extra badges, etc."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Detailed Inquiry Message</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-md shadow-cyan-500/20"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-600" />
              <span>Organizer FAQs</span>
            </h2>

            <div className="space-y-3 text-xs">
              {faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full p-3.5 text-left font-bold text-slate-800 flex items-center justify-between gap-2"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-cyan-600 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === idx && (
                    <div className="p-3.5 pt-0 text-slate-600 leading-relaxed border-t border-slate-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportPage;
