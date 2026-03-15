import { motion } from "motion/react";
import { MapPin, DollarSign, Calendar, Bookmark, Share2, ExternalLink, CheckCircle2, AlertCircle, Lightbulb } from "lucide-react";
import { Job } from "../data/mockJobs";
import { useState } from "react";
import { QuickApplyModal } from "./QuickApplyModal";

interface JobCardProps {
  job: Job;
  onSave?: () => void;
  onShare?: () => void;
  onApply?: () => void;
  expandable?: boolean;
  showMatchDetails?: boolean;
}

export function JobCard({ job, onSave, onShare, onApply, expandable = false, showMatchDetails = false }: JobCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showQuickApply, setShowQuickApply] = useState(false);
  
  const handleApplyClick = () => {
    setShowQuickApply(true);
  };
  
  const handleApplySubmit = () => {
    if (onApply) {
      onApply();
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
      >
        {/* Header */}
        <div
          className={`p-4 ${expandable ? 'cursor-pointer' : ''}`}
          onClick={() => expandable && setIsExpanded(!isExpanded)}
        >
          <div className="flex items-start gap-3">
            <img
              src={job.logo}
              alt={job.company}
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 text-base">{job.title}</h3>
              <p className="text-sm text-gray-600">{job.company}</p>
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-xs text-gray-500">{job.location}</span>
              </div>
            </div>
            
            {/* Match Score */}
            <div className="flex-shrink-0">
              <div className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                job.matchScore >= 85 ? 'bg-green-100 text-green-700' :
                job.matchScore >= 70 ? 'bg-blue-100 text-blue-700' :
                'bg-yellow-100 text-yellow-700'
              }`}>
                {job.matchScore}% Match
              </div>
            </div>
          </div>

          {/* Job Details */}
          <div className="mt-3 flex flex-wrap gap-2">
            <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2.5 py-1 rounded-lg">
              <DollarSign className="w-3.5 h-3.5" />
              <span>{job.salary}</span>
            </div>
            <div className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 text-purple-700">
              {job.type}
            </div>
            {job.deadline && (
              <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2.5 py-1 rounded-lg">
                <Calendar className="w-3.5 h-3.5" />
                <span>Apply by {new Date(job.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            )}
          </div>

          {/* Badges */}
          {(job.featured || job.trending) && (
            <div className="flex gap-2 mt-2">
              {job.featured && (
                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                  Featured
                </span>
              )}
              {job.trending && (
                <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                  Trending
                </span>
              )}
            </div>
          )}
        </div>

        {/* Expanded Content */}
        {expandable && isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100"
          >
            <div className="p-4 space-y-4">
              <div>
                <h4 className="font-semibold text-sm text-gray-900 mb-2">About the role</h4>
                <p className="text-sm text-gray-600">{job.description}</p>
              </div>

              {showMatchDetails && (
                <div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-3">Skill Match Analysis</h4>
                  
                  {/* Matched Skills */}
                  <div className="mb-3">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span className="text-xs font-medium text-gray-700">Matched Skills</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {job.matchedSkills.map((skill, idx) => (
                        <span key={idx} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Missing Skills */}
                  {job.missingSkills.length > 0 && (
                    <div className="mb-3">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <AlertCircle className="w-4 h-4 text-orange-600" />
                        <span className="text-xs font-medium text-gray-700">Missing Skills</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {job.missingSkills.map((skill, idx) => (
                          <span key={idx} className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-md">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recommended Skills */}
                  {job.recommendedSkills.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Lightbulb className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-medium text-gray-700">Recommended to Learn</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {job.recommendedSkills.map((skill, idx) => (
                          <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-md">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-2">
          {onSave && (
            <button
              onClick={onSave}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Bookmark className="w-4 h-4" />
              Save
            </button>
          )}
          {onShare && (
            <button
              onClick={onShare}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
          )}
          {onApply && (
            <button
              onClick={handleApplyClick}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Apply Now
            </button>
          )}
        </div>
      </motion.div>
      
      <QuickApplyModal
        isOpen={showQuickApply}
        onClose={() => setShowQuickApply(false)}
        job={job}
        onSubmit={handleApplySubmit}
      />
    </>
  );
}