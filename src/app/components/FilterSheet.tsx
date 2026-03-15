import { motion, AnimatePresence } from "motion/react";
import { X, MapPin, DollarSign, Briefcase, Clock } from "lucide-react";

interface FilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: any) => void;
}

export function FilterSheet({ isOpen, onClose, onApplyFilters }: FilterSheetProps) {
  const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];
  const locations = ["Remote", "Nairobi", "Mombasa", "Kisumu"];
  const salaryRanges = [
    "Any",
    "0 - 50,000 KES",
    "50,000 - 100,000 KES",
    "100,000 - 200,000 KES",
    "200,000+ KES"
  ];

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
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-white rounded-t-3xl z-50 overflow-hidden"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Filters</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[calc(85vh-140px)] px-6 py-6 space-y-6">
              {/* Job Type */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold text-gray-900">Job Type</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold text-gray-900">Location</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {locations.map((location) => (
                    <button
                      key={location}
                      className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              {/* Salary Range */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <DollarSign className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold text-gray-900">Salary Range</h3>
                </div>
                <div className="space-y-2">
                  {salaryRanges.map((range) => (
                    <button
                      key={range}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 text-left hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold text-gray-900">Experience Level</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Entry Level", "Mid Level", "Senior Level", "Executive"].map((level) => (
                    <button
                      key={level}
                      className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 p-6 bg-gray-50 flex gap-3">
              <button
                onClick={() => {
                  onApplyFilters({});
                  onClose();
                }}
                className="flex-1 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
              >
                Clear All
              </button>
              <button
                onClick={() => {
                  onApplyFilters({});
                  onClose();
                }}
                className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
