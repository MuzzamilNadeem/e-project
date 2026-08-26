import React, { useState } from 'react';
import Navbar from './components/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from './components/Footer';
import FeedbackSupportModal from './components/FeedbackSupportModal';

const AppLayout = () => {
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  return (
    <>
      <Navbar onOpenFeedback={() => setShowFeedbackModal(true)} />
      <Outlet />
      <Footer />
      <FeedbackSupportModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
      />
    </>
  );
};

export default AppLayout;
