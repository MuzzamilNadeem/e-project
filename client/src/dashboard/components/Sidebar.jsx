import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Store,
  Map,
  Clock,
  BarChart3,
  Building2,
  HelpCircle,
  Settings,
  ChevronRight,
  Sparkles,
  LogOut,
  Shield,
  ChevronDown,
  Send,
  BookHeart,
  User
} from 'lucide-react';

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [activeRole, setActiveRole] = useState(() => {
    const savedRole = user?.role || 'Admin';
    if (savedRole === 'Exhibitor') return 'Exhibitor';
    return 'Admin/Organizer';
  });

  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed);
      if (parsed.role === 'Exhibitor') setActiveRole('Exhibitor');
      else setActiveRole('Admin/Organizer');
    }
  }, []);

  const roles = ['Admin/Organizer', 'Exhibitor'];

  const adminNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard Overview', path: '/dashboard', end: true },
    { icon: Calendar, label: 'Expo Management', path: '/dashboard/expos', count: '4' },
    { icon: Store, label: 'Exhibitors & Applications', path: '/dashboard/exhibitors', count: '18' },
    { icon: Map, label: 'Floor Plan Allocator', path: '/dashboard/floor-plan' },
    { icon: Clock, label: 'Schedules & Sessions', path: '/dashboard/schedules' },
    { icon: Send, label: 'Communication Hub', path: '/dashboard/communication' },
    { icon: BarChart3, label: 'Analytics & Reports', path: '/dashboard/analytics' },
    { icon: HelpCircle, label: 'Feedback Tickets', path: '/dashboard/support' },
    { icon: Settings, label: 'System Settings', path: '/dashboard/settings' },
  ];

  const exhibitorNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard Overview', path: '/dashboard', end: true },
    { icon: Building2, label: 'Company Profile & Hub', path: '/dashboard/company-profile' },
    { icon: BookHeart, label: 'Booth Management', path: '/dashboard/booth-management' },
    { icon: Send, label: 'Exhibitor Communication', path: '/dashboard/communication' },
    { icon: Map, label: 'Floor Plan Map', path: '/dashboard/floor-plan' },
    { icon: HelpCircle, label: 'Support & Inquiries', path: '/dashboard/support' },
  ];

  const getActiveNavItems = () => {
    if (activeRole === 'Exhibitor') return exhibitorNavItems;
    return adminNavItems;
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <aside
      className={`relative h-screen transition-all duration-300 ease-in-out flex flex-col justify-between
        bg-white border-r border-slate-200 text-slate-700 z-30 shadow-sm
        ${isCollapsed ? 'w-20' : 'w-72'}`}
    >
      {/* Header / Branding */}
      <div className="p-4 flex items-center justify-between border-b border-slate-200">
          {!isCollapsed && (
        <div className="flex items-center gap-3 overflow-hidden">
          <img src="/logoEvent.png" width={80}/>
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-extrabold text-lg tracking-wide text-slate-900">
                EventSphere
              </span>
              <span className="text-[10px] text-cyan-600 font-bold tracking-widest uppercase -mt-0.5">
                Expo Management
              </span>
            </div>
        </div>
          )}

        {/* Collapse Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors border border-slate-200"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${!isCollapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Role-Based Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4 custom-scrollbar">
        <div>
          {!isCollapsed && (
            <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
              {activeRole} Modules
            </p>
          )}
          <nav className="space-y-1">
            {getActiveNavItems().map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-50 to-blue-50/50 text-cyan-700 border border-cyan-200/80 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute left-0 top-2 bottom-2 w-1 bg-gradient-to-b from-cyan-500 to-blue-600 rounded-r-full" />
                    )}

                    <item.icon
                      className={`w-5 h-5 shrink-0 transition-colors ${
                        isActive ? 'text-cyan-600' : 'text-slate-400 group-hover:text-slate-700'
                      }`}
                    />

                    {!isCollapsed && <span className="flex-1 truncate">{item.label}</span>}

                    {!isCollapsed && item.count && (
                      <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-cyan-100 text-cyan-700 border border-cyan-200">
                        {item.count}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Logged User Profile Footer */}
      <div className="p-3 border-t border-slate-200 bg-slate-50">
        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-cyan-100 border border-cyan-200 flex items-center justify-center text-cyan-700 font-bold text-sm shrink-0">
              {user?.name ? user.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
            </div>
            {!isCollapsed && (
              <div className="flex flex-col truncate">
                <span className="text-sm font-bold text-slate-900 truncate">
                  {user?.name || 'Admin User'}
                </span>
                <span className="text-xs text-cyan-600 font-semibold truncate">
                  {user?.role || activeRole}
                </span>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button
              onClick={handleLogout}
              title="Sign Out / Change Account"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;