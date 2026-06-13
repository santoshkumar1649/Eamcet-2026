export const mockStats = {
  totalProcessed: 14250,
  qualified: 11970,
  notQualified: 2280,
  reportsGenerated: 48,
};

export const mockDailyActivity = [
  { date: 'Jun 07', processed: 850, failed: 25 },
  { date: 'Jun 08', processed: 1200, failed: 40 },
  { date: 'Jun 09', processed: 980, failed: 15 },
  { date: 'Jun 10', processed: 2300, failed: 95 },
  { date: 'Jun 11', processed: 1500, failed: 30 },
  { date: 'Jun 12', processed: 3100, failed: 120 },
  { date: 'Jun 13', processed: 4320, failed: 160 },
];

export const mockProcessedOverTime = [
  { name: 'Jan', count: 12000 },
  { name: 'Feb', count: 18500 },
  { name: 'Mar', count: 24000 },
  { name: 'Apr', count: 35000 },
  { name: 'May', count: 48000 },
  { name: 'Jun', count: 62250 },
];

export const mockQualificationRatio = [
  { name: 'Qualified', value: 11970, color: '#3b82f6' }, // Indigo-Blue
  { name: 'Not Qualified', value: 2280, color: '#ef4444' }, // Red
];

export const mockReports = [
  {
    id: 'RPT-2026-001',
    name: 'AP_EAPCET_2026_Engineering_AdityaCollege',
    type: 'xlsx',
    records: 450,
    date: '2026-06-13 14:23',
    size: '1.2 MB',
    status: 'Completed',
    source: 'AP EAPCET 2026 Results',
    speed: 'Turbo',
    qualified: 382,
    failed: 68,
  },
  {
    id: 'RPT-2026-002',
    name: 'AP_EAPCET_2026_Agriculture_SriVenkateswara',
    type: 'csv',
    records: 890,
    date: '2026-06-13 10:15',
    size: '850 KB',
    status: 'Completed',
    source: 'AP EAPCET 2026 Results',
    speed: 'Fast',
    qualified: 721,
    failed: 169,
  },
  {
    id: 'RPT-2026-003',
    name: 'AP_EAPCET_2025_Engineering_VignanInst',
    type: 'xlsx',
    records: 1250,
    date: '2026-06-12 18:45',
    size: '3.4 MB',
    status: 'Completed',
    source: 'AP EAPCET 2025 Results',
    speed: 'Normal',
    qualified: 1040,
    failed: 210,
  },
  {
    id: 'RPT-2026-004',
    name: 'AP_EAPCET_2026_Pharmacy_GietRajamahendri',
    type: 'xlsx',
    records: 320,
    date: '2026-06-11 11:30',
    size: '950 KB',
    status: 'Completed',
    source: 'AP EAPCET 2026 Results',
    speed: 'Turbo',
    qualified: 285,
    failed: 35,
  },
  {
    id: 'RPT-2026-005',
    name: 'AP_EAPCET_2026_Engineering_JntuKakinada',
    type: 'csv',
    records: 1540,
    date: '2026-06-10 15:20',
    size: '1.8 MB',
    status: 'Completed',
    source: 'AP EAPCET 2026 Results',
    speed: 'Fast',
    qualified: 1390,
    failed: 150,
  },
  {
    id: 'RPT-2026-006',
    name: 'AP_EAPCET_CustomURL_AdikaviNannaya',
    type: 'xlsx',
    records: 750,
    date: '2026-06-09 09:12',
    size: '2.1 MB',
    status: 'Completed',
    source: 'Custom Result URL',
    speed: 'Slow',
    qualified: 610,
    failed: 140,
  }
];

export const mockHistory = [
  {
    id: 'JOB-94827',
    date: '2026-06-13 14:20',
    records: 450,
    success: 450,
    failed: 0,
    duration: '1m 24s',
    status: 'Completed',
    source: 'AP EAPCET 2026 Results',
  },
  {
    id: 'JOB-94826',
    date: '2026-06-13 10:10',
    records: 890,
    success: 885,
    failed: 5,
    duration: '3m 42s',
    status: 'Completed',
    source: 'AP EAPCET 2026 Results',
  },
  {
    id: 'JOB-94825',
    date: '2026-06-12 18:30',
    records: 1250,
    success: 1245,
    failed: 5,
    duration: '8m 15s',
    status: 'Completed',
    source: 'AP EAPCET 2025 Results',
  },
  {
    id: 'JOB-94824',
    date: '2026-06-12 14:05',
    records: 300,
    success: 240,
    failed: 60,
    duration: '1m 05s',
    status: 'Failed',
    source: 'Custom Result URL',
  },
  {
    id: 'JOB-94823',
    date: '2026-06-11 11:22',
    records: 320,
    success: 320,
    failed: 0,
    duration: '1m 10s',
    status: 'Completed',
    source: 'AP EAPCET 2026 Results',
  },
  {
    id: 'JOB-94822',
    date: '2026-06-10 15:01',
    records: 1540,
    success: 1528,
    failed: 12,
    duration: '5m 54s',
    status: 'Completed',
    source: 'AP EAPCET 2026 Results',
  },
];

export const mockFaqs = [
  {
    question: 'How do I upload students list for bulk extraction?',
    answer: 'Navigate to the "Bulk Result Extraction" page. You can drag and drop your Excel (.xlsx) or CSV (.csv) file directly into the upload area or click the "Browse File" button. The file should contain a column named "Hall Ticket Number" or "Registration Number".'
  },
  {
    question: 'What is the Custom Result URL configuration?',
    answer: 'If the official results hosting server has changed or you are querying a different mirror link, you can select "Custom Result URL" in the Result Source Configuration and input the direct endpoint. The system will then parse results from that specific URL.'
  },
  {
    question: 'How do the different processing speeds affect extraction?',
    answer: 'The speed controls the number of concurrent workers fetching results. "Slow" (1 worker) is friendly to official servers. "Normal" (5 workers) is balanced. "Fast" (15 workers) works for high-bandwidth setups. "Turbo" (30 workers) achieves maximum throughput but may cause IP rate-limiting, depending on target server firewalls.'
  },
  {
    question: 'Can I export reports in both CSV and Excel formats?',
    answer: 'Yes! In the Output Configuration section, you can toggle Excel Report (.xlsx) and CSV Report (.csv) separately. You can even check "Individual Student Sheets" to create a separate sheet for each student in the generated Excel workbook.'
  },
  {
    question: 'What happens if a student query fails during extraction?',
    answer: 'If a request fails (e.g. timeout or server overload), it will be logged in red in the live activity console. The network retry settings will automatically retry the request up to the specified count before marking it as "Failed" in the report. You can resume/stop the extraction at any point.'
  }
];

export const studentFirstNames = ['Anil', 'Suresh', 'Ramesh', 'Priya', 'Sneha', 'Deepak', 'Ganesh', 'Kavitha', 'Vijay', 'Rahul', 'Sai', 'Kiran', 'Harish', 'Divya', 'Sri', 'Bhaskar', 'Manish', 'Jyothi', 'Lakshmi', 'Ravi'];
export const studentLastNames = ['Reddy', 'Yadav', 'Rao', 'Chowdary', 'Naidu', 'Kumar', 'Sharma', 'Patel', 'Verma', 'Goud', 'Murthy', 'Somayajulu', 'Raju', 'Babu', 'Prasad', 'Rani', 'Sastry', 'Bhat', 'Joshi', 'Menon'];
