import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { JobCard } from "../components/JobCard";
import { mockJobs } from "../data/mockJobs";
import { motion } from "motion/react";
import { Bookmark, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState(mockJobs.slice(0, 3));

  const handleRemove = (jobId: string, jobTitle: string) => {
    setSavedJobs(savedJobs.filter(job => job.id !== jobId));
    toast.success(`${jobTitle} removed from saved jobs`);
  };

  const handleShare = (jobTitle: string) => {
    toast.success(`Share link copied for ${jobTitle}!`);
  };

  const handleApply = (jobTitle: string) => {
    toast.success(`Application submitted for ${jobTitle}!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Saved Jobs" showNotifications />
      
      <div className="max-w-md mx-auto px-4 py-6">
        {savedJobs.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Saved Jobs</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {savedJobs.length} {savedJobs.length === 1 ? 'job' : 'jobs'} saved for later
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
                <Bookmark className="w-6 h-6 text-indigo-600" />
              </div>
            </div>

            <div className="space-y-3">
              {savedJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <button
                    onClick={() => handleRemove(job.id, job.title)}
                    className="absolute top-4 right-4 z-10 w-8 h-8 bg-red-50 rounded-full flex items-center justify-center hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                  <JobCard
                    job={job}
                    expandable
                    showMatchDetails
                    onShare={() => handleShare(job.title)}
                    onApply={() => handleApply(job.title)}
                  />
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bookmark className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No saved jobs yet</h3>
            <p className="text-gray-600 mb-6">
              Save jobs you're interested in to review them later
            </p>
          </motion.div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
