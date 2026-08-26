import React, { useState } from 'react';
import { FileText, Upload, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

const CompanyProfilePage = () => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [companyName, setCompanyName] = useState(user?.company || user?.name || 'Quantum AI Systems');
  const [category, setCategory] = useState('Artificial Intelligence & Robotics');
  const [email, setEmail] = useState(user?.email || 'contact@quantum-ai.io');
  const [phone, setPhone] = useState(user?.phone || '+1 (555) 019-2834');
  const [description, setDescription] = useState(user?.description || 'Pioneering next-generation quantum computing hardware and autonomous AI software solutions.');
  const [saveStatus, setSaveStatus] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveStatus('');

    try {
      if (user?.id) {
        await axios.put(`http://localhost:3000/profile/${user.id}`, {
          name: companyName,
          company: companyName,
          phone,
          description
        });
        localStorage.setItem('user', JSON.stringify({ ...user, name: companyName, company: companyName, phone, description }));
      }
      setSaveStatus('Company profile updated successfully!');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (err) {
      console.log(err);
      setSaveStatus('Failed to update profile.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 rounded-3xl bg-white border border-slate-200 p-6 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900">Company Details & Profile Management</h2>
          {saveStatus && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              {saveStatus}
            </span>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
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
  );
};

export default CompanyProfilePage;
