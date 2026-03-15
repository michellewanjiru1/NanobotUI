import { motion } from "motion/react";
import { Briefcase, Users, Mail, Search, TrendingUp, Pause, Play, X, Clock } from "lucide-react";
import type { Task } from "../data/mockData";
import { Progress } from "./ui/progress";

interface TaskCardProps {
  task: Task;
  onPause?: () => void;
  onResume?: () => void;
  onCancel?: () => void;
}

export function TaskCard({ task, onPause, onResume, onCancel }: TaskCardProps) {
  const iconMap = {
    briefcase: Briefcase,
    users: Users,
    mail: Mail,
    search: Search,
    trending: TrendingUp
  };

  const Icon = iconMap[task.icon as keyof typeof iconMap] || Briefcase;

  const statusColors = {
    running: 'border-blue-200 bg-blue-50',
    completed: 'border-green-200 bg-green-50',
    paused: 'border-orange-200 bg-orange-50',
    scheduled: 'border-purple-200 bg-purple-50'
  };

  const statusTextColors = {
    running: 'text-blue-700',
    completed: 'text-green-700',
    paused: 'text-orange-700',
    scheduled: 'text-purple-700'
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = Math.abs(date.getTime() - now.getTime());
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border-2 ${statusColors[task.status]} p-4`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl ${task.status === 'running' ? 'bg-gradient-to-br from-indigo-500 to-purple-600' : task.status === 'completed' ? 'bg-green-500' : 'bg-gray-400'} flex items-center justify-center text-white flex-shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="font-semibold text-gray-900 text-sm leading-tight">
              {task.title}
            </h4>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusTextColors[task.status]} bg-white/60 flex-shrink-0`}>
              {task.status}
            </span>
          </div>

          {task.status === 'running' && (
            <div className="space-y-2 mt-3">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>{task.progress}% complete</span>
                {task.estimatedCompletion && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(task.estimatedCompletion)} remaining</span>
                  </div>
                )}
              </div>
              <Progress value={task.progress} className="h-1.5" />
            </div>
          )}

          {task.resultsCount !== undefined && (
            <p className="text-xs text-gray-600 mt-2">
              <span className="font-semibold text-indigo-600">{task.resultsCount}</span> results found
            </p>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-2 mt-3">
            {task.status === 'running' && onPause && (
              <button
                onClick={onPause}
                className="flex items-center gap-1 px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200"
              >
                <Pause className="w-3 h-3" />
                Pause
              </button>
            )}
            {task.status === 'paused' && onResume && (
              <button
                onClick={onResume}
                className="flex items-center gap-1 px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-indigo-600 hover:bg-indigo-50 transition-colors border border-indigo-200"
              >
                <Play className="w-3 h-3" />
                Resume
              </button>
            )}
            {(task.status === 'running' || task.status === 'paused') && onCancel && (
              <button
                onClick={onCancel}
                className="flex items-center gap-1 px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 transition-colors border border-red-200"
              >
                <X className="w-3 h-3" />
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
