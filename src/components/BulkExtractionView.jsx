import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  FileCode, 
  Play, 
  Pause, 
  RotateCcw, 
  Square, 
  CheckCircle, 
  AlertTriangle, 
  X, 
  ChevronRight, 
  Network, 
  FolderOpen, 
  Terminal,
  Settings,
  AlertCircle
} from 'lucide-react';
import { studentFirstNames, studentLastNames } from '../data/mockData';

export default function BulkExtractionView({ addToast, addReport, addHistoryJob }) {
  // Config States
  const [uploadedFile, setUploadedFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [resultSource, setResultSource] = useState('AP EAPCET 2026 Results');
  const [customUrl, setCustomUrl] = useState('');
  const [selectedSpeed, setSelectedSpeed] = useState('Normal');
  const [outputFolder, setOutputFolder] = useState('C:\\EAPCET_Downloads\\Reports_2026\\');
  const [reportName, setReportName] = useState('AP_EAPCET_Extraction_Report');
  const [exportExcel, setExportExcel] = useState(true);
  const [exportCsv, setExportCsv] = useState(false);
  const [individualSheets, setIndividualSheets] = useState(false);

  // Run States
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState({
    completed: 0,
    pending: 0,
    failed: 0,
    total: 0,
    currentStudent: ''
  });
  const [logs, setLogs] = useState([]);

  const fileInputRef = useRef(null);
  const consoleEndRef = useRef(null);
  const intervalRef = useRef(null);

  // Speed Configurations
  const speedConfigs = {
    Slow: { workers: 1, performance: '~45 / min', desc: 'Safest query mode, prevents IP rate blocks.', delay: 1200 },
    Normal: { workers: 5, performance: '~600 / min', desc: 'Standard multi-threaded request pool.', delay: 400 },
    Fast: { workers: 15, performance: '~3,600 / min', desc: 'Aggressive extraction, recommended for server-side queries.', delay: 150 },
    Turbo: { workers: 30, performance: '12,000+ / min', desc: 'Maximum worker threads. High risk of gateway rate limit.', delay: 50 }
  };

  // Drag and Drop File Handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const processFile = (file) => {
    const extension = file.name.split('.').pop().toLowerCase();
    if (extension !== 'xlsx' && extension !== 'csv') {
      addToast('Invalid file format. Please upload .xlsx or .csv', 'error');
      return;
    }

    // Generate random student count between 100 and 1500 for demonstration
    const randomCount = Math.floor(Math.random() * 600) + 150;
    
    setUploadedFile({
      name: file.name,
      size: (file.size / 1024).toFixed(1) + ' KB',
      totalRecords: randomCount,
      status: 'Ready'
    });
    
    setProgress({
      completed: 0,
      pending: randomCount,
      failed: 0,
      total: randomCount,
      currentStudent: ''
    });

    setLogs([
      { time: getTimestamp(), text: `File "${file.name}" uploaded. Found ${randomCount} student records.`, type: 'info' },
      { time: getTimestamp(), text: `Ready to extract from source: ${resultSource}.`, type: 'info' }
    ]);

    addToast(`File uploaded: ${file.name} (${randomCount} records)`, 'success');
  };

  const removeFile = () => {
    if (isRunning) {
      addToast('Cannot remove file while extraction is running', 'warning');
      return;
    }
    setUploadedFile(null);
    setProgress({ completed: 0, pending: 0, failed: 0, total: 0, currentStudent: '' });
    setLogs([]);
    addToast('File removed', 'info');
  };

  const getTimestamp = () => {
    const now = new Date();
    return now.toTimeString().split(' ')[0];
  };

  // Scroll Console to Bottom
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Clean interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Extraction Simulation logic
  const startExtraction = () => {
    if (!uploadedFile) {
      addToast('Please upload an Excel or CSV file first', 'warning');
      return;
    }
    if (resultSource === 'Custom Result URL' && !customUrl) {
      addToast('Please provide the Custom Result URL', 'warning');
      return;
    }
    if (!exportExcel && !exportCsv) {
      addToast('Please select at least one output configuration format (Excel or CSV)', 'warning');
      return;
    }

    setIsRunning(true);
    setIsPaused(false);

    setLogs(prev => [
      ...prev,
      { time: getTimestamp(), text: `Extraction process initialized on speed setting: ${selectedSpeed} (${speedConfigs[selectedSpeed].workers} workers).`, type: 'info' },
      { time: getTimestamp(), text: `Target Endpoint: ${resultSource === 'Custom Result URL' ? customUrl : resultSource}`, type: 'info' },
      { time: getTimestamp(), text: 'Connection handshake verified. Starting query queue...', type: 'success' }
    ]);

    addToast('Result extraction started', 'success');

    // Run query sequence
    runExtractionStep();
  };

  const runExtractionStep = () => {
    const config = speedConfigs[selectedSpeed];
    
    intervalRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev.completed + prev.failed >= prev.total) {
          clearInterval(intervalRef.current);
          handleExtractionComplete();
          return prev;
        }

        // Determine if this specific item fails (2% error rate, 3% warning timeout rate)
        const roll = Math.random();
        let isFail = roll < 0.02;
        let isWarn = roll >= 0.02 && roll < 0.05;
        
        const nextCompleted = prev.completed + (isFail || isWarn ? 0 : 1);
        const nextFailed = prev.failed + (isFail ? 1 : 0);
        const nextPending = prev.total - (nextCompleted + nextFailed);

        // Generate student rank details
        const randFirst = studentFirstNames[Math.floor(Math.random() * studentFirstNames.length)];
        const randLast = studentLastNames[Math.floor(Math.random() * studentLastNames.length)];
        const fullName = `${randFirst} ${randLast}`;
        const hallTicket = Math.floor(Math.random() * 800000000) + 200000000;
        const rank = Math.floor(Math.random() * 95000) + 150;
        const qualified = rank <= 45000;

        if (isFail) {
          appendLog(`Student HTN ${hallTicket} (${fullName}) - Query Failed (Server Timeout 504)`, 'error');
        } else if (isWarn) {
          appendLog(`Connection delay querying HTN ${hallTicket}. Retrying...`, 'warn');
          // Add a follow up success simulation after warning
          setTimeout(() => {
            appendLog(`HTN ${hallTicket} (${fullName}) - Retry Successful - Rank ${rank} (${qualified ? 'QUALIFIED' : 'NOT QUALIFIED'})`, 'success');
            setProgress(p => ({
              ...p,
              completed: p.completed + 1,
              pending: Math.max(0, p.pending - 1)
            }));
          }, 300);
        } else {
          appendLog(`Student HTN ${hallTicket} (${fullName}) - Rank ${rank} - ${qualified ? 'QUALIFIED' : 'NOT QUALIFIED'} (Success)`, 'success');
        }

        return {
          ...prev,
          completed: nextCompleted,
          failed: nextFailed,
          pending: nextPending,
          currentStudent: `${hallTicket} (${fullName}) - Rank ${rank}`
        };
      });
    }, config.delay);
  };

  const appendLog = (text, type) => {
    setLogs(prev => [...prev, { time: getTimestamp(), text, type }]);
  };

  const handleExtractionComplete = () => {
    setIsRunning(false);
    setIsPaused(false);
    
    setProgress(prev => {
      // Append complete report and history job in global states
      const durationSecs = Math.floor(prev.total * (speedConfigs[selectedSpeed].delay / 1000));
      const formattedDuration = `${Math.floor(durationSecs / 60)}m ${durationSecs % 60}s`;

      const newReport = {
        id: `RPT-2026-${Math.floor(Math.random() * 800) + 100}`,
        name: reportName,
        type: exportExcel ? 'xlsx' : 'csv',
        records: prev.total,
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        size: `${(prev.total * 2.4).toFixed(1)} KB`,
        status: 'Completed',
        source: resultSource === 'Custom Result URL' ? 'Custom URL' : resultSource,
        speed: selectedSpeed,
        qualified: prev.completed,
        failed: prev.failed
      };

      const newJob = {
        id: `JOB-${Math.floor(Math.random() * 80000) + 10000}`,
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        records: prev.total,
        success: prev.completed,
        failed: prev.failed,
        duration: formattedDuration,
        status: 'Completed',
        source: resultSource === 'Custom Result URL' ? 'Custom URL' : resultSource
      };

      addReport(newReport);
      addHistoryJob(newJob);
      
      appendLog(`Extraction fully completed. File saved successfully at ${outputFolder}${reportName}.${newReport.type}`, 'success');
      addToast('Bulk extraction job completed successfully!', 'success');

      return {
        ...prev,
        currentStudent: 'Completed successfully.'
      };
    });
  };

  const pauseExtraction = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsPaused(true);
    appendLog('Extraction process paused by administrator.', 'warn');
    addToast('Extraction paused', 'warning');
  };

  const resumeExtraction = () => {
    setIsPaused(false);
    appendLog('Extraction process resumed.', 'info');
    addToast('Extraction resumed', 'success');
    runExtractionStep();
  };

  const stopExtraction = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setIsPaused(false);
    appendLog('Extraction process aborted by administrator.', 'error');
    addToast('Extraction aborted', 'error');
  };

  const progressPercent = progress.total > 0 
    ? Math.round(((progress.completed + progress.failed) / progress.total) * 100) 
    : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Main card config */}
      <div className="glassmorphism rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-md">
        <h2 className="text-xl font-outfit font-extrabold text-slate-900 dark:text-white mb-6">
          Bulk Result Processing
        </h2>

        <div className="space-y-6">
          {/* Section 1: File Upload */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Section 1: Input File Upload
            </h3>
            
            {!uploadedFile ? (
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-3
                  ${dragOver 
                    ? 'border-blue-500 bg-blue-50/20 dark:bg-indigo-950/20' 
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700'
                  }
                `}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileSelect} 
                  accept=".xlsx, .csv" 
                  className="hidden" 
                />
                <div className="p-3 bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-indigo-400 rounded-2xl">
                  <Upload className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Drag & Drop file here, or click to browse</p>
                  <p className="text-xs text-slate-500 mt-1">Supports Excel (.xlsx) and Comma-Separated Values (.csv)</p>
                </div>
                <button 
                  type="button"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 rounded-xl text-xs font-semibold shadow-sm transition-colors"
                >
                  Browse Files
                </button>
              </div>
            ) : (
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/50 dark:bg-slate-950/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-indigo-400 rounded-xl">
                    <FileCode className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px] sm:max-w-xs">{uploadedFile.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-500 font-semibold">{uploadedFile.size} &bull; {uploadedFile.totalRecords} Records</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    {uploadedFile.status}
                  </span>
                  <button 
                    onClick={removeFile}
                    className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Section 2: Source Config */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Section 2: Result Source Configuration
              </h3>
              <div className="space-y-3">
                <select
                  value={resultSource}
                  onChange={(e) => setResultSource(e.target.value)}
                  disabled={isRunning}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                >
                  <option value="AP EAPCET 2026 Results">AP EAPCET 2026 Results (Official Host)</option>
                  <option value="AP EAPCET 2025 Results">AP EAPCET 2025 Results (Official Host)</option>
                  <option value="Custom Result URL">Custom Result Mirror Link / URL</option>
                </select>

                {resultSource === 'Custom Result URL' && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative"
                  >
                    <Network className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400 dark:text-slate-500" />
                    <input 
                      type="url"
                      placeholder="https://eapcet-results-mirror.ap.gov.in/api"
                      value={customUrl}
                      onChange={(e) => setCustomUrl(e.target.value)}
                      disabled={isRunning}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl pl-10 pr-4 py-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </motion.div>
                )}
              </div>
            </div>

            {/* Section 4: Output Configuration */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Section 4: Output Configuration
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <FolderOpen className="absolute left-3 top-3 h-4 w-4 text-slate-400 dark:text-slate-500" />
                  <input
                    type="text"
                    value={outputFolder}
                    onChange={(e) => setOutputFolder(e.target.value)}
                    disabled={isRunning}
                    placeholder="Output Directory"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-[11px] text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    value={reportName}
                    onChange={(e) => setReportName(e.target.value)}
                    disabled={isRunning}
                    placeholder="Report Filename"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-[11px] text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={exportExcel} 
                    onChange={() => setExportExcel(!exportExcel)}
                    disabled={isRunning}
                    className="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500"
                  />
                  Excel Report (.xlsx)
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={exportCsv} 
                    onChange={() => setExportCsv(!exportCsv)}
                    disabled={isRunning}
                    className="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500"
                  />
                  CSV Report (.csv)
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={individualSheets} 
                    onChange={() => setIndividualSheets(!individualSheets)}
                    disabled={isRunning || !exportExcel}
                    className="rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
                  />
                  Individual Student Sheets
                </label>
              </div>
            </div>
          </div>

          {/* Section 3: Processing Speed Cards */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Section 3: Processing Speed
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.keys(speedConfigs).map((speed) => {
                const config = speedConfigs[speed];
                const isSelected = selectedSpeed === speed;
                return (
                  <button
                    key={speed}
                    onClick={() => !isRunning && setSelectedSpeed(speed)}
                    disabled={isRunning}
                    className={`text-left p-4 rounded-2xl border transition-all duration-200 relative flex flex-col justify-between h-32
                      ${isSelected 
                        ? 'border-blue-500 bg-blue-50/20 dark:bg-indigo-900/10 ring-2 ring-blue-500/20' 
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white/30 dark:bg-slate-950/20'
                      }
                      ${isRunning ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}
                    `}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{speed}</span>
                        {isSelected && (
                          <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-normal">
                        {config.desc}
                      </p>
                    </div>
                    <div className="mt-2 border-t border-slate-200 dark:border-slate-800 pt-2 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">Workers: {config.workers}</span>
                      <span className="text-[10px] font-bold text-blue-600 dark:text-indigo-400">{config.performance}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 5: Process Controls */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-3 w-full sm:w-auto">
              {!isRunning ? (
                <button
                  onClick={startExtraction}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-2xl text-xs font-bold shadow-lg shadow-blue-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Play className="h-4.5 w-4.5 fill-white" />
                  Start Extraction
                </button>
              ) : (
                <>
                  {isPaused ? (
                    <button
                      onClick={resumeExtraction}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-2xl text-xs font-bold shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
                    >
                      <Play className="h-4.5 w-4.5 fill-white" />
                      Resume Extraction
                    </button>
                  ) : (
                    <button
                      onClick={pauseExtraction}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-2xl text-xs font-bold shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5"
                    >
                      <Pause className="h-4.5 w-4.5" />
                      Pause
                    </button>
                  )}
                  <button
                    onClick={stopExtraction}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-2xl text-xs font-bold shadow-lg shadow-red-500/25 transition-all transform hover:-translate-y-0.5"
                  >
                    <Square className="h-4.5 w-4.5 fill-white" />
                    Stop
                  </button>
                </>
              )}
            </div>

            {isRunning && (
              <div className="flex items-center gap-2.5 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-indigo-400 rounded-xl text-[10px] font-bold uppercase tracking-wider animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span> Active Process running
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Processing Section (Live Running Status) */}
      <AnimatePresence>
        {(isRunning || progress.completed + progress.failed > 0) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Live Progress Card */}
            <div className="lg:col-span-2 glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-outfit font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                    </span>
                    Live Extraction Progress
                  </h3>
                  <span className="text-xs font-mono font-bold text-slate-500">{progressPercent}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 dark:bg-slate-900 rounded-full h-3.5 overflow-hidden border border-slate-200 dark:border-slate-800">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>

                {/* Current student marquee */}
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 font-semibold border-b border-slate-100 dark:border-slate-900/40 pb-3">
                  <span>Current Record:</span>
                  <span className="font-mono text-slate-700 dark:text-slate-300 truncate max-w-[250px]">{progress.currentStudent || 'Handshake handshake established'}</span>
                </div>

                {/* Grid stats */}
                <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                  <div className="p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-900/60 rounded-2xl">
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">Completed</span>
                    <p className="text-lg font-outfit font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{progress.completed}</p>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-900/60 rounded-2xl">
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">Pending</span>
                    <p className="text-lg font-outfit font-extrabold text-blue-600 dark:text-indigo-400 mt-1">{progress.pending}</p>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-900/60 rounded-2xl">
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">Failed</span>
                    <p className="text-lg font-outfit font-extrabold text-red-600 dark:text-red-400 mt-1">{progress.failed}</p>
                  </div>
                </div>
              </div>

              {/* Progress warning metadata */}
              <div className="mt-4 flex items-center gap-2 p-2.5 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 rounded-xl text-[10px] font-medium leading-normal">
                <AlertCircle className="h-4.5 w-4.5 flex-shrink-0" />
                <span>Keep this page open while extraction is active. Auto-save caching is active.</span>
              </div>
            </div>

            {/* Live Activity Console log */}
            <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between h-[320px] lg:h-auto">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-outfit font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Terminal className="h-4.5 w-4.5 text-slate-400" />
                  Live Activity Log
                </h3>
                <button 
                  onClick={() => setLogs([])}
                  className="text-[10px] font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  Clear Console
                </button>
              </div>

              {/* Scrollable console logs */}
              <div className="flex-1 bg-slate-950 rounded-2xl p-4 overflow-y-auto font-mono text-[10px] space-y-1.5 console-scrollbar border border-slate-900">
                {logs.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-slate-600 italic">
                    Console initialized. Waiting for action...
                  </div>
                ) : (
                  logs.map((log, index) => (
                    <div key={index} className="leading-relaxed whitespace-pre-wrap">
                      <span className="text-slate-600">[{log.time}]</span>{' '}
                      <span className={
                        log.type === 'success' ? 'text-emerald-400' :
                        log.type === 'error' ? 'text-rose-400 font-bold' :
                        log.type === 'warn' ? 'text-amber-400' :
                        'text-slate-300'
                      }>
                        {log.text}
                      </span>
                    </div>
                  ))
                )}
                <div ref={consoleEndRef} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
