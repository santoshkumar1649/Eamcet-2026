import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  Eye, 
  FileSpreadsheet, 
  FileText, 
  ChevronRight,
  Info,
  Calendar,
  Grid,
  List,
  AlertTriangle
} from 'lucide-react';

export default function ReportsView({ reports, deleteReport, addToast }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  const [selectedReport, setSelectedReport] = useState(null);
  const [reportToDelete, setReportToDelete] = useState(null);

  // Filtered reports
  const filteredReports = reports.filter((rpt) => {
    const matchesSearch = rpt.name.toLowerCase().includes(searchQuery.toLowerCase()) || rpt.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || rpt.type === filterType;
    return matchesSearch && matchesType;
  });

  const triggerDownload = (report) => {
    addToast(`Downloading ${report.name}.${report.type}...`, 'success');
  };

  const confirmDelete = (report) => {
    setReportToDelete(report);
  };

  const executeDelete = () => {
    if (reportToDelete) {
      deleteReport(reportToDelete.id);
      addToast(`Report ${reportToDelete.name} deleted`, 'success');
      setReportToDelete(null);
    }
  };

  // Generate 5 mock student entries for previewing report
  const getPreviewStudents = (report) => {
    return [
      { htn: '260840192', name: 'Kiran Kumar', rank: '1,425', status: 'Qualified' },
      { htn: '260840225', name: 'Sai Lakshmi', rank: '8,941', status: 'Qualified' },
      { htn: '260840391', name: 'Deepak Reddy', rank: '24,310', status: 'Qualified' },
      { htn: '260840450', name: 'Vijay Naidu', rank: '42,850', status: 'Qualified' },
      { htn: '260840501', name: 'Sneha Rao', rank: '58,912', status: 'Not Qualified' }
    ];
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Search and Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 glassmorphism rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search reports by filename or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
          />
        </div>

        <div className="flex w-full sm:w-auto items-center justify-end gap-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-700 dark:text-slate-300 focus:outline-none font-medium"
            >
              <option value="all">All Formats</option>
              <option value="xlsx">Excel (.xlsx)</option>
              <option value="csv">CSV (.csv)</option>
            </select>
          </div>

          <div className="border-l border-slate-200 dark:border-slate-800 h-6 mx-1"></div>

          {/* Toggle View Mode */}
          <div className="flex p-0.5 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200/50 dark:border-slate-800/50">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-indigo-400 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Grid View"
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'table' ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-indigo-400 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Table View"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Reports display container */}
      {filteredReports.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 glassmorphism rounded-3xl border border-slate-200 dark:border-slate-800 text-center">
          <div className="h-16 w-16 bg-slate-100 dark:bg-slate-950 rounded-2xl flex items-center justify-center text-slate-400 mb-4 border border-slate-200 dark:border-slate-800">
            <FileText className="h-8 w-8" />
          </div>
          <h3 className="font-outfit font-bold text-slate-700 dark:text-slate-300 text-sm">No Reports Found</h3>
          <p className="text-xs text-slate-500 max-w-xs mt-1">
            Try adjusting your search criteria or head over to the Bulk Extraction page to process a new report.
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredReports.map((report) => (
            <motion.div
              layout
              key={report.id}
              whileHover={{ y: -4 }}
              className="glassmorphism rounded-2xl p-5 border border-slate-200 dark:border-slate-800/80 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div className={`p-2.5 rounded-xl text-white shadow-md
                    ${report.type === 'xlsx' ? 'bg-gradient-to-tr from-emerald-500 to-teal-500' : 'bg-gradient-to-tr from-blue-500 to-indigo-500'}
                  `}>
                    <FileSpreadsheet className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 font-bold bg-slate-100 dark:bg-slate-950 px-2 py-0.5 rounded">
                    {report.id}
                  </span>
                </div>

                <div className="mt-4">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate" title={report.name}>
                    {report.name}
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-500 font-semibold mt-1">
                    Records: {report.records} &bull; Size: {report.size}
                  </p>
                </div>

                {/* mini stats */}
                <div className="grid grid-cols-2 gap-2 mt-4 text-center">
                  <div className="bg-slate-50 dark:bg-slate-950/40 p-1.5 rounded-xl border border-slate-100 dark:border-slate-900/50">
                    <span className="text-[8px] text-slate-400 dark:text-slate-500 uppercase font-bold">Qualified</span>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{report.qualified}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-950/40 p-1.5 rounded-xl border border-slate-100 dark:border-slate-900/50">
                    <span className="text-[8px] text-slate-400 dark:text-slate-500 uppercase font-bold">Failures</span>
                    <p className="text-xs font-bold text-red-600 dark:text-red-400">{report.failed}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {report.date}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedReport(report)}
                    className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg transition-colors"
                    title="View Report Details"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => triggerDownload(report)}
                    className="p-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg transition-colors"
                    title="Download Report"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => confirmDelete(report)}
                    className="p-1.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                    title="Delete Report"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        /* Table Layout */
        <div className="glassmorphism rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                  <th className="p-4">Report ID</th>
                  <th className="p-4">Report Name</th>
                  <th className="p-4">Format</th>
                  <th className="p-4">Records</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-900">
                {filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/20 text-slate-700 dark:text-slate-300">
                    <td className="p-4 font-mono font-bold text-slate-400 dark:text-slate-500">{report.id}</td>
                    <td className="p-4 font-semibold text-slate-950 dark:text-white max-w-[200px] truncate">{report.name}</td>
                    <td className="p-4">
                      <span className={`inline-flex px-2 py-0.5 rounded font-bold uppercase text-[9px]
                        ${report.type === 'xlsx' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'}
                      `}>
                        {report.type}
                      </span>
                    </td>
                    <td className="p-4 font-bold">{report.records}</td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> {report.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400 dark:text-slate-500">{report.date}</td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setSelectedReport(report)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => triggerDownload(report)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => confirmDelete(report)}
                          className="p-1.5 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 rounded-lg"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Confirmation Dialog for Delete */}
      <AnimatePresence>
        {reportToDelete && (
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl"
            >
              <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
                <AlertTriangle className="h-6 w-6" />
                <h4 className="font-outfit font-extrabold text-sm">Delete Report?</h4>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
                Are you sure you want to permanently delete **{reportToDelete.name}**? This action will remove the extraction results cache from disk. This cannot be undone.
              </p>
              <div className="flex gap-3 mt-6 justify-end">
                <button
                  onClick={() => setReportToDelete(null)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={executeDelete}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-red-500/20"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Details View Modal */}
      <AnimatePresence>
        {selectedReport && (
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/10">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded uppercase">
                    {selectedReport.id}
                  </span>
                  <h3 className="font-outfit font-extrabold text-sm text-slate-900 dark:text-white mt-1.5">{selectedReport.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedReport(null)}
                  className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6 max-h-[500px] overflow-y-auto">
                {/* Meta details grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-slate-900/40">
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase">Source</span>
                    <p className="font-bold text-slate-700 dark:text-slate-300 mt-1 truncate">{selectedReport.source}</p>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-slate-900/40">
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase">Speed Config</span>
                    <p className="font-bold text-slate-700 dark:text-slate-300 mt-1">{selectedReport.speed}</p>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-slate-900/40">
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase">File size</span>
                    <p className="font-bold text-slate-700 dark:text-slate-300 mt-1">{selectedReport.size}</p>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-slate-900/40">
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase">Format</span>
                    <p className="font-bold text-blue-600 dark:text-indigo-400 mt-1 uppercase">{selectedReport.type}</p>
                  </div>
                </div>

                {/* Statistical Breakdown */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Execution Statistics
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-blue-500/5 dark:bg-indigo-950/10 border border-blue-500/10 dark:border-indigo-950/30 rounded-2xl">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">Total Processed</span>
                      <p className="text-2xl font-outfit font-extrabold text-blue-600 dark:text-indigo-400 mt-1">{selectedReport.records}</p>
                    </div>
                    <div className="p-4 bg-emerald-500/5 dark:bg-emerald-950/10 border border-emerald-500/10 dark:border-emerald-950/30 rounded-2xl">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">Qualified</span>
                      <p className="text-2xl font-outfit font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{selectedReport.qualified}</p>
                    </div>
                    <div className="p-4 bg-red-500/5 dark:bg-red-950/10 border border-red-500/10 dark:border-red-950/30 rounded-2xl">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">Failed / Excluded</span>
                      <p className="text-2xl font-outfit font-extrabold text-red-600 dark:text-red-400 mt-1">{selectedReport.failed}</p>
                    </div>
                  </div>
                </div>

                {/* Simulated Student List Preview */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Student Rank Records Preview (First 5 Rows)
                    </h4>
                    <span className="text-[10px] text-slate-400">Total lines: {selectedReport.records}</span>
                  </div>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                    <table className="w-full text-left border-collapse text-[11px]">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold">
                          <th className="p-3">Hall Ticket No.</th>
                          <th className="p-3">Candidate Name</th>
                          <th className="p-3">Rank Obtained</th>
                          <th className="p-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-900 text-slate-700 dark:text-slate-300">
                        {getPreviewStudents(selectedReport).map((student, sidx) => (
                          <tr key={sidx} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                            <td className="p-3 font-mono font-semibold">{student.htn}</td>
                            <td className="p-3 font-medium text-slate-950 dark:text-white">{student.name}</td>
                            <td className="p-3 font-bold">{student.rank}</td>
                            <td className="p-3">
                              <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase
                                ${student.status === 'Qualified' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'}
                              `}>
                                {student.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/10">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold flex items-center gap-1">
                  <Info className="h-3.5 w-3.5" /> Full report resides locally in output path.
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedReport(null)}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850 rounded-xl text-xs font-semibold"
                  >
                    Close Preview
                  </button>
                  <button
                    onClick={() => { triggerDownload(selectedReport); setSelectedReport(null); }}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md"
                  >
                    Download Spreadsheet
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
