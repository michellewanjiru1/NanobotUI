import { useState } from "react";
import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { motion } from "motion/react";
import {
  Briefcase,
  Users,
  Mail,
  Search,
  Activity,
  Share2,
  Play,
  Pause,
  Settings,
  Calendar,
  Plus
} from "lucide-react";
import { toast } from "sonner";
import { mockAutomations, type Automation } from "../data/mockData";
import { Switch } from "../components/ui/switch";

export function Automations() {
  const [automations, setAutomations] = useState(mockAutomations);
  const [filter, setFilter] = useState<string>('all');

  const iconMap: Record<string, any> = {
    briefcase: Briefcase,
    users: Users,
    mail: Mail,
    search: Search,
    activity: Activity,
    'share-2': Share2
  };

  const colorMap: Record<string, string> = {
    indigo: 'from-indigo-500 to-purple-600',
    blue: 'from-blue-500 to-cyan-600',
    green: 'from-green-500 to-emerald-600',
    purple: 'from-purple-500 to-pink-600',
    orange: 'from-orange-500 to-red-500'
  };

  const statusBadgeColors: Record<string, string> = {
    active: 'bg-green-100 text-green-700 border-green-200',
    running: 'bg-blue-100 text-blue-700 border-blue-200',
    inactive: 'bg-gray-100 text-gray-700 border-gray-200'
  };

  const handleToggleAutomation = (id: string) => {
    setAutomations(prev =>
      prev.map(auto =>
        auto.id === id
          ? { ...auto, status: auto.status === 'active' ? 'inactive' : 'active' }
          : auto
      )
    );
    toast.success('Automation status updated');
  };

  const handleRunNow = (automation: Automation) => {
    setAutomations(prev =>
      prev.map(auto =>
        auto.id === automation.id ? { ...auto, status: 'running' } : auto
      )
    );
    toast.success(`Running ${automation.name}...`);
    
    setTimeout(() => {
      setAutomations(prev =>
        prev.map(auto =>
          auto.id === automation.id ? { ...auto, status: 'active' } : auto
        )
      );
      toast.success('Automation completed!');
    }, 3000);
  };

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Job Search', value: 'job_search' },
    { label: 'Leads', value: 'lead_generation' },
    { label: 'Marketing', value: 'marketing' },
    { label: 'Research', value: 'research' }
  ];

  const filteredAutomations =
    filter === 'all'
      ? automations
      : automations.filter(auto => auto.type === filter);

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = Math.abs(now.getTime() - date.getTime());
    const hours = Math.floor(diff / 3600000);
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Automations" showBack />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white"
        >
          <h2 className="text-2xl font-bold mb-1">Task Automations</h2>
          <p className="text-indigo-100 text-sm">
            {automations.filter(a => a.status === 'active').length} of{' '}
            {automations.length} automations active
          </p>

          <button
            onClick={() => toast.success('Create new automation')}
            className="mt-4 flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl text-sm font-medium hover:bg-white/30 transition-colors w-full justify-center"
          >
            <Plus className="w-4 h-4" />
            Create New Automation
          </button>
        </motion.div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                filter === f.value
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-indigo-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Automations List */}
        <div className="space-y-3">
          {filteredAutomations.map((automation, index) => {
            const Icon = iconMap[automation.icon] || Activity;
            return (
              <motion.div
                key={automation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                      colorMap[automation.color]
                    } flex items-center justify-center text-white flex-shrink-0`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900 text-sm">
                        {automation.name}
                      </h4>
                      <Switch
                        checked={automation.status === 'active' || automation.status === 'running'}
                        onCheckedChange={() => handleToggleAutomation(automation.id)}
                        disabled={automation.status === 'running'}
                      />
                    </div>

                    <p className="text-xs text-gray-600 mb-2">
                      {automation.description}
                    </p>

                    <div className="flex items-center gap-2 flex-wrap mb-3">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-lg border ${
                          statusBadgeColors[automation.status]
                        }`}
                      >
                        {automation.status}
                      </span>
                      
                      {automation.schedule && (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          {automation.schedule}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-xs text-gray-500">
                        {automation.lastRun ? (
                          <>Last run: {formatDate(automation.lastRun)}</>
                        ) : (
                          'Never run'
                        )}
                        {' • '}
                        <span className="font-semibold text-indigo-600">
                          {automation.resultsCount}
                        </span>{' '}
                        results
                      </div>

                      <div className="flex items-center gap-1">
                        {automation.status !== 'running' && (
                          <button
                            onClick={() => handleRunNow(automation)}
                            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Run now"
                          >
                            <Play className="w-4 h-4 text-gray-600" />
                          </button>
                        )}
                        {automation.status === 'running' && (
                          <button
                            onClick={() => {
                              setAutomations(prev =>
                                prev.map(auto =>
                                  auto.id === automation.id
                                    ? { ...auto, status: 'active' }
                                    : auto
                                )
                              );
                              toast.success('Automation paused');
                            }}
                            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Pause"
                          >
                            <Pause className="w-4 h-4 text-gray-600" />
                          </button>
                        )}
                        <button
                          onClick={() => toast.success('Opening settings...')}
                          className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Settings"
                        >
                          <Settings className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredAutomations.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Activity className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">No automations found</h3>
            <p className="text-sm text-gray-600">
              Try a different filter or create a new automation
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
