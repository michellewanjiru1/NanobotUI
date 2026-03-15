// Mock data for NanoBot AI Agent Dashboard

export interface Task {
  id: string;
  type: 'job_search' | 'lead_generation' | 'marketing' | 'research' | 'opportunity';
  title: string;
  status: 'running' | 'completed' | 'paused' | 'scheduled';
  progress: number;
  resultsCount?: number;
  startedAt: Date;
  estimatedCompletion?: Date;
  icon: string;
}

export interface ActivityItem {
  id: string;
  type: 'task_completed' | 'leads_found' | 'jobs_discovered' | 'campaign_sent' | 'insight_generated';
  title: string;
  description: string;
  timestamp: Date;
  icon: string;
  count?: number;
  color: string;
}

export interface Lead {
  id: string;
  companyName: string;
  industry: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  location: string;
  website?: string;
  score: number;
  tags: string[];
  addedAt: Date;
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: string;
  matchScore: number;
  skills: string[];
  postedAt: Date;
  url?: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  type: 'email' | 'social' | 'content';
  status: 'draft' | 'running' | 'completed' | 'paused';
  sentCount: number;
  openRate: number;
  responseRate: number;
  createdAt: Date;
}

export interface AIMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  data?: any;
}

export interface Automation {
  id: string;
  name: string;
  type: 'job_search' | 'lead_generation' | 'marketing' | 'research' | 'monitoring';
  description: string;
  status: 'active' | 'inactive' | 'running';
  schedule?: string;
  lastRun?: Date;
  resultsCount: number;
  icon: string;
  color: string;
}

// Mock current tasks
export const currentTasks: Task[] = [
  {
    id: '1',
    type: 'job_search',
    title: 'Finding UI/UX Internships in Nairobi',
    status: 'running',
    progress: 67,
    resultsCount: 12,
    startedAt: new Date(Date.now() - 120000),
    estimatedCompletion: new Date(Date.now() + 60000),
    icon: 'briefcase'
  },
  {
    id: '2',
    type: 'lead_generation',
    title: 'Agribusiness Companies in East Africa',
    status: 'running',
    progress: 45,
    resultsCount: 28,
    startedAt: new Date(Date.now() - 300000),
    estimatedCompletion: new Date(Date.now() + 180000),
    icon: 'users'
  },
  {
    id: '3',
    type: 'marketing',
    title: 'Email Outreach - Marketing Clients',
    status: 'completed',
    progress: 100,
    resultsCount: 50,
    startedAt: new Date(Date.now() - 3600000),
    icon: 'mail'
  }
];

// Mock activity timeline
export const activityTimeline: ActivityItem[] = [
  {
    id: '1',
    type: 'leads_found',
    title: 'Found 25 New Leads',
    description: 'Agribusiness companies in Kenya and Tanzania',
    timestamp: new Date(Date.now() - 300000),
    icon: 'users',
    count: 25,
    color: 'blue'
  },
  {
    id: '2',
    type: 'jobs_discovered',
    title: 'Discovered 10 Job Opportunities',
    description: 'UI/UX and Product Design positions',
    timestamp: new Date(Date.now() - 600000),
    icon: 'briefcase',
    count: 10,
    color: 'indigo'
  },
  {
    id: '3',
    type: 'campaign_sent',
    title: 'Marketing Outreach Completed',
    description: 'Sent 50 personalized emails with 32% open rate',
    timestamp: new Date(Date.now() - 3600000),
    icon: 'mail',
    count: 50,
    color: 'green'
  },
  {
    id: '4',
    type: 'insight_generated',
    title: 'Market Insight Generated',
    description: 'Tech startups in Nairobi show 40% hiring increase',
    timestamp: new Date(Date.now() - 7200000),
    icon: 'lightbulb',
    color: 'purple'
  },
  {
    id: '5',
    type: 'task_completed',
    title: 'Competitor Analysis Complete',
    description: 'Analyzed 15 competitors in the fintech space',
    timestamp: new Date(Date.now() - 10800000),
    icon: 'target',
    color: 'orange'
  }
];

// Mock leads
export const mockLeads: Lead[] = [
  {
    id: '1',
    companyName: 'AgroTech Solutions',
    industry: 'Agribusiness',
    contactPerson: 'Sarah Kimani',
    email: 'sarah@agrotech.co.ke',
    phone: '+254 700 123 456',
    location: 'Nairobi, Kenya',
    website: 'www.agrotech.co.ke',
    score: 92,
    tags: ['High Priority', 'Warm Lead', 'Agriculture'],
    addedAt: new Date(Date.now() - 300000)
  },
  {
    id: '2',
    companyName: 'FarmConnect Ltd',
    industry: 'Agriculture Tech',
    contactPerson: 'John Mwangi',
    email: 'j.mwangi@farmconnect.co.ke',
    location: 'Kisumu, Kenya',
    website: 'www.farmconnect.co.ke',
    score: 88,
    tags: ['Qualified', 'Technology', 'Expanding'],
    addedAt: new Date(Date.now() - 600000)
  },
  {
    id: '3',
    companyName: 'Green Harvest Co',
    industry: 'Organic Farming',
    contactPerson: 'Grace Mutua',
    email: 'grace@greenharvest.co.tz',
    location: 'Arusha, Tanzania',
    score: 85,
    tags: ['Organic', 'Export-Ready', 'Growing'],
    addedAt: new Date(Date.now() - 900000)
  }
];

