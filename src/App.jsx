import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import BulkExtractionView from './components/BulkExtractionView';
import ReportsView from './components/ReportsView';
import HistoryView from './components/HistoryView';
import SettingsView from './components/SettingsView';
import HelpView from './components/HelpView';
import { mockReports, mockHistory } from './data/mockData';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    // Check local storage or prefers-color-scheme
    const local = localStorage.getItem('theme');
    if (local) return local === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Global Lists States (connected to actions)
  const [reports, setReports] = useState(mockReports);
  const [historyJobs, setHistoryJobs] = useState(mockHistory);
  const [toasts, setToasts] = useState([]);

  // Toast handler
  const addToast = (message, type = 'success') => {
    const id = Math.random().toString(36).substring(2, 9) + Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto clear after 4s
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Handle mobile responsive auto-closing
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    handleResize(); // run on load
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Action methods
  const addReport = (newReport) => {
    setReports((prev) => [newReport, ...prev]);
  };

  const deleteReport = (reportId) => {
    setReports((prev) => prev.filter((r) => r.id !== reportId));
  };

  const addHistoryJob = (newJob) => {
    setHistoryJobs((prev) => [newJob, ...prev]);
  };

  const clearHistoryJob = (jobId) => {
    setHistoryJobs((prev) => prev.filter((j) => j.id !== jobId));
  };

  // Render active view
  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView reports={reports} history={historyJobs} />;
      case 'extraction':
        return (
          <BulkExtractionView 
            addToast={addToast} 
            addReport={addReport} 
            addHistoryJob={addHistoryJob} 
          />
        );
      case 'reports':
        return (
          <ReportsView 
            reports={reports} 
            deleteReport={deleteReport} 
            addToast={addToast} 
          />
        );
      case 'history':
        return (
          <HistoryView 
            history={historyJobs} 
            clearHistoryJob={clearHistoryJob} 
            addToast={addToast} 
          />
        );
      case 'settings':
        return (
          <SettingsView 
            darkMode={darkMode} 
            setDarkMode={setDarkMode} 
            addToast={addToast} 
          />
        );
      case 'help':
        return <HelpView addToast={addToast} />;
      default:
        return <DashboardView reports={reports} history={historyJobs} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 flex transition-colors duration-300">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
      />

      {/* Main Page Layout Wrapper */}
      <div 
        className={`flex-1 flex flex-col min-h-screen min-w-0 transition-all duration-300
          ${sidebarOpen ? 'lg:pl-64' : 'lg:pl-20'}
        `}
      >
        {/* Header bar */}
        <Header 
          activeTab={activeTab} 
          darkMode={darkMode} 
          setDarkMode={setDarkMode} 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen}
          addToast={addToast}
        />

        {/* Content Area */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Stacked Toast Alerts */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="pointer-events-auto w-full glassmorphism rounded-2xl p-4 shadow-xl border border-slate-200/60 dark:border-slate-800/80 flex items-start gap-3.5"
            >
              {toast.type === 'success' ? (
                <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
              ) : toast.type === 'error' ? (
                <AlertTriangle className="h-5 w-5 text-rose-500 flex-shrink-0" />
              ) : toast.type === 'warning' ? (
                <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0" />
              ) : (
                <Info className="h-5 w-5 text-blue-500 flex-shrink-0" />
              )}
              
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{toast.message}</p>
              </div>

              <button 
                onClick={() => removeToast(toast.id)}
                className="p-0.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
