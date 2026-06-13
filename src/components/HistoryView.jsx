import React from 'react';
import { motion } from 'framer-motion';
import { 
  History, 
  Trash2, 
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Timer,
  PlayCircle
} from 'lucide-react';

export default function HistoryView({ history, clearHistoryJob, addToast }) {
  const handleExportJobLog = (job) => {
    addToast(`Exporting JSON logs for ${job.id}...`, 'success');
  };

  const getStats = () => {
    const totalJobs = history.length;
    const totalProcessed = history.reduce((acc, curr) => acc + curr.records, 0);
    const totalSuccess = history.reduce((acc, curr) => acc + curr.success, 0);
    const overallSuccessRate = totalProcessed > 0 ? ((totalSuccess / totalProcessed) * 100).toFixed(1) : '100';

    return [
      { label: 'Total Jobs Extracted', value: totalJobs, icon: PlayCircle, color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20' },
      { label: 'Cumulative Rows Processed', value: totalProcessed.toLocaleString(), icon: History, color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20' },
      { label: 'Overall Query Accuracy', value: `${overallSuccessRate}%`, icon: TrendingUp, color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20' }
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
      {/* Quick stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {getStats().map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="glassmorphism rounded-2xl p-4 flex items-center justify-between border border-slate-200 dark:border-slate-800 shadow-sm">
              <div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">{stat.label}</span>
                <p className="text-xl font-outfit font-extrabold text-slate-900 dark:text-white mt-1">{stat.value}</p>
              </div>
              <div className={`p-2.5 rounded-xl ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* History Log Table */}
      <div className="glassmorphism rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/10">
          <div>
            <h3 className="font-outfit font-bold text-sm text-slate-900 dark:text-white">Job Audit Trail</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Chronological history of API extraction runs</p>
          </div>
          <span className="text-[10px] text-slate-400 font-mono font-bold bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-lg">
            Total Logs: {history.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          {history.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <History className="h-10 w-10 mx-auto text-slate-400 mb-2.5" />
              <p className="text-xs font-semibold">No previous runs registered</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100/50 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                  <th className="p-4">Job ID</th>
                  <th className="p-4">Source Endpoint</th>
                  <th className="p-4">Records</th>
                  <th className="p-4">Success</th>
                  <th className="p-4">Failed</th>
                  <th className="p-4">Duration</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date Run</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-900 text-slate-700 dark:text-slate-300">
                {history.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/20">
                    <td className="p-4 font-mono font-bold text-slate-400 dark:text-slate-500">{job.id}</td>
                    <td className="p-4 font-semibold text-slate-950 dark:text-white">{job.source}</td>
                    <td className="p-4 font-bold">{job.records}</td>
                    <td className="p-4 text-emerald-600 dark:text-emerald-400 font-bold">{job.success}</td>
                    <td className="p-4 text-red-600 dark:text-red-400 font-bold">{job.failed}</td>
                    <td className="p-4 font-mono flex items-center gap-1.5 mt-2">
                      <Timer className="h-3.5 w-3.5 text-slate-400" /> {job.duration}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase
                        ${job.status === 'Completed' 
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                          : 'bg-red-500/10 text-red-600 dark:text-red-400'
                        }
                      `}>
                        {job.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400 dark:text-slate-500">{job.date}</td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => handleExportJobLog(job)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg transition-colors"
                          title="Export Console Logs"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => { clearHistoryJob(job.id); addToast(`Removed history trace ${job.id}`, 'info'); }}
                          className="p-1.5 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 rounded-lg transition-colors"
                          title="Clear from Trail"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </motion.div>
  );
}