// Mock job opportunities
export const mockJobs: JobOpportunity[] = [
  {
    id: '1',
    title: 'UI/UX Designer',
    company: 'Safaricom',
    location: 'Nairobi, Kenya',
    type: 'Full-time',
    salary: 'KES 120,000 - 180,000',
    matchScore: 94,
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    postedAt: new Date(Date.now() - 86400000)
  },
  {
    id: '2',
    title: 'Product Designer Intern',
    company: 'Twiga Foods',
    location: 'Nairobi, Kenya',
    type: 'Internship',
    salary: 'KES 40,000 - 60,000',
    matchScore: 89,
    skills: ['UI Design', 'Mobile Design', 'Wireframing'],
    postedAt: new Date(Date.now() - 172800000)
  },
  {
    id: '3',
    title: 'UX Researcher',
    company: 'M-KOPA',
    location: 'Remote',
    type: 'Full-time',
    salary: 'KES 150,000 - 200,000',
    matchScore: 86,
    skills: ['User Research', 'Data Analysis', 'Usability Testing'],
    postedAt: new Date(Date.now() - 259200000)
  }
];

// Mock marketing campaigns
export const mockCampaigns: MarketingCampaign[] = [
  {
    id: '1',
    name: 'Q1 Email Outreach - Tech Startups',
    type: 'email',
    status: 'completed',
    sentCount: 50,
    openRate: 32,
    responseRate: 12,
    createdAt: new Date(Date.now() - 3600000)
  },
  {
    id: '2',
    name: 'LinkedIn Content Series',
    type: 'social',
    status: 'running',
    sentCount: 12,
    openRate: 45,
    responseRate: 8,
    createdAt: new Date(Date.now() - 86400000)
  }
];

// Mock automations
export const mockAutomations: Automation[] = [
  {
    id: '1',
    name: 'Daily Job Search',
    type: 'job_search',
    description: 'Automatically search for UI/UX positions daily',
    status: 'active',
    schedule: 'Daily at 9:00 AM',
    lastRun: new Date(Date.now() - 3600000),
    resultsCount: 145,
    icon: 'briefcase',
    color: 'indigo'
  },
  {
    id: '2',
    name: 'Lead Generation - Agribusiness',
    type: 'lead_generation',
    description: 'Find companies in agriculture sector',
    status: 'running',
    schedule: 'Every Monday & Thursday',
    lastRun: new Date(Date.now() - 7200000),
    resultsCount: 89,
    icon: 'users',
    color: 'blue'
  },
  {
    id: '3',
    name: 'Weekly Market Research',
    type: 'research',
    description: 'Track market trends and competitor activities',
    status: 'active',
    schedule: 'Weekly on Sunday',
    lastRun: new Date(Date.now() - 86400000),
    resultsCount: 34,
    icon: 'search',
    color: 'purple'
  },
  {
    id: '4',
    name: 'Email Campaign Monitor',
    type: 'monitoring',
    description: 'Track email campaign performance',
    status: 'active',
    schedule: 'Real-time',
    lastRun: new Date(Date.now() - 1800000),
    resultsCount: 67,
    icon: 'activity',
    color: 'green'
  },
  {
    id: '5',
    name: 'Social Media Outreach',
    type: 'marketing',
    description: 'Automated LinkedIn connection requests',
    status: 'inactive',
    schedule: 'Daily at 10:00 AM',
    lastRun: new Date(Date.now() - 172800000),
    resultsCount: 23,
    icon: 'share-2',
    color: 'orange'
  }
];

// Chat suggestions for different task types
export const chatSuggestions = [
  "Find UI/UX internships in Nairobi",
  "Generate 20 leads for agribusiness companies",
  "Run email outreach for marketing clients",
  "Analyze competitors in fintech space",
  "Search for remote design opportunities",
  "Find tech startups hiring in Kenya"
];

// AI status states
export type AIStatus = 'idle' | 'thinking' | 'searching' | 'analyzing' | 'automating';

// Productivity metrics
export interface ProductivityMetrics {
  leadsGenerated: { value: number; change: number };
  jobsDiscovered: { value: number; change: number };
  campaignsSent: { value: number; change: number };
  tasksCompleted: { value: number; change: number };
}

export const mockMetrics: ProductivityMetrics = {
  leadsGenerated: { value: 234, change: 12 },
  jobsDiscovered: { value: 145, change: 8 },
  campaignsSent: { value: 89, change: 15 },
  tasksCompleted: { value: 67, change: 5 }
};

// Chart data for analytics
export const weeklyActivityData = [
  { day: 'Mon', leads: 12, jobs: 8, campaigns: 3 },
  { day: 'Tue', leads: 19, jobs: 12, campaigns: 5 },
  { day: 'Wed', leads: 15, jobs: 10, campaigns: 4 },
  { day: 'Thu', leads: 25, jobs: 15, campaigns: 7 },
  { day: 'Fri', leads: 22, jobs: 18, campaigns: 6 },
  { day: 'Sat', leads: 8, jobs: 5, campaigns: 2 },
  { day: 'Sun', leads: 10, jobs: 7, campaigns: 1 }
];

export const performanceData = [
  { month: 'Jan', efficiency: 65 },
  { month: 'Feb', efficiency: 72 },
  { month: 'Mar', efficiency: 85 }
];
