import { useState } from "react";
import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { mockJobs } from "../data/mockJobs";
import { motion, useMotionValue, useTransform, PanInfo } from "motion/react";
import { X, Heart, Bookmark, MapPin, DollarSign, Calendar, ChevronDown } from "lucide-react";
import { toast } from "sonner";

export function SwipeDiscovery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const currentJob = mockJobs[currentIndex];

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 100;
    
    if (Math.abs(info.offset.x) > swipeThreshold) {
      if (info.offset.x > 0) {
        // Swipe right - Interested
        toast.success(`Interested in ${currentJob.title}!`, {
          icon: "❤️"
        });
      } else {
        // Swipe left - Not interested
        toast.success("Passed", {
          icon: "👋"
        });
      }
      nextCard();
    } else if (info.offset.y < -swipeThreshold) {
      // Swipe up - Save for later
      toast.success(`${currentJob.title} saved for later!`, {
        icon: "🔖"
      });
      nextCard();
    }
  };

  const nextCard = () => {
    if (currentIndex < mockJobs.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowDetails(false);
      x.set(0);
    } else {
      toast.success("You've reviewed all jobs! Check back later for more.");
      setCurrentIndex(0);
    }
  };

  const handleAction = (action: "pass" | "interested" | "save") => {
    if (action === "pass") {
      x.set(-300);
      setTimeout(() => {
        toast.success("Passed");
        nextCard();
      }, 300);
    } else if (action === "interested") {
      x.set(300);
      setTimeout(() => {
        toast.success(`Interested in ${currentJob.title}!`);
        nextCard();
      }, 300);
    } else if (action === "save") {
      toast.success(`${currentJob.title} saved for later!`);
      nextCard();
    }
  };

  if (!currentJob) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pb-20">
      <Header title="Discover Jobs" />
      
      <div className="max-w-md mx-auto px-4 py-6">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">
              {currentIndex + 1} of {mockJobs.length}
            </span>
            <span className="text-xs text-gray-500">Swipe to explore</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / mockJobs.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Swipe Cards Stack */}
        <div className="relative h-[580px] mb-6">
          {/* Next card preview */}
          {currentIndex < mockJobs.length - 1 && (
            <div className="absolute inset-0 bg-white rounded-3xl shadow-lg scale-95 opacity-50" />
          )}

          {/* Current card */}
          <motion.div
            className="absolute inset-0 bg-white rounded-3xl shadow-xl overflow-hidden cursor-grab active:cursor-grabbing"
            style={{ x, rotate, opacity }}
            drag="x"
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            onDragEnd={handleDragEnd}
          >
            {/* Job Image/Header */}
            <div className="relative h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <img
                src={currentJob.logo}
                alt={currentJob.company}
                className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-lg"
              />
              
              {/* Match Score Badge */}
              <div className="absolute top-4 right-4 px-3 py-1.5 bg-white rounded-full shadow-lg">
                <span className="text-sm font-bold text-indigo-600">{currentJob.matchScore}% Match</span>
              </div>
            </div>

            {/* Job Details */}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{currentJob.title}</h2>
              <p className="text-lg text-gray-600 mb-4">{currentJob.company}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-5 h-5 text-indigo-500" />
                  <span className="text-sm">{currentJob.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <DollarSign className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium">{currentJob.salary}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-5 h-5 text-orange-500" />
                  <span className="text-sm">Apply by {new Date(currentJob.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>

              <div className="flex gap-2 mb-6">
                <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium">
                  {currentJob.type}
                </span>
                {currentJob.featured && (
                  <span className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium">
                    Featured
                  </span>
                )}
                {currentJob.trending && (
                  <span className="px-3 py-1.5 bg-orange-50 text-orange-700 rounded-lg text-sm font-medium">
                    Trending
                  </span>
                )}
              </div>

              {/* Expandable Details */}
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <span className="text-sm font-medium text-gray-700">
                  {showDetails ? "Hide Details" : "View Full Details"}
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${showDetails ? 'rotate-180' : ''}`} />
              </button>

              {showDetails && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="mt-4 p-4 bg-gray-50 rounded-xl"
                >
                  <p className="text-sm text-gray-700 mb-4">{currentJob.description}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-600 mb-2">Required Skills</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {currentJob.requirements.map((req, idx) => (
                          <span key={idx} className="px-2 py-1 bg-white border border-gray-200 rounded-md text-xs">
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Swipe Indicators */}
          <motion.div
            className="absolute top-12 left-8 bg-red-500 text-white px-6 py-3 rounded-2xl font-bold text-xl rotate-[-20deg] pointer-events-none"
            style={{ opacity: useTransform(x, [-100, 0], [1, 0]) }}
          >
            PASS
          </motion.div>
          <motion.div
            className="absolute top-12 right-8 bg-green-500 text-white px-6 py-3 rounded-2xl font-bold text-xl rotate-[20deg] pointer-events-none"
            style={{ opacity: useTransform(x, [0, 100], [0, 1]) }}
          >
            INTERESTED
          </motion.div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => handleAction("pass")}
            className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center border-2 border-red-100 hover:border-red-300 hover:bg-red-50 transition-all active:scale-95"
          >
            <X className="w-8 h-8 text-red-500" />
          </button>

          <button
            onClick={() => handleAction("save")}
            className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center border-2 border-blue-100 hover:border-blue-300 hover:bg-blue-50 transition-all active:scale-95"
          >
            <Bookmark className="w-6 h-6 text-blue-500" />
          </button>

          <button
            onClick={() => handleAction("interested")}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-lg flex items-center justify-center hover:shadow-xl transition-all active:scale-95"
          >
            <Heart className="w-8 h-8 text-white fill-white" />
          </button>
        </div>

        {/* Instructions */}
        <div className="mt-6 p-4 bg-white rounded-2xl border border-gray-100">
          <p className="text-xs text-center text-gray-500">
            Swipe <span className="font-semibold text-green-600">right</span> for interested • 
            Swipe <span className="font-semibold text-red-600"> left</span> to pass • 
            Swipe <span className="font-semibold text-blue-600"> up</span> to save
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
