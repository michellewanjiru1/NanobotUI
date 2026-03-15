import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { motion } from "motion/react";
import { Sparkles, TrendingUp, Clock, Calendar, CheckCircle2, Bell, Zap, Users, Mail } from "lucide-react";
import { toast } from "sonner";

interface Notification {
  id: string;
  type: "automation" | "leads" | "jobs" | "campaign" | "insight";
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: typeof Sparkles;
  color: string;
}

const notifications: Notification[] = [
  {
    id: "1",
    type: "automation",
    title: "Automation Complete!",
    message: "Job search automation found 12 new UI/UX positions matching your criteria",
    time: "5 min ago",
    read: false,
    icon: Zap,
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    id: "2",
    type: "leads",
    title: "New Leads Generated",
    message: "NanoBot discovered 25 agribusiness companies ready for outreach",
    time: "1 hour ago",
    read: false,
    icon: Users,
    color: "bg-blue-50 text-blue-600"
  },
  {
    id: "3",
    type: "campaign",
    title: "Campaign Performance Update",
    message: "Your email campaign achieved 32% open rate - 8% above average",
    time: "3 hours ago",
    read: false,
    icon: Mail,
    color: "bg-green-50 text-green-600"
  },
  {
    id: "4",
    type: "insight",
    title: "AI Insight",
    message: "Tech startups show 40% hiring increase this week - perfect timing for outreach",
    time: "Yesterday",
    read: true,
    icon: TrendingUp,
    color: "bg-purple-50 text-purple-600"
  },
  {
    id: "5",
    type: "jobs",
    title: "High Match Jobs Found",
    message: "3 jobs with 90%+ match score have been added to your results",
    time: "Yesterday",
    read: true,
    icon: Sparkles,
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    id: "6",
    type: "automation",
    title: "Daily Automation Complete",
    message: "All scheduled tasks completed successfully. 67 new results found.",
    time: "2 days ago",
    read: true,
    icon: CheckCircle2,
    color: "bg-green-50 text-green-600"
  }
];

export function Notifications() {
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    toast.success("All notifications marked as read");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Notifications" showNotifications={false} showBack />
      
      <div className="max-w-md mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Updates</h2>
            <p className="text-sm text-gray-600 mt-1">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Mark all read
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notification, index) => {
            const Icon = notification.icon;
            
            return (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  onClick={() => toast.success(`Opened: ${notification.title}`)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    notification.read
                      ? 'bg-white border-gray-100 hover:border-gray-200'
                      : 'bg-indigo-50/50 border-indigo-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex gap-3">
                    <div className={`w-10 h-10 rounded-xl ${notification.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className={`font-semibold text-sm ${notification.read ? 'text-gray-900' : 'text-gray-900'}`}>
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0 mt-1.5" />
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-2">
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{notification.time}</span>
                      </div>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State (if needed) */}
        {notifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">No notifications</h3>
            <p className="text-sm text-gray-600">
              We'll notify you when there's something new
            </p>
          </motion.div>
        )}

        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-white rounded-2xl border border-gray-100 p-6"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Notification Preferences</h3>
          
          <div className="space-y-4">
            {[
              { label: "Job Matches", description: "New jobs matching your profile", enabled: true },
              { label: "Application Updates", description: "Status of your applications", enabled: true },
              { label: "Trending Jobs", description: "Popular jobs in your field", enabled: true },
              { label: "Deadlines", description: "Application deadline reminders", enabled: true },
              { label: "Skill Recommendations", description: "Suggestions to improve your profile", enabled: false }
            ].map((pref, index) => (
              <div key={index} className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-medium text-sm text-gray-900">{pref.label}</div>
                  <div className="text-xs text-gray-600 mt-0.5">{pref.description}</div>
                </div>
                <button
                  onClick={() => toast.success(`${pref.label} ${pref.enabled ? 'disabled' : 'enabled'}`)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    pref.enabled ? 'bg-indigo-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      pref.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}