import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { JobCard } from "../components/JobCard";
import { FilterSheet } from "../components/FilterSheet";
import { mockJobs } from "../data/mockJobs";
import { motion } from "motion/react";
import { Sparkles, TrendingUp, Clock, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export function Home() {
  const [showFilters, setShowFilters] = useState(false);
  const recommendedJobs = mockJobs.filter(job => job.matchScore >= 80);
  const trendingJobs = mockJobs.filter(job => job.trending);
  const recentJobs = mockJobs.slice(0, 4);

  const handleSave = (jobTitle: string) => {
    toast.success(`${jobTitle} saved for later!`);
  };

  const handleShare = (jobTitle: string) => {
    toast.success(`Share link copied for ${jobTitle}!`);
  };

  const handleApply = (jobTitle: string) => {
    toast.success(`Application submitted for ${jobTitle}!`);
  };
  
  const handleApplyFilters = (filters: any) => {
    toast.success("Filters applied!");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header showNotifications showSearch />
      
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-medium">AI-Powered Recommendations</span>
          </div>
          <h2 className="text-2xl font-bold mb-1">Jobs For You</h2>
          <p className="text-indigo-100 text-sm">
            We found {mockJobs.length} positions matching your profile
          </p>
          
          <button
            onClick={() => setShowFilters(true)}
            className="mt-4 flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl text-sm font-medium hover:bg-white/30 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filter Jobs
          </button>
        </motion.div>

        {/* Recommended Jobs */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <h3 className="font-semibold text-gray-900">Recommended for You</h3>
          </div>
          <div className="space-y-3">
            {recommendedJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <JobCard
                  job={job}
                  expandable
                  showMatchDetails
                  onSave={() => handleSave(job.title)}
                  onShare={() => handleShare(job.title)}
                  onApply={() => handleApply(job.title)}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Trending Jobs */}
        {trendingJobs.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-orange-600" />
              <h3 className="font-semibold text-gray-900">Trending Jobs</h3>
            </div>
            <div className="space-y-3">
              {trendingJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <JobCard
                    job={job}
                    expandable
                    onSave={() => handleSave(job.title)}
                    onShare={() => handleShare(job.title)}
                    onApply={() => handleApply(job.title)}
                  />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Recently Posted */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Recently Posted</h3>
          </div>
          <div className="space-y-3">
            {recentJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <JobCard
                  job={job}
                  expandable
                  onSave={() => handleSave(job.title)}
                  onShare={() => handleShare(job.title)}
                  onApply={() => handleApply(job.title)}
                />
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
      <FilterSheet 
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        onApplyFilters={handleApplyFilters}
      />
    </div>
  );
}