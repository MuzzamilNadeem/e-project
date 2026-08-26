import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import Footer from './components/Footer';
import FeedbackSupportModal from '../components/FeedbackSupportModal';

export default function DashboardLayout() {
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      const user = JSON.parse(saved);
      if (user.role === 'Attendee') {
        navigate('/');
      }
    }
  }, [navigate]);

  return (
    <div className="flex h-screen w-screen bg-slate-50 text-slate-800 font-sans overflow-hidden antialiased selection:bg-cyan-500 selection:text-white">
      {/* Light Background Ambient Radial Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(6,182,212,0.06),rgba(255,255,255,0))] pointer-events-none" />

      {/* Sidebar Component */}
      <Sidebar />

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative z-10">
        {/* Top Navbar */}
        <TopNavbar onOpenFeedback={() => setShowFeedbackModal(true)} />

        {/* Dynamic Route Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 custom-scrollbar">
          <Outlet />
        </main>

        {/* Dashboard Footer */}
        <Footer />
      </div>

      {/* Feedback & Support Modal */}
      <FeedbackSupportModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
      />
    </div>
  );
}