import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Command, Search, Briefcase, Users, Mail, TrendingUp, X } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";

interface CommandBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandBar({ isOpen, onClose }: CommandBarProps) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const commands = [
    {
      category: "Quick Actions",
      items: [
        {
          icon: Briefcase,
          label: "Find Jobs",
          description: "Search for job opportunities",
          action: () => {
            navigate("/chat");
            toast.success("Opening job search...");
            onClose();
          }
        },
        {
          icon: Users,
          label: "Generate Leads",
          description: "Find new business leads",
          action: () => {
            navigate("/automations");
            toast.success("Opening lead generation...");
            onClose();
          }
        },
        {
          icon: Mail,
          label: "Start Campaign",
          description: "Launch marketing outreach",
          action: () => {
            navigate("/automations");
            toast.success("Opening campaigns...");
            onClose();
          }
        },
        {
          icon: TrendingUp,
          label: "View Analytics",
          description: "See productivity insights",
          action: () => {
            navigate("/analytics");
            onClose();
          }
        }
      ]
    },
    {
      category: "Navigation",
      items: [
        {
          icon: Command,
          label: "Dashboard",
          description: "Go to main dashboard",
          action: () => {
            navigate("/");
            onClose();
          }
        },
        {
          icon: Search,
          label: "AI Assistant",
          description: "Chat with NanoBot",
          action: () => {
            navigate("/chat");
            onClose();
          }
        },
        {
          icon: Briefcase,
          label: "Results",
          description: "View all results",
          action: () => {
            navigate("/results");
            onClose();
          }
        }
      ]
    }
  ];

  const filteredCommands = commands.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
    )
  })).filter(category => category.items.length > 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Command Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-md mx-4 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 p-4 border-b border-gray-200">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                autoFocus
                className="flex-1 text-sm focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Commands List */}
            <div className="max-h-96 overflow-y-auto p-2">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((category) => (
                  <div key={category.category} className="mb-4">
                    <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">
                      {category.category}
                    </div>
                    <div className="space-y-1">
                      {category.items.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={index}
                            onClick={item.action}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-100 transition-colors text-left"
                          >
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-semibold text-gray-900">
                                {item.label}
                              </div>
                              <div className="text-xs text-gray-500">
                                {item.description}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center">
                  <div className="text-sm text-gray-500">No commands found</div>
                  <div className="text-xs text-gray-400 mt-1">
                    Try searching for something else
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-1 bg-white rounded border border-gray-200">⌘</kbd>
                  <span>+</span>
                  <kbd className="px-2 py-1 bg-white rounded border border-gray-200">K</kbd>
                  <span>to open</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-1 bg-white rounded border border-gray-200">ESC</kbd>
                  <span>to close</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
