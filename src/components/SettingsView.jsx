import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Save, 
  Settings, 
  Wifi, 
  Sliders, 
  Eye, 
  Bell, 
  HelpCircle,
  Undo
} from 'lucide-react';

export default function SettingsView({ darkMode, setDarkMode, addToast }) {
  // Settings Form States
  const [defaultSpeed, setDefaultSpeed] = useState('Normal');
  const [defaultFormat, setDefaultFormat] = useState('xlsx');
  
  const [requestTimeout, setRequestTimeout] = useState(5000);
  const [retryCount, setRetryCount] = useState(3);
  
  const [appearanceTheme, setAppearanceTheme] = useState(darkMode ? 'dark' : 'light');
  const [fontSize, setFontSize] = useState('medium');
  
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [desktopNotifications, setDesktopNotifications] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    
    // Apply theme change if selection changed
    if (appearanceTheme === 'dark' && !darkMode) {
      setDarkMode(true);
    } else if (appearanceTheme === 'light' && darkMode) {
      setDarkMode(false);
    }

    addToast('System settings saved successfully', 'success');
  };

  const handleResetDefaults = () => {
    setDefaultSpeed('Normal');
    setDefaultFormat('xlsx');
    setRequestTimeout(5000);
    setRetryCount(3);
    setAppearanceTheme(darkMode ? 'dark' : 'light');
    setFontSize('medium');
    setEmailNotifications(false);
    setDesktopNotifications(true);
    addToast('Reset to default configurations', 'info');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* General Settings Card */}
          <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-xl">
                <Sliders className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">General Settings</h4>
                <p className="text-[10px] text-slate-500">Default options for new extraction jobs</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Default Query Speed
                </label>
                <select
                  value={defaultSpeed}
                  onChange={(e) => setDefaultSpeed(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                >
                  <option value="Slow">Slow (1 Worker)</option>
                  <option value="Normal">Normal (5 Workers)</option>
                  <option value="Fast">Fast (15 Workers)</option>
                  <option value="Turbo">Turbo (30 Workers)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Default Export File Format
                </label>
                <select
                  value={defaultFormat}
                  onChange={(e) => setDefaultFormat(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                >
                  <option value="xlsx">Excel Document (.xlsx)</option>
                  <option value="csv">CSV Table (.csv)</option>
                  <option value="both">Generate Both Formats</option>
                </select>
              </div>
            </div>
          </div>

          {/* Network Settings Card */}
          <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Wifi className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Network Settings</h4>
                <p className="text-[10px] text-slate-500">API connection rates and retry margins</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Request Timeout (milliseconds)
                </label>
                <input 
                  type="number"
                  value={requestTimeout}
                  onChange={(e) => setRequestTimeout(parseInt(e.target.value) || 0)}
                  min="500"
                  max="30000"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Network Failure Retry Limit
                </label>
                <input 
                  type="number"
                  value={retryCount}
                  onChange={(e) => setRetryCount(parseInt(e.target.value) || 0)}
                  min="0"
                  max="10"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Appearance Settings Card */}
          <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
                <Eye className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Appearance Settings</h4>
                <p className="text-[10px] text-slate-500">Customize display layout colors and elements</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Interface Theme
                </label>
                <select
                  value={appearanceTheme}
                  onChange={(e) => setAppearanceTheme(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                >
                  <option value="light">Light Mode</option>
                  <option value="dark">Dark Mode</option>
                  <option value="system">Follow Host OS Theme</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Default App Font Size
                </label>
                <select
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                >
                  <option value="small">Small (13px)</option>
                  <option value="medium">Medium (14px)</option>
                  <option value="large">Large (15px)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notifications Card */}
          <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="p-2 bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400 rounded-xl">
                <Bell className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Notification Settings</h4>
                <p className="text-[10px] text-slate-500">Toggle alerts for completed jobs</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                    Email Notifications
                  </label>
                  <span className="text-[10px] text-slate-500 leading-none">Send report attachments to admin email when query completes</span>
                </div>
                <input 
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={() => setEmailNotifications(!emailNotifications)}
                  className="h-4.5 w-4.5 rounded border-slate-350 dark:border-slate-750 text-blue-600 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                    Desktop Push Notifications
                  </label>
                  <span className="text-[10px] text-slate-500 leading-none">Trigger desktop toast notifications on extraction status changes</span>
                </div>
                <input 
                  type="checkbox"
                  checked={desktopNotifications}
                  onChange={() => setDesktopNotifications(!desktopNotifications)}
                  className="h-4.5 w-4.5 rounded border-slate-350 dark:border-slate-750 text-blue-600 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Buttons footer */}
        <div className="flex justify-end gap-3.5 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="flex items-center gap-2 px-5 py-3 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-2xl text-xs font-semibold transition-all"
          >
            <Undo className="h-4 w-4" />
            Reset Defaults
          </button>
          
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl text-xs font-bold shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5"
          >
            <Save className="h-4 w-4" />
            Save Configurations
          </button>
        </div>
      </form>
    </motion.div>
  );
}
