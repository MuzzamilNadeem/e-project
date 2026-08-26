import React from 'react';
import { Sparkles, Lock } from 'lucide-react';
import { CiTwitter } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="relative bg-slate-100 border-t border-slate-200 pt-12 pb-8 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-10 border-b border-slate-200">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img src="./logoEvent.png" width={70} alt="" />
            </div>
            <p className="text-slate-600 leading-relaxed max-w-sm">
              The next-generation event execution framework for organizers, exhibitors, and global tech expos.
            </p>
            <div className="flex items-center gap-3 text-slate-600">
              <a href="#" className="p-2 rounded-xl bg-white hover:bg-slate-200 border border-slate-200 transition-colors">
                <CiTwitter className="w-4 h-4 text-cyan-600" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-white hover:bg-slate-200 border border-slate-200 transition-colors">
                <FaGithub className="w-4 h-4 text-cyan-600" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-white hover:bg-slate-200 border border-slate-200 transition-colors">
                <CiLinkedin className="w-4 h-4 text-cyan-600" />
              </a>
            </div>
          </div>

          {/* Nav Column 1 */}
          <div className="space-y-3">
            <p className="text-slate-900 font-bold uppercase text-[11px] tracking-wider">Public Portal</p>
            <ul className="space-y-2">
              <li><Link to="/auth" className="hover:text-cyan-600 transition-colors">Expos & Conventions</Link></li>
              <li><Link to="/auth" className="hover:text-cyan-600 transition-colors">Exhibitor Directory</Link></li>
              <li><Link to="/auth" className="hover:text-cyan-600 transition-colors">Session Timetable</Link></li>
              <li><Link to="/about" className="hover:text-cyan-600 transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Nav Column 2 */}
          <div className="space-y-3">
            <p className="text-slate-900 font-bold uppercase text-[11px] tracking-wider">Role Access</p>
            <ul className="space-y-2">
              <li><Link to="/auth" className="hover:text-cyan-600 transition-colors flex items-center gap-1"><Lock className="w-3 h-3 text-cyan-600" /> Admin Portal Login</Link></li>
              <li><Link to="/auth" className="hover:text-cyan-600 transition-colors flex items-center gap-1"><Lock className="w-3 h-3 text-cyan-600" /> Exhibitor Registration</Link></li>
              <li><Link to="/auth" className="hover:text-cyan-600 transition-colors">Attendee Sign In</Link></li>
            </ul>
          </div>

          {/* Nav Column 3 */}
          <div className="space-y-3">
            <p className="text-slate-900 font-bold uppercase text-[11px] tracking-wider">Support</p>
            <ul className="space-y-2">
              <li><Link to="/auth" className="hover:text-cyan-600 transition-colors">Platform Help</Link></li>
              <li><Link to="/about" className="hover:text-cyan-600 transition-colors">System Information</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <p>© 2026 EventSphere Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with modern React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;