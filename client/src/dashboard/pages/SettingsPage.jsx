import React, { useState } from 'react';
import {
  Settings,
  Bell,
  Globe,
  Save,
  CheckCircle2
} from 'lucide-react';

const SettingsPage = () => {
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-cyan-600" />
            <span>System Settings & Configuration</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure system parameters, role permissions, real-time sync defaults, and security rules
          </p>
        </div>
      </div>

      <div className="max-w-4xl rounded-3xl bg-white border border-slate-200 p-6 space-y-6 shadow-sm">
        <form onSubmit={handleSave} className="space-y-6 text-xs">
          
          {/* General Platform Settings */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <Globe className="w-4 h-4 text-cyan-600" />
              <span>General Platform Preferences</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Platform Organization Name</label>
                <input
                  type="text"
                  defaultValue="EventSphere Global Expo Corp"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Default Timezone</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none">
                  <option>(UTC-05:00) Eastern Time (US & Canada)</option>
                  <option>(UTC+00:00) London, Lisbon</option>
                  <option>(UTC+05:00) Islamabad, Karachi</option>
                </select>
              </div>
            </div>
          </div>

          {/* Real-time Sync & Notification Settings */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <Bell className="w-4 h-4 text-cyan-600" />
              <span>Real-Time Notifications & Telemetry</span>
            </h2>

            <div className="space-y-3">
              {[
                { title: 'Exhibitor Application Alerts', desc: 'Notify admins instantly when a new exhibitor submits registration' },
                { title: 'Floor Plan Allocation Locking', desc: 'Prevent double-booking on interactive floor map grids' },
                { title: 'Session Capacity Warnings', desc: 'Trigger alerts when session bookmarking reaches 90% capacity' },
              ].map((toggle, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 block">{toggle.title}</span>
                    <span className="text-[11px] text-slate-500 font-medium">{toggle.desc}</span>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-cyan-600 rounded" />
                </div>
              ))}
            </div>
          </div>

          {/* Save Action */}
          <div className="pt-2 flex items-center justify-between">
            {saved ? (
              <span className="text-xs text-emerald-700 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Settings saved successfully!
              </span>
            ) : <span />}

            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold shadow-md shadow-cyan-500/20"
            >
              <Save className="w-4 h-4" />
              <span>Save System Settings</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
