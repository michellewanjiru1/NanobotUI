import { useState } from "react";
import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { mockJobs, mockLeads } from "../data/mockData";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Navigation, Sliders, Briefcase, Users, Building2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "../components/ui/badge";

type OpportunityType = 'jobs' | 'leads' | 'all';

export function MapView() {
  const [radius, setRadius] = useState(10);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [opportunityType, setOpportunityType] = useState<OpportunityType>('all');

  // Add mock coordinates to opportunities
  const jobsWithLocation = mockJobs.map((job, idx) => ({
    ...job,
    type: 'job' as const,
    latitude: -1.2921 + (Math.random() - 0.5) * 0.1,
    longitude: 36.8219 + (Math.random() - 0.5) * 0.1
  }));

  const leadsWithLocation = mockLeads.map((lead, idx) => ({
    ...lead,
    type: 'lead' as const,
    latitude: -1.2921 + (Math.random() - 0.5) * 0.1,
    longitude: 36.8219 + (Math.random() - 0.5) * 0.1
  }));

  // Combine and filter opportunities
  const allOpportunities = [
    ...(opportunityType === 'all' || opportunityType === 'jobs' ? jobsWithLocation : []),
    ...(opportunityType === 'all' || opportunityType === 'leads' ? leadsWithLocation : [])
  ];

  // Simulated map center (Nairobi)
  const mapCenter = { lat: -1.2921, lng: 36.8219 };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Map Discovery" showBack />
      
      <div className="max-w-md mx-auto">
        {/* Map Container */}
        <div className="relative h-96 bg-gradient-to-br from-blue-100 to-indigo-100 overflow-hidden">
          {/* Simulated Map */}
          <div className="absolute inset-0 bg-gray-200" />
          
          {/* Center marker */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg"
            />
            <div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 rounded-full opacity-20"
              style={{ width: `${radius * 20}px`, height: `${radius * 20}px` }}
            />
          </div>

          {/* Opportunity Pins */}
          {allOpportunities.map((item, index) => {
            const offsetX = (item.longitude - mapCenter.lng) * 800;
            const offsetY = (item.latitude - mapCenter.lat) * -800;
            
            return (
              <motion.button
                key={`${item.type}-${item.id}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedItem(item)}
                className="absolute"
                style={{
                  left: `calc(50% + ${offsetX}px)`,
                  top: `calc(50% + ${offsetY}px)`,
                  transform: 'translate(-50%, -100%)'
                }}
              >
                <div className={`relative ${selectedItem?.id === item.id ? 'z-10' : ''}`}>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full shadow-lg cursor-pointer transition-all ${
                      selectedItem?.id === item.id
                        ? item.type === 'job' ? 'bg-indigo-600 text-white' : 'bg-blue-600 text-white'
                        : 'bg-white text-gray-900 hover:bg-indigo-50'
                    }`}
                  >
                    {item.type === 'job' ? (
                      <Briefcase className="w-3 h-3" />
                    ) : (
                      <Building2 className="w-3 h-3" />
                    )}
                    <span className="text-xs font-medium whitespace-nowrap">
                      {item.type === 'job' ? item.company : item.companyName}
                    </span>
                  </motion.div>
                  <div className={`w-3 h-3 ${
                    selectedItem?.id === item.id 
                      ? item.type === 'job' ? 'bg-indigo-600' : 'bg-blue-600'
                      : 'bg-white'
                  } absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 rotate-45`} />
                </div>
              </motion.button>
            );
          })}

          {/* Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button
              onClick={() => toast.success("Centering on your location...")}
              className="p-3 bg-white rounded-xl shadow-lg hover:bg-gray-50 transition-colors"
            >
              <Navigation className="w-5 h-5 text-indigo-600" />
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-3 bg-white rounded-xl shadow-lg hover:bg-gray-50 transition-colors"
            >
              <Sliders className="w-5 h-5 text-indigo-600" />
            </button>
          </div>

          {/* Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-4 left-4 bg-white rounded-2xl shadow-xl p-4 w-64"
              >
                <h3 className="font-semibold text-gray-900 mb-3">Filters</h3>
                
                {/* Opportunity Type */}
                <div className="mb-4">
                  <label className="text-xs text-gray-600 mb-2 block">Show</label>
                  <div className="flex gap-2">
                    {(['all', 'jobs', 'leads'] as OpportunityType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => setOpportunityType(type)}
                        className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          opportunityType === type
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Radius */}
                <div>
                  <label className="text-xs text-gray-600 mb-2 block">Search Radius</label>
                  <input
                    type="range"
                    min="5"
                    max="20"
                    step="5"
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600">5 km</span>
                    <span className="font-semibold text-indigo-600">{radius} km</span>
                    <span className="text-gray-600">20 km</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Opportunities List */}
        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">
              {allOpportunities.length} opportunities within {radius} km
            </h3>
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>Nairobi</span>
            </div>
          </div>

          <div className="space-y-3">
            <AnimatePresence>
              {selectedItem && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4"
                >
                  <div className="relative bg-white rounded-2xl p-4 border-2 border-indigo-500 shadow-lg">
                    <button
                      onClick={() => setSelectedItem(null)}
                      className="absolute top-2 right-2 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      ×
                    </button>
                    
                    {selectedItem.type === 'job' ? (
                      <>
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                            <Briefcase className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{selectedItem.title}</h4>
                            <p className="text-sm text-gray-600">{selectedItem.company}</p>
                          </div>
                          <Badge variant="secondary">{selectedItem.matchScore}%</Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {selectedItem.location}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {selectedItem.skills.slice(0, 3).map((skill: string) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <button
                          onClick={() => toast.success('Applying...')}
                          className="w-full mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors"
                        >
                          Apply Now
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white">
                            <Building2 className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{selectedItem.companyName}</h4>
                            <p className="text-sm text-gray-600">{selectedItem.industry}</p>
                          </div>
                          <Badge variant="secondary">Score: {selectedItem.score}</Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {selectedItem.location}
                          </div>
                          {selectedItem.contactPerson && (
                            <div className="text-sm">
                              <span className="font-medium">Contact:</span> {selectedItem.contactPerson}
                            </div>
                          )}
                          <div className="flex flex-wrap gap-1 mt-2">
                            {selectedItem.tags.slice(0, 3).map((tag: string) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <button
                          onClick={() => toast.success('Opening contact...')}
                          className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
                        >
                          Contact Lead
                        </button>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {allOpportunities.map((item, index) => (
              <motion.button
                key={`${item.type}-${item.id}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedItem(item)}
                className="w-full text-left"
              >
                <div className={`p-4 bg-white rounded-xl border-2 transition-all ${
                  selectedItem?.id === item.id
                    ? 'border-indigo-500 shadow-lg'
                    : 'border-gray-100 hover:border-indigo-200'
                }`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${
                      item.type === 'job' 
                        ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
                        : 'bg-gradient-to-br from-blue-500 to-cyan-600'
                    }`}>
                      {item.type === 'job' ? (
                        <Briefcase className="w-5 h-5" />
                      ) : (
                        <Building2 className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm">
                        {item.type === 'job' ? item.title : item.companyName}
                      </h4>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {item.type === 'job' ? item.company : item.industry}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">
                          {(Math.random() * 5 + 1).toFixed(1)} km away
                        </span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {item.type === 'job' 
                        ? `${(item as any).matchScore}%`
                        : `${(item as any).score}`
                      }
                    </Badge>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}