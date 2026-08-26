import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DashboardLayout from './dashboard/DashboardLayout'
import Dashboard from './dashboard/pages/Dashboard'
import ExposPage from './dashboard/pages/ExposPage'
import ExhibitorsPage from './dashboard/pages/ExhibitorsPage'
import SchedulePage from './dashboard/pages/SchedulePage'
import FloorPlanPage from './dashboard/pages/FloorPlanPage'
import AnalyticsPage from './dashboard/pages/AnalyticsPage'
import ExhibitorPortalPage from './dashboard/pages/ExhibitorPortalPage'
import AttendeePortalPage from './dashboard/pages/AttendeePortalPage'
import SupportPage from './dashboard/pages/SupportPage'
import SettingsPage from './dashboard/pages/SettingsPage'
import AppLayout from './AppLayout'
import Home from './pages/Home'
import About from './pages/About'
import AuthPage from './pages/AuthPage'
import Register from './pages/Register'
import Login from './pages/Login'
import CompanyProfilePage from './dashboard/pages/CompanyProfilePage'
import BoothManagementPage from './dashboard/pages/BoothManagementPage'
import CommunicationPage from './dashboard/pages/CommunicationPage'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website Routes */}
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
        </Route>

        {/* Authentication Page */}
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin / Exhibitor / Attendee Dashboard Shell */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="home" element={<Dashboard />} />
          <Route path="expos" element={<ExposPage />} />
          <Route path="exhibitors" element={<ExhibitorsPage />} />
          <Route path="schedules" element={<SchedulePage />} />
          <Route path="floor-plan" element={<FloorPlanPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="exhibitor-portal" element={<ExhibitorPortalPage />} />
          <Route path="attendee-view" element={<AttendeePortalPage />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="settings" element={<SettingsPage />} />

          
          <Route path="company-profile" element={<CompanyProfilePage />} />
          <Route path="booth-management" element={<BoothManagementPage />} />
          <Route path="communication" element={<CommunicationPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
