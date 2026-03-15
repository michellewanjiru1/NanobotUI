import { motion } from "motion/react";
import { Brain, Loader2, Search, BarChart3, Zap } from "lucide-react";
import type { AIStatus } from "../data/mockData";

interface AIStatusProps {
  status: AIStatus;
  currentTask?: string;
}

export function AIStatusIndicator({ status, currentTask }: AIStatusProps) {
  const statusConfig = {
    idle: {
      icon: Brain,
      color: "bg-gray-500",
      text: "Idle",
      textColor: "text-gray-600",
      pulseColor: "bg-gray-400"
    },
    thinking: {
      icon: Brain,
      color: "bg-purple-500",
      text: "Thinking",
      textColor: "text-purple-600",
      pulseColor: "bg-purple-400"
    },
    searching: {
      icon: Search,
      color: "bg-blue-500",
      text: "Searching",
      textColor: "text-blue-600",
      pulseColor: "bg-blue-400"
    },
    analyzing: {
      icon: BarChart3,
      color: "bg-indigo-500",
      text: "Analyzing",
      textColor: "text-indigo-600",
      pulseColor: "bg-indigo-400"
    },
    automating: {
      icon: Zap,
      color: "bg-green-500",
      text: "Automating",
      textColor: "text-green-600",
      pulseColor: "bg-green-400"
    }
  };

  const config = statusConfig[status];
  const Icon = config.icon;
  const isActive = status !== 'idle';

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        {/* Avatar with icon */}
        <motion.div
          className={`w-12 h-12 rounded-full ${config.color} flex items-center justify-center text-white shadow-lg`}
          animate={isActive ? { scale: [1, 1.05, 1] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {isActive ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <Icon className="w-6 h-6" />
          )}
        </motion.div>

        {/* Pulse ring when active */}
        {isActive && (
          <motion.div
            className={`absolute inset-0 rounded-full ${config.pulseColor} opacity-75`}
            animate={{ scale: [1, 1.5, 1], opacity: [0.75, 0, 0.75] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        )}

        {/* Status indicator dot */}
        <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 ${config.color} rounded-full border-2 border-white`} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold ${config.textColor}`}>
            NanoBot
          </span>
          <span className="text-xs text-gray-400">•</span>
          <span className="text-xs text-gray-500">{config.text}</span>
        </div>
        {currentTask && (
          <p className="text-xs text-gray-600 truncate mt-0.5">
            {currentTask}
          </p>
        )}
      </div>
    </div>
  );
}
