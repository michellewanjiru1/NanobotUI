import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { motion } from "motion/react";
import { User, FileText, Award, Briefcase, Link as LinkIcon, Settings, LogOut, CheckCircle2, AlertCircle, Bookmark } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router";

export function Profile() {
  const profileCompletion = 75;
  const profileSuggestions = [
    { id: 1, text: "Upload your resume", completed: true },
    { id: 2, text: "Add 3 more skills", completed: true },
    { id: 3, text: "Link your portfolio", completed: false },
    { id: 4, text: "Complete work experience", completed: true },
    { id: 5, text: "Add certifications", completed: false }
  ];

  const stats = [
    { label: "Automations", value: "12", color: "text-blue-600" },
    { label: "Results Found", value: "234", color: "text-purple-600", link: "/results" },
    { label: "Tasks Done", value: "67", color: "text-green-600" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="My Profile" />
      
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
              JD
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">Jane Doe</h2>
              <p className="text-gray-600 text-sm mt-0.5">UI/UX Designer</p>
              <p className="text-gray-500 text-xs mt-1">Nairobi, Kenya</p>
            </div>
            <button
              onClick={() => toast.success("Edit profile clicked")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
            {stats.map((stat, index) => (
              <div key={index}>
                {stat.link ? (
                  <Link to={stat.link} className="block text-center hover:opacity-80 transition-opacity">
                    <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                    <div className="text-xs text-gray-600 mt-1">{stat.label}</div>
                  </Link>
                ) : (
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                    <div className="text-xs text-gray-600 mt-1">{stat.label}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Profile Strength */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-sm p-6 text-white"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Profile Strength</h3>
            <span className="text-2xl font-bold">{profileCompletion}%</span>
          </div>
          
          <div className="w-full bg-white/20 rounded-full h-3 mb-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${profileCompletion}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="bg-white h-3 rounded-full"
            />
          </div>

          <p className="text-indigo-100 text-sm">
            Complete your profile to get better job matches!
          </p>
        </motion.div>

        {/* Profile Completion Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Complete Your Profile</h3>
          <div className="space-y-3">
            {profileSuggestions.map((suggestion, index) => (
              <motion.div
                key={suggestion.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  suggestion.completed ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  {suggestion.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <span className={`text-sm flex-1 ${
                  suggestion.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                }`}>
                  {suggestion.text}
                </span>
                {!suggestion.completed && (
                  <button
                    onClick={() => toast.success(`Started: ${suggestion.text}`)}
                    className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    Add
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <h3 className="font-semibold text-gray-900 px-6 pt-6 pb-3">Quick Actions</h3>
          <div className="divide-y divide-gray-100">
            <Link
              to="/saved"
              className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                <Bookmark className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-900 text-sm">Saved Jobs</div>
                <div className="text-xs text-gray-500">View your bookmarked positions</div>
              </div>
            </Link>

            <button
              onClick={() => toast.success("Opening resume manager...")}
              className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-900 text-sm">My Resume</div>
                <div className="text-xs text-gray-500">View and update your CV</div>
              </div>
            </button>

            <button
              onClick={() => toast.success("Opening skills manager...")}
              className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-900 text-sm">Skills & Certifications</div>
                <div className="text-xs text-gray-500">Manage your expertise</div>
              </div>
            </button>

            <button
              onClick={() => toast.success("Opening work experience...")}
              className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-900 text-sm">Work Experience</div>
                <div className="text-xs text-gray-500">Add your job history</div>
              </div>
            </button>

            <button
              onClick={() => toast.success("Opening portfolio links...")}
              className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                <LinkIcon className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-900 text-sm">Portfolio & Links</div>
                <div className="text-xs text-gray-500">Showcase your work</div>
              </div>
            </button>
          </div>
        </motion.div>

        {/* Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <button
            onClick={() => toast.success("Opening settings...")}
            className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors"
          >
            <Settings className="w-5 h-5 text-gray-600" />
            <span className="flex-1 text-left font-medium text-gray-900 text-sm">Settings & Preferences</span>
          </button>
          
          <button
            onClick={() => toast.success("Logging out...")}
            className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors border-t border-gray-100"
          >
            <LogOut className="w-5 h-5 text-red-600" />
            <span className="flex-1 text-left font-medium text-red-600 text-sm">Log Out</span>
          </button>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}