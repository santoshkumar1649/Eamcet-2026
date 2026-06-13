import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  Sun, 
  Moon, 
  Search, 
  ChevronDown, 
  User, 
  LogOut, 
  Settings, 
  ShieldAlert,
  Menu,
  CheckCircle,
  AlertTriangle,
  GraduationCap
} from 'lucide-react';

export default function Header({ 
  activeTab, 
  darkMode, 
  setDarkMode, 
  sidebarOpen, 
  setSidebarOpen,
  addToast
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Extraction Completed',
      desc: 'Job JOB-94827 completed successfully. 450/450 students fetched.',
      time: '5m ago',
      type: 'success',
      read: false
    },
    {
      id: 2,
      title: 'Low Timeout Warn',
      desc: 'Settings warning: Timeout configured below 2000ms may lead to failures.',
      time: '1h ago',
      type: 'warn',
      read: false
    },
    {
      id: 3,
      title: 'Database Synchronized',
      desc: 'Bulk extraction cache uploaded to college intranet database.',
      time: '1d ago',
      type: 'info',
      read: true
    }
  ]);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    addToast('All notifications marked as read', 'info');
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard Overview';
      case 'extraction': return 'Bulk Result Processing';
      case 'reports': return 'Reports Dashboard';
      case 'history': return 'Extraction Job Logs';
      case 'settings': return 'System Settings';
      case 'help': return 'Help & Documentation';
      default: return 'AP EAPCET Bulk Result Extractor';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30 transition-colors">
      {/* Left side: Hamburger (on mobile) & Page title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 block lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 dark:text-slate-500">AP EAPCET System</span>
            <span className="text-xs text-slate-300 dark:text-slate-700">/</span>
            <span className="text-xs font-semibold text-blue-600 dark:text-indigo-400 capitalize">{activeTab}</span>
          </div>
          <h1 className="text-lg font-outfit font-bold text-slate-900 dark:text-white leading-tight">
            {getPageTitle()}
          </h1>
        </div>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-3">
        {/* Search Input (Desktop only) */}
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
          <input 
            type="text" 
            placeholder="Quick search (Ctrl + K)..." 
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            disabled
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5 text-indigo-600" />}
        </button>

        {/* Notifications Icon and Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors relative"
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900 animate-pulse"></span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2.5 w-80 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 overflow-hidden">
              <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-xs text-slate-800 dark:text-slate-200">Notifications ({unreadCount} unread)</span>
                {unreadCount > 0 && (
                  <button 
                    onClick={markAllRead}
                    className="text-[10px] text-blue-600 dark:text-indigo-400 font-semibold hover:underline"
                  >
                    Mark all as read
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400 dark:text-slate-600">
                    No new notifications
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div 
                      key={n.id} 
                      className={`p-3 border-b border-slate-100 dark:border-slate-900/40 hover:bg-slate-50 dark:hover:bg-slate-900/25 flex gap-2.5 transition-colors
                        ${!n.read ? 'bg-slate-50/50 dark:bg-slate-900/10' : ''}
                      `}
                    >
                      {n.type === 'success' ? (
                        <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      ) : n.type === 'warn' ? (
                        <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <GraduationCap className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className={`text-xs font-semibold ${!n.read ? 'text-slate-900 dark:text-slate-100 font-medium' : 'text-slate-700 dark:text-slate-400'}`}>
                          {n.title}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-500 leading-normal mt-0.5">{n.desc}</p>
                        <span className="text-[9px] text-slate-400 dark:text-slate-600 block mt-1">{n.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="p-2.5 border-t border-slate-200 dark:border-slate-800 text-center bg-slate-50 dark:bg-slate-900/30">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 cursor-not-allowed">View all alert archives</span>
              </div>
            </div>
          )}
        </div>

        {/* User Profile dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
          >
            <div className="h-7 w-7 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 text-xs">
              AD
            </div>
            <span className="text-xs font-medium hidden sm:block">Admin Port</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2.5 w-56 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 overflow-hidden">
              <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/20">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Jawaharlal Nehru University</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">eapcet-admin@jnuj.edu.in</p>
              </div>
              <div className="p-1.5">
                <button
                  onClick={() => { setShowProfile(false); addToast('Directing to profile settings...', 'info'); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  <User className="h-4 w-4" />
                  Institution Profile
                </button>
                <button
                  onClick={() => { setShowProfile(false); addToast('Security panel requires credentials', 'warning'); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  <ShieldAlert className="h-4 w-4" />
                  API Keys & Security
                </button>
              </div>
              <div className="p-1.5 border-t border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => { setShowProfile(false); addToast('Logging out... (Simulated)', 'error'); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Logout Session
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
