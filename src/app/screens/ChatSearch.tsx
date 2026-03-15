import { useState, useRef, useEffect } from "react";
import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { motion, AnimatePresence } from "motion/react";
import { Send, Mic, Sparkles, Briefcase, Users, Mail, Search as SearchIcon } from "lucide-react";
import { toast } from "sonner";
import { chatSuggestions, mockJobs, mockLeads, type AIMessage } from "../data/mockData";
import { Badge } from "../components/ui/badge";

export function ChatSearch() {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: "1",
      type: "bot",
      content: "Hi! I'm NanoBot 🤖 Your intelligent AI assistant for job search, lead generation, marketing, and research. Ask me anything!",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: AIMessage = {
      id: Date.now().toString(),
      type: "user",
      content: messageText,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate AI typing
    setIsTyping(true);

    setTimeout(() => {
      const query = messageText.toLowerCase();
      let botResponse: AIMessage;

      // Determine task type and generate appropriate response
      if (query.includes('job') || query.includes('intern') || query.includes('position') || query.includes('ui') || query.includes('ux') || query.includes('design')) {
        // Job search
        const filteredJobs = mockJobs.filter(job => {
          if (query.includes('remote')) return job.location === 'Remote';
          if (query.includes('nairobi')) return job.location.includes('Nairobi');
          if (query.includes('intern')) return job.type === 'Internship';
          return true;
        });

        botResponse = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: `I found ${filteredJobs.length} ${filteredJobs.length === 1 ? 'job' : 'jobs'} matching your criteria! 🎯`,
          data: { type: 'jobs', items: filteredJobs },
          timestamp: new Date()
        };
      } else if (query.includes('lead') || query.includes('agri') || query.includes('business') || query.includes('compan')) {
        // Lead generation
        const filteredLeads = mockLeads.filter(lead => {
          if (query.includes('agri')) return lead.industry.toLowerCase().includes('agri');
          return true;
        });

        botResponse = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: `Great! I generated ${filteredLeads.length} ${filteredLeads.length === 1 ? 'lead' : 'leads'} for you. 🎯`,
          data: { type: 'leads', items: filteredLeads },
          timestamp: new Date()
        };
      } else if (query.includes('market') || query.includes('email') || query.includes('outreach') || query.includes('campaign')) {
        // Marketing automation
        botResponse = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: `I'll set up an email outreach campaign for you! This automation will:\n\n✅ Identify target contacts\n✅ Personalize email templates\n✅ Schedule send times\n✅ Track open & response rates\n\nWould you like me to start the campaign?`,
          data: { type: 'marketing' },
          timestamp: new Date()
        };
      } else if (query.includes('research') || query.includes('competitor') || query.includes('analyz') || query.includes('market trend')) {
        // Research task
        botResponse = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: `I'm starting a market research task! I'll analyze:\n\n📊 Industry trends\n🎯 Competitor activities\n💡 Market opportunities\n📈 Growth indicators\n\nThis will take a few moments...`,
          data: { type: 'research' },
          timestamp: new Date()
        };
      } else {
        // General response
        botResponse = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: `I can help you with:\n\n💼 Job Search - Find opportunities\n👥 Lead Generation - Discover businesses\n📧 Marketing - Run email campaigns\n🔍 Research - Analyze markets\n\nWhat would you like me to do?`,
          timestamp: new Date()
        };
      }

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleVoiceSearch = () => {
    setIsListening(true);
    toast.success("Listening... Try saying 'Find remote jobs'");
    
    setTimeout(() => {
      setIsListening(false);
      setInputValue("Find remote UI/UX positions");
      toast.success("Voice command captured!");
    }, 2000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 flex flex-col">
      <Header title="AI Assistant" />
      
      <div className="flex-1 max-w-md mx-auto w-full px-4 py-6 overflow-y-auto">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`mb-4 flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[85%] ${message.type === "user" ? "order-2" : "order-1"}`}>
                {message.type === "bot" && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-xs font-medium text-gray-600">NanoBot</span>
                  </div>
                )}
                
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.type === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-white border border-gray-200 text-gray-900"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {/* Render results based on data type */}
                {message.data && message.data.type === 'jobs' && (
                  <div className="mt-3 space-y-3">
                    {message.data.items.slice(0, 3).map((job: any) => (
                      <div key={job.id} className="bg-white rounded-xl p-3 border border-gray-200">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm text-gray-900">{job.title}</h4>
                            <p className="text-xs text-gray-600">{job.company}</p>
                          </div>
                          <Badge variant="secondary" className="text-xs">{job.matchScore}%</Badge>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                          <Briefcase className="w-3 h-3" />
                          {job.type} • {job.location}
                        </div>
                        <button
                          onClick={() => toast.success(`Viewing ${job.title}...`)}
                          className="text-xs text-indigo-600 font-medium hover:text-indigo-700"
                        >
                          View Details →
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {message.data && message.data.type === 'leads' && (
                  <div className="mt-3 space-y-3">
                    {message.data.items.map((lead: any) => (
                      <div key={lead.id} className="bg-white rounded-xl p-3 border border-gray-200">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm text-gray-900">{lead.companyName}</h4>
                            <p className="text-xs text-gray-600">{lead.industry}</p>
                          </div>
                          <Badge variant="secondary" className="text-xs">Score: {lead.score}</Badge>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                          <Users className="w-3 h-3" />
                          {lead.location}
                        </div>
                        <button
                          onClick={() => toast.success(`Opening ${lead.companyName}...`)}
                          className="text-xs text-blue-600 font-medium hover:text-blue-700"
                        >
                          View Lead →
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {message.data && (message.data.type === 'marketing' || message.data.type === 'research') && (
                  <div className="mt-3">
                    <button
                      onClick={() => toast.success('Starting automation...')}
                      className="w-full px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors"
                    >
                      Start Automation
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0 }}
                  className="w-2 h-2 bg-gray-400 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}
                  className="w-2 h-2 bg-gray-400 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
                  className="w-2 h-2 bg-gray-400 rounded-full"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Suggestions */}
        {messages.length === 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4"
          >
            <p className="text-xs text-gray-500 mb-3">Quick suggestions:</p>
            <div className="grid grid-cols-2 gap-2">
              {chatSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(suggestion)}
                  className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs text-left text-gray-700 hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="sticky bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-md mx-auto flex items-center gap-2">
          <button
            onClick={handleVoiceSearch}
            className={`p-3 rounded-xl transition-all ${
              isListening
                ? "bg-red-500 text-white scale-110"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Mic className="w-5 h-5" />
          </button>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me anything..."
              className="w-full px-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          
          <button
            onClick={() => handleSend()}
            disabled={!inputValue.trim()}
            className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}