import React from 'react';
import { ShieldCheck, Cpu, GitCommit, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full bg-slate-900/40 backdrop-blur-md border-t border-white/10 px-6 py-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        {/* System Health */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-slate-300 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>EventSphere v2.4.0</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-1.5 text-slate-400">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span>API Latency: 18ms</span>
          </div>
          <span className="hidden sm:inline text-slate-700">|</span>
          <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
            <GitCommit className="w-3.5 h-3.5 text-purple-400" />
            <span>Build 890f12</span>
          </div>
        </div>

        {/* Links & Copyright */}
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-200 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-slate-200 transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-slate-200 transition-colors">
            System Status
          </a>
          <span className="text-slate-500 flex items-center gap-1">
            Crafted with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for organizers
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;