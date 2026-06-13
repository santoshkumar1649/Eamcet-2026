import React from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  FileSpreadsheet, 
  History, 
  Settings, 
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  GraduationCap
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'extraction', label: 'Bulk Extraction', icon: Cpu },
    { id: 'reports', label: 'Reports', icon: FileSpreadsheet },
    { id: 'history', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Documentation', icon: HelpCircle },
  ];

  return (
    <aside 
      className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 border-r border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/80 backdrop-blur-md flex flex-col justify-between
        ${sidebarOpen ? 'w-64' : 'w-20'}
      `}
    >
      {/* Top Section / Logo */}
      <div>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl text-white shadow-lg shadow-blue-500/20 flex-shrink-0 animate-pulse-slow">
              <GraduationCap className="h-6 w-6" />
            </div>
            {sidebarOpen && (
              <span className="font-outfit font-bold text-lg leading-tight tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent truncate">
                AP EAPCET
              </span>
            )}
          </div>
          
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hidden lg:block"
          >
            {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 font-medium text-sm
                  ${isActive 
                    ? 'bg-gradient-to-r from-blue-600/10 to-indigo-600/10 text-blue-600 dark:text-indigo-400 border-l-4 border-blue-600' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'
                  }
                `}
              >
                <IconComponent className={`h-5 w-5 flex-shrink-0 ${isActive ? 'text-blue-600 dark:text-indigo-400' : 'text-slate-400 group-hover:text-slate-600'}`} />
                {sidebarOpen && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile Details (Optional sidebar status or footer) */}
      {sidebarOpen && (
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900">
              AD
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">Admin Portal</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-500 truncate">v1.2.0 (Stable)</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
