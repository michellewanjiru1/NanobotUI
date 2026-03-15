import { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { CommandBar } from "../components/CommandBar";
import { AIStatusIndicator } from "../components/AIStatus";
import { TaskCard } from "../components/TaskCard";
import { motion, AnimatePresence } from "motion/react";
import {
  Briefcase,
  Users,
  Mail,
  Search,
  TrendingUp,
  Zap,
  Plus,
  Activity,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { toast } from "sonner";
import { currentTasks, activityTimeline, mockMetrics, type AIStatus } from "../data/mockData";
import { Link } from "react-router";

export function Dashboard() {
  const [aiStatus, setAiStatus] = useState<AIStatus>('automating');
  const [currentTask, setCurrentTask] = useState('Finding UI/UX internships...');
  const [tasks, setTasks] = useState(currentTasks);
  const [activities] = useState(activityTimeline.slice(0, 5));
  const [showCommandBar, setShowCommandBar] = useState(false);

  useEffect(() => {
    // Simulate AI status changes
    const interval = setInterval(() => {
      const statuses: AIStatus[] = ['searching', 'analyzing', 'automating', 'thinking'];
      const taskMessages = [
        'Finding UI/UX internships...',
        'Analyzing market trends...',
        'Generating leads...',
        'Processing campaign data...'
      ];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      const randomTask = taskMessages[Math.floor(Math.random() * taskMessages.length)];
      
      setAiStatus(randomStatus);
      setCurrentTask(randomTask);
    }, 5000);

    // Keyboard shortcut for command bar
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandBar(true);
      }
      if (e.key === 'Escape') {
        setShowCommandBar(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(interval);
    };
  }, []);

  const handlePauseTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'paused' as const } : t));
    toast.success('Task paused');
  };

  const handleResumeTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'running' as const } : t));
    toast.success('Task resumed');
  };

  const handleCancelTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    toast.success('Task cancelled');
  };

  const quickActions = [
    {
      icon: Briefcase,
      label: 'Job Search',
      color: 'from-indigo-500 to-purple-600',
      path: '/automations?type=job_search'
    },
    {
      icon: Users,
      label: 'Lead Gen',
      color: 'from-blue-500 to-cyan-600',
      path: '/automations?type=lead_generation'
    },
    {
      icon: Mail,
      label: 'Marketing',
      color: 'from-green-500 to-emerald-600',
      path: '/automations?type=marketing'
    },
    {
      icon: Search,
      label: 'Research',
      color: 'from-purple-500 to-pink-600',
      path: '/automations?type=research'
    }
  ];

  const getActivityIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      users: Users,
      briefcase: Briefcase,
      mail: Mail,
      lightbulb: TrendingUp,
      target: Search,
      activity: Activity
    };
    return icons[iconName] || Activity;
  };

  const getActivityColor = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'bg-blue-100 text-blue-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600'
    };
    return colors[color] || 'bg-gray-100 text-gray-600';
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = Math.abs(now.getTime() - date.getTime());
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header showNotifications showSearch onCommandClick={() => setShowCommandBar(true)} />
      <CommandBar isOpen={showCommandBar} onClose={() => setShowCommandBar(false)} />
      
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* AI Status Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg"
        >
          <AIStatusIndicator status={aiStatus} currentTask={currentTask} />
          
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <div className="text-2xl font-bold">{mockMetrics.tasksCompleted.value}</div>
              <div className="text-xs text-indigo-100 mt-1">Tasks Completed</div>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-green-300" />
                <span className="text-xs text-green-300">+{mockMetrics.tasksCompleted.change}%</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <div className="text-2xl font-bold">{mockMetrics.leadsGenerated.value}</div>
              <div className="text-xs text-indigo-100 mt-1">Leads Found</div>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-green-300" />
                <span className="text-xs text-green-300">+{mockMetrics.leadsGenerated.change}%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Quick Actions</h3>
            <Link
              to="/automations"
              className="text-xs text-indigo-600 font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => toast.success(`Opening ${action.label} automation...`)}
                  className="bg-white rounded-2xl p-4 border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-semibold text-gray-900">{action.label}</div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Active Tasks */}
        {tasks.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-gray-900">Active Tasks</h3>
              </div>
              <Link
                to="/chat"
                className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-medium hover:bg-indigo-700 transition-colors"
              >
                <Plus className="w-3 h-3" />
                New Task
              </Link>
            </div>
            
            <div className="space-y-3">
              <AnimatePresence>
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onPause={() => handlePauseTask(task.id)}
                    onResume={() => handleResumeTask(task.id)}
                    onCancel={() => handleCancelTask(task.id)}
                  />
                ))}
              </AnimatePresence>
            </div>
          </section>
        )}

        {/* Activity Timeline */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-gray-900">Recent Activity</h3>
            </div>
            <Link
              to="/analytics"
              className="text-xs text-indigo-600 font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="space-y-3">
            {activities.map((activity, index) => {
              const Icon = getActivityIcon(activity.icon);
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl p-4 border border-gray-200 flex items-start gap-3"
                >
                  <div className={`w-10 h-10 rounded-xl ${getActivityColor(activity.color)} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm">{activity.title}</h4>
                    <p className="text-xs text-gray-600 mt-0.5">{activity.description}</p>
                    <span className="text-xs text-gray-400 mt-1 block">
                      {formatTimestamp(activity.timestamp)}
                    </span>
                  </div>

                  {activity.count && (
                    <div className="flex-shrink-0">
                      <div className="px-2 py-1 bg-indigo-100 rounded-lg">
                        <span className="text-sm font-bold text-indigo-600">+{activity.count}</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* AI Suggestions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-4 border border-purple-200"
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold text-gray-900">AI Suggestions</h4>
          </div>
          
          <div className="space-y-2">
            <div className="bg-white rounded-xl p-3 border border-purple-100">
              <p className="text-sm text-gray-900">
                <span className="font-semibold">25 new leads</span> in agribusiness are ready to contact
              </p>
              <button className="mt-2 text-xs text-purple-600 font-medium hover:text-purple-700">
                View Leads →
              </button>
            </div>
            
            <div className="bg-white rounded-xl p-3 border border-purple-100">
              <p className="text-sm text-gray-900">
                <span className="font-semibold">Tech startups</span> show 40% hiring increase this week
              </p>
              <button className="mt-2 text-xs text-purple-600 font-medium hover:text-purple-700">
                Explore Jobs →
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}