import { useState } from "react";
import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { motion } from "motion/react";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Calendar,
  Download
} from "lucide-react";
import { toast } from "sonner";
import {
  mockMetrics,
  weeklyActivityData,
  performanceData,
  activityTimeline
} from "../data/mockData";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

export function Analytics() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter'>('week');

  const metrics = [
    {
      label: 'Leads Generated',
      value: mockMetrics.leadsGenerated.value,
      change: mockMetrics.leadsGenerated.change,
      color: 'blue',
      icon: TrendingUp
    },
    {
      label: 'Jobs Discovered',
      value: mockMetrics.jobsDiscovered.value,
      change: mockMetrics.jobsDiscovered.change,
      color: 'indigo',
      icon: TrendingUp
    },
    {
      label: 'Campaigns Sent',
      value: mockMetrics.campaignsSent.value,
      change: mockMetrics.campaignsSent.change,
      color: 'green',
      icon: TrendingUp
    },
    {
      label: 'Tasks Completed',
      value: mockMetrics.tasksCompleted.value,
      change: mockMetrics.tasksCompleted.change,
      color: 'purple',
      icon: TrendingUp
    }
  ];

  const colorMap: Record<string, string> = {
    blue: 'from-blue-500 to-cyan-600',
    indigo: 'from-indigo-500 to-purple-600',
    green: 'from-green-500 to-emerald-600',
    purple: 'from-purple-500 to-pink-600'
  };

  const bgColorMap: Record<string, string> = {
    blue: 'bg-blue-100',
    indigo: 'bg-indigo-100',
    green: 'bg-green-100',
    purple: 'bg-purple-100'
  };

  const textColorMap: Record<string, string> = {
    blue: 'text-blue-600',
    indigo: 'text-indigo-600',
    green: 'text-green-600',
    purple: 'text-purple-600'
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Analytics" showBack />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold mb-1">AI Productivity</h2>
              <p className="text-indigo-100 text-sm">Track NanoBot's performance</p>
            </div>
            <button
              onClick={() => toast.success('Exporting analytics report...')}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-colors"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>

          {/* Time Range Selector */}
          <div className="flex gap-2">
            {(['week', 'month', 'quarter'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`flex-1 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  timeRange === range
                    ? 'bg-white text-indigo-600'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const isPositive = metric.change > 0;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-4 border border-gray-200"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[metric.color]} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {metric.value}
                </div>
                
                <div className="text-xs text-gray-600 mb-2">
                  {metric.label}
                </div>
                
                <div className={`flex items-center gap-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  <span className="text-xs font-semibold">
                    {isPositive ? '+' : ''}{metric.change}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Weekly Activity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-4 border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Weekly Activity</h3>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              Last 7 days
            </div>
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12 }}
                stroke="#9ca3af"
              />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="leads" fill="#3b82f6" name="Leads" radius={[4, 4, 0, 0]} />
              <Bar dataKey="jobs" fill="#6366f1" name="Jobs" radius={[4, 4, 0, 0]} />
              <Bar dataKey="campaigns" fill="#10b981" name="Campaigns" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Performance Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-4 border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">AI Efficiency Trend</h3>
            <div className="flex items-center gap-1 px-2 py-1 bg-green-100 rounded-lg">
              <TrendingUp className="w-3 h-3 text-green-600" />
              <span className="text-xs font-semibold text-green-600">+15%</span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12 }}
                stroke="#9ca3af"
              />
              <YAxis
                tick={{ fontSize: 12 }}
                stroke="#9ca3af"
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Line
                type="monotone"
                dataKey="efficiency"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ fill: '#6366f1', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Activity Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-4 border border-gray-200"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Activity Breakdown</h3>
          
          <div className="space-y-3">
            {[
              { label: 'Lead Generation', value: 45, color: 'blue' },
              { label: 'Job Discovery', value: 30, color: 'indigo' },
              { label: 'Marketing', value: 15, color: 'green' },
              { label: 'Research', value: 10, color: 'purple' }
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">{item.label}</span>
                  <span className="text-sm font-semibold text-gray-900">{item.value}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className={`h-full bg-gradient-to-r ${colorMap[item.color]}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-4 border border-purple-200"
        >
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">Recent Achievements</h3>
          </div>

          <div className="space-y-2">
            {activityTimeline.slice(0, 3).map((activity) => (
              <div key={activity.id} className="bg-white rounded-xl p-3 border border-purple-100">
                <div className="font-semibold text-sm text-gray-900 mb-1">
                  {activity.title}
                </div>
                <div className="text-xs text-gray-600">
                  {activity.description}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
