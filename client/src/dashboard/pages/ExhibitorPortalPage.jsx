import React, { useState, useEffect } from 'react';
import {
  Building2,
  Upload,
  Send,
  FileText,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import axios from 'axios';
import { io } from 'socket.io-client';

const ExhibitorPortalPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [companyName, setCompanyName] = useState(user?.company || user?.name || 'Quantum AI Systems');
  const [category, setCategory] = useState('Artificial Intelligence & Robotics');
  const [email, setEmail] = useState(user?.email || 'contact@quantum-ai.io');
  const [phone, setPhone] = useState(user?.phone || '+1 (555) 019-2834');
  const [description, setDescription] = useState(user?.description || 'Pioneering next-generation quantum computing hardware and autonomous AI software solutions.');
  
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [saveStatus, setSaveStatus] = useState('');
  const [socket, setSocket] = useState(null);

  const fetchMessages = async () => {
    try {
      const res = await axios.get('http://localhost:3000/messages');
      setMessages(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMessages();

    const socketIo = io('http://localhost:3000');
    setSocket(socketIo);

    socketIo.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socketIo.disconnect();
    };
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaveStatus('');
    try {
      if (user?.id) {
        const res = await axios.put(`http://localhost:3000/profile/${user.id}`, {
          name: companyName,
          company: companyName,
          phone,
          description
        });
        localStorage.setItem('user', JSON.stringify({ ...user, name: companyName, company: companyName, phone, description }));
      }
      setSaveStatus('Profile updated successfully!');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (err) {
      console.log(err);
      setSaveStatus('Failed to update profile.');
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msgData = {
      sender: user?.name || 'You (Exhibitor)',
      senderRole: user?.role || 'Exhibitor',
      text: newMessage,
      channel: 'General'
    };

    try {
      const res = await axios.post('http://localhost:3000/messages', msgData);
      if (socket) {
        socket.emit('send_message', res.data);
      } else {
        setMessages((prev) => [...prev, res.data]);
      }
      setNewMessage('');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Building2 className="w-6 h-6 text-cyan-600" />
            <span>Exhibitor Portal & Booth Hub</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your company profile, showcased products, booth preferences, documents, and exhibitor networking
          </p>
        </div>

        {/* Tab Switchers */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white border border-slate-200 text-xs shadow-xs">
          {[
            { id: 'profile', label: 'Company Profile' },
            { id: 'booth', label: 'Booth Space & Staff' },
            { id: 'communication', label: 'Admin & Exhibitor Chat' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-cyan-50 text-cyan-700 border border-cyan-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Profile & Document Management */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-3xl bg-white border border-slate-200 p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900">Company Details & Profile</h2>
              {saveStatus && (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  {saveStatus}
                </span>
              )}
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Company Name</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Industry Category</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Contact Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Contact Phone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Company Overview & Description</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-md shadow-cyan-500/20"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>

          {/* Uploaded Documents Card */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Required Documents</h2>

            <div className="space-y-3 text-xs">
              {[
                { name: 'Tax_Registration.pdf', status: 'Approved' },
                { name: 'Trade_License_2026.pdf', status: 'Approved' },
                { name: 'Booth_Insurance_Cert.pdf', status: 'Approved' },
              ].map((doc, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 text-cyan-600 shrink-0" />
                    <span className="truncate text-slate-800 font-semibold">{doc.name}</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-extrabold shrink-0">✓ Verified</span>
                </div>
              ))}

              <div className="p-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-center space-y-2">
                <Upload className="w-6 h-6 text-cyan-600 mx-auto" />
                <span className="text-xs font-bold text-slate-800 block">Upload Additional Files</span>
                <span className="text-[10px] text-slate-400 block">PDF, PNG, JPG up to 10MB</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Booth Selection & Staff */}
      {activeTab === 'booth' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Your Reserved Booth Space</h2>
            
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-extrabold text-cyan-700">Booth A-14</span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold border border-emerald-200">
                  Confirmed & Assigned
                </span>
              </div>
              <p className="text-slate-700"><strong>Location:</strong> Hall A - High Tech Pavilion (Corner Space)</p>
              <p className="text-slate-700"><strong>Dimensions:</strong> 20ft x 20ft</p>
              <p className="text-slate-700"><strong>Utilities Included:</strong> Dual 220V Outlets, 1Gbps Fiber Link, Spotlight Rig</p>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Showcased Products & Staff</h2>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">Quantum LLM Engine v4</span>
                  <span className="text-[10px] text-slate-500">On-Premise AI Model</span>
                </div>
                <span className="px-2 py-1 rounded-lg bg-cyan-100 text-cyan-800 text-[10px] font-extrabold">Featured Product</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">Booth Staff: Dr. Alex Mercer</span>
                  <span className="text-[10px] text-slate-500">Lead Product Specialist</span>
                </div>
                <span className="text-emerald-700 text-[10px] font-extrabold">Badge Approved</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Communication Hub */}
      {activeTab === 'communication' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Exhibitor Networking & Admin Inquiry Chat</h2>
              <p className="text-xs text-slate-500">Message event organizers or collaborate with neighboring booth exhibitors in real-time</p>
            </div>
            <span className="text-xs text-emerald-700 font-bold">● Live Real-Time Chat</span>
          </div>

          <div className="h-80 overflow-y-auto p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 custom-scrollbar">
            {messages.length === 0 && (
              <p className="text-center text-xs text-slate-400 py-8">No messages yet. Start the conversation below!</p>
            )}

            {messages.map((msg, idx) => {
              const isSelf = msg.sender === (user?.name || 'You');
              return (
                <div
                  key={msg._id || idx}
                  className={`max-w-md p-3.5 rounded-2xl text-xs space-y-1 ${
                    isSelf
                      ? 'ml-auto bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                      : 'mr-auto bg-white border border-slate-200 text-slate-800 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] opacity-80 mb-1 font-bold">
                    <span>{msg.sender} ({msg.senderRole || 'User'})</span>
                    <span>{msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}</span>
                  </div>
                  <p>{msg.text}</p>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message to organizers or exhibitors..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold shadow-md shadow-cyan-500/20 flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ExhibitorPortalPage;
