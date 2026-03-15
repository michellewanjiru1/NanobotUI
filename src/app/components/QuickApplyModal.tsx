import { motion, AnimatePresence } from "motion/react";
import { X, FileText, User, Mail, Phone, CheckCircle } from "lucide-react";
import { useState } from "react";
import { Job } from "../data/mockJobs";

interface QuickApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job;
  onSubmit: () => void;
}

export function QuickApplyModal({ isOpen, onClose, job, onSubmit }: QuickApplyModalProps) {
  const [step, setStep] = useState(1);

  const handleApply = () => {
    setStep(2);
    setTimeout(() => {
      onSubmit();
      setTimeout(() => {
        setStep(1);
        onClose();
      }, 1500);
    }, 1000);
  };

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

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
          >
            {step === 1 ? (
              <>
                {/* Header */}
                <div className="relative bg-gradient-to-br from-indigo-500 to-purple-600 p-6 text-white">
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  
                  <h2 className="text-xl font-bold mb-1">Quick Apply</h2>
                  <p className="text-indigo-100 text-sm">{job.title} at {job.company}</p>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-green-900 text-sm mb-1">
                          Your profile is ready!
                        </h3>
                        <p className="text-xs text-green-700">
                          We'll automatically attach your resume and profile information.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900 text-sm">Application includes:</h4>
                    
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <FileText className="w-5 h-5 text-indigo-600" />
                      <div className="flex-1">
                        <div className="font-medium text-sm text-gray-900">Resume</div>
                        <div className="text-xs text-gray-500">Updated March 2026</div>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <User className="w-5 h-5 text-indigo-600" />
                      <div className="flex-1">
                        <div className="font-medium text-sm text-gray-900">Profile</div>
                        <div className="text-xs text-gray-500">75% complete</div>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <Mail className="w-5 h-5 text-indigo-600" />
                      <div className="flex-1">
                        <div className="font-medium text-sm text-gray-900">Contact Info</div>
                        <div className="text-xs text-gray-500">jane.doe@email.com</div>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                  </div>

                  <div className="pt-4 space-y-2">
                    <button
                      onClick={handleApply}
                      className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
                    >
                      Submit Application
                    </button>
                    <button
                      onClick={onClose}
                      className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
                <p className="text-gray-600 text-sm">
                  We'll notify you when the employer reviews your application.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
