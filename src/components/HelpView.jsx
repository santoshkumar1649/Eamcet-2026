import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  BookOpen, 
  MessageSquare, 
  FileText, 
  ExternalLink,
  Info
} from 'lucide-react';
import { mockFaqs } from '../data/mockData';

export default function HelpView({ addToast }) {
  const [openFaq, setOpenFaq] = useState(null);
  
  // Support Form State
  const [subject, setSubject] = useState('');
  const [msg, setMsg] = useState('');
  const [urgency, setUrgency] = useState('normal');

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!subject || !msg) {
      addToast('Please fill in both the subject and description fields', 'warning');
      return;
    }
    addToast('Support ticket dispatched successfully. Reference ID: #TK-' + Math.floor(Math.random() * 8000 + 1000), 'success');
    setSubject('');
    setMsg('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Top Banner Guide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md">
          <h3 className="font-outfit font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="h-4.5 w-4.5 text-blue-600 dark:text-indigo-400" />
            Admin User Guide
          </h3>
          <p className="text-[11px] text-slate-555 dark:text-slate-400 mt-1">
            Learn the standard operations of the AP EAPCET Bulk Result Extraction System.
          </p>

          <div className="mt-5 space-y-4">
            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-blue-100 dark:bg-blue-950 font-bold text-xs text-blue-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                1
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Prepare Excel / CSV file</p>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-normal">
                  Create a spreadsheet containing your student records. The system will look for column headers like <b>"Hall Ticket Number"</b> or <b>"HTN"</b>.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-blue-100 dark:bg-blue-950 font-bold text-xs text-blue-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                2
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Configure parameters</p>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-normal">
                  Upload the file, select the exam year (2025/2026), and pick a worker query speed. Use <b>Slow</b> or <b>Normal</b> if querying off-site public servers to avoid IP blocks.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-blue-100 dark:bg-blue-950 font-bold text-xs text-blue-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                3
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Download report & check history</p>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-normal">
                  Once the process finishes, the output is saved to your configured output folder. You can download the reports from the <b>Reports</b> tab or audit past logs in <b>History</b>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Documentation Links Panel */}
        <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between">
          <div>
            <h3 className="font-outfit font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-blue-600 dark:text-indigo-400" />
              Documentation Links
            </h3>
            <p className="text-[10px] text-slate-500 mt-1">Official guidelines and support documents</p>
            
            <div className="mt-4 space-y-2.5">
              <a 
                href="https://eapcet-sche.aptonline.in/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-905/30 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-semibold group transition-all"
              >
                <span>AP SCHE Portal</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
              </a>

              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); addToast('Downloading extraction API schema docs...', 'info'); }}
                className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-905/30 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-semibold group transition-all"
              >
                <span>Result Schema API Docs</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
              </a>

              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); addToast('Downloading spreadsheet configuration template...', 'success'); }}
                className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-905/30 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-semibold group transition-all"
              >
                <span>Student XLSX Template</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
              </a>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-500 flex items-center gap-1.5 leading-normal">
            <Info className="h-4.5 w-4.5 text-blue-550 flex-shrink-0" />
            <span>Updates are published alongside university counsel sessions.</span>
          </div>
        </div>
      </div>

      {/* FAQs and Support Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* FAQs Accordion */}
        <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md">
          <h3 className="font-outfit font-extrabold text-sm text-slate-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h3>

          <div className="space-y-3">
            {mockFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl overflow-hidden bg-white/20 dark:bg-slate-950/20"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center px-4 py-3.5 text-left text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-4 pb-4 text-[10.5px] text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-900/40 pt-2.5"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Support Form */}
        <div className="glassmorphism rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between">
          <div>
            <h3 className="font-outfit font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-blue-600 dark:text-indigo-400" />
              Contact System Support
            </h3>
            <p className="text-[10px] text-slate-500 mt-1">Submit help requests directly to college technical administrators</p>
            
            <form onSubmit={handleSupportSubmit} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
                  Ticket Subject
                </label>
                <input 
                  type="text" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Rate limiting error on official API mirror"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-slate-100 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
                  Urgency Priority
                </label>
                <select 
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-700 dark:text-slate-350 focus:outline-none"
                >
                  <option value="normal">Normal (Routine Query)</option>
                  <option value="high">High (Active Admission Period)</option>
                  <option value="critical">Critical (Complete API Blockage)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
                  Detailed Description
                </label>
                <textarea 
                  rows="3"
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Please describe the issue, target year, speed parameters, and any error logs generated in the live console..."
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-slate-100 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-[11px] font-bold shadow-md shadow-blue-500/10 transition-all transform hover:-translate-y-0.5"
                >
                  <Send className="h-3.5 w-3.5 fill-white" />
                  Dispatch Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
