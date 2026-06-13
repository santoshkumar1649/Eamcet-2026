import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { 
  Users, 
  Award, 
  UserX, 
  FileSpreadsheet, 
  TrendingUp, 
  ArrowUpRight, 
  Clock, 
  FileCheck 
} from 'lucide-react';
import { mockStats, mockDailyActivity, mockProcessedOverTime, mockQualificationRatio } from '../data/mockData';

// Custom Count Up Hook/Component
function CountUp({ end, duration = 1.2 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrameId;

    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / (duration * 1000);

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return <>{count.toLocaleString()}</>;
}

export default function DashboardView({ reports, history }) {
  // Compute dynamic stats based on local reports / history
  const totalStats = {
    processed: mockStats.totalProcessed + reports.reduce((acc, curr) => acc + curr.records, 0),
    qualified: mockStats.qualified + reports.reduce((acc, curr) => acc + curr.qualified, 0),
    notQualified: mockStats.notQualified + reports.reduce((acc, curr) => acc + curr.failed, 0),
    reports: mockStats.reportsGenerated + reports.length
  };

  const statCards = [
    {
      title: 'Total Students Processed',
      value: totalStats.processed,
      icon: Users,
      color: 'from-blue-500 to-indigo-500',
      shadow: 'shadow-blue-500/10',
      accent: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50/50 dark:bg-blue-950/20',
      change: '+14% from last week'
    },
    {
      title: 'Qualified Students',
      value: totalStats.qualified,
      icon: Award,
      color: 'from-emerald-500 to-teal-500',
      shadow: 'shadow-emerald-500/10',
      accent: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50/50 dark:bg-emerald-950/20',
      change: '84.0% Avg. Qualification'
    },
    {
      title: 'Not Qualified Students',
      value: totalStats.notQualified,
      icon: UserX,
      color: 'from-red-500 to-rose-500',
      shadow: 'shadow-red-500/10',
      accent: 'text-red-600 dark:text-red-400',
      bg: 'bg-red-50/50 dark:bg-red-950/20',
      change: '16.0% Avg. Fail rate'
    },
    {
      title: 'Total Reports Generated',
      value: totalStats.reports,
      icon: FileSpreadsheet,
      color: 'from-violet-500 to-purple-500',
      shadow: 'shadow-violet-500/10',
      accent: 'text-violet-600 dark:text-violet-400',
      bg: 'bg-violet-50/50 dark:bg-violet-950/20',
      change: 'Excel & CSV compilation'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-800 p-6 sm:p-8 text-white shadow-xl shadow-indigo-500/20">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-56 h-56 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 -mb-10 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold">
              <SparklesIcon className="h-3.5 w-3.5" /> AP EAPCET Admissions Portal 2026
            </span>
            <h2 className="text-2xl sm:text-3xl font-outfit font-extrabold tracking-tight">
              Welcome back, Administrator
            </h2>
            <p className="text-blue-100 text-sm max-w-xl">
              Extract, query, and structure bulk AP EAPCET Hall Ticket ranks instantly. Run normal queries or override configuration settings in the Speed control panel.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl flex flex-col items-center">
              <span className="text-[10px] text-blue-200 font-semibold uppercase">API Status</span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 mt-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span> Operational
              </span>
            </div>
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl flex flex-col items-center">
              <span className="text-[10px] text-blue-200 font-semibold uppercase">Active Extractor</span>
              <span className="text-xs font-bold mt-1 text-white">4 Workers (Idle)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`glassmorphism rounded-2xl p-5 flex flex-col justify-between shadow-lg ${card.shadow} border border-slate-200 dark:border-slate-800/80`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{card.title}</span>
                <div className={`p-2.5 rounded-xl ${card.bg} ${card.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl sm:text-3xl font-outfit font-extrabold tracking-tight text-slate-900 dark:text-white">
                  <CountUp end={card.value} />
                </h3>
                <div className="flex items-center gap-1.5 mt-2">
                  <ArrowUpRight className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">{card.change}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Visualizations / Recharts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Daily Activity */}
        <div className="lg:col-span-2 glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-outfit font-bold text-sm text-slate-900 dark:text-white">Daily Extraction Activity</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Total requests parsed vs network lookup faults</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-blue-500"></span> Processed</span>
              <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-red-500"></span> Faults</span>
            </div>
          </div>
          <div className="h-72 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockDailyActivity} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(15,23,42,0.9)', 
                    border: 'none', 
                    borderRadius: '12px',
                    color: '#fff'
                  }} 
                />
                <Bar dataKey="processed" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={28} />
                <Bar dataKey="failed" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Qualification Ratio Pie Chart */}
        <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md">
          <div className="mb-4">
            <h3 className="font-outfit font-bold text-sm text-slate-900 dark:text-white">Qualification Status Ratio</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Overall academic qualification benchmark</p>
          </div>
          <div className="h-60 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockQualificationRatio}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {mockQualificationRatio.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(15,23,42,0.9)', 
                    border: 'none', 
                    borderRadius: '12px',
                    color: '#fff'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Text inside Donut Chart */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold font-outfit text-slate-900 dark:text-white">84%</span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">Qualified Rate</span>
            </div>
          </div>
          <div className="flex justify-center gap-6 text-xs mt-2 font-semibold">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-blue-500"></div>
              <span className="text-slate-600 dark:text-slate-400">Qualified ({totalStats.qualified.toLocaleString()})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500"></div>
              <span className="text-slate-600 dark:text-slate-400">Failed ({totalStats.notQualified.toLocaleString()})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart 3 & Recent Activity Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 3: Processed Over Time Area */}
        <div className="lg:col-span-2 glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md">
          <div>
            <h3 className="font-outfit font-bold text-sm text-slate-900 dark:text-white">Processed Students Over Time</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Aggregate query milestones mapped monthly</p>
          </div>
          <div className="h-64 w-full text-xs mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockProcessedOverTime} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(15,23,42,0.9)', 
                    border: 'none', 
                    borderRadius: '12px',
                    color: '#fff'
                  }} 
                />
                <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity List widget */}
        <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between">
          <div>
            <h3 className="font-outfit font-bold text-sm text-slate-900 dark:text-white">Recent Job Logs</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Instant logs from execution queues</p>
          </div>
          <div className="mt-4 flex-1 space-y-3.5">
            {history.slice(0, 4).map((job, idx) => (
              <div key={idx} className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900/40 pb-2.5 last:border-b-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{job.id}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">{job.source} &bull; {job.records} rows</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase
                    ${job.status === 'Completed' 
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                      : 'bg-red-500/10 text-red-600 dark:text-red-400'
                    }
                  `}>
                    {job.status}
                  </span>
                  <p className="text-[9px] text-slate-400 dark:text-slate-600 mt-1">{job.date}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-center">
            <span className="text-[10px] text-blue-600 dark:text-indigo-400 font-bold hover:underline cursor-not-allowed">
              Query complete audit reports &rarr;
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Sparkles Icon
function SparklesIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z" />
      <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" />
    </svg>
  );
}
