import { useState } from "react";
import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { motion } from "motion/react";
import {
  Briefcase,
  Users,
  Mail,
  TrendingUp,
  ExternalLink,
  Download,
  Filter,
  Search,
  MapPin,
  Phone,
  Globe,
  Star
} from "lucide-react";
import { toast } from "sonner";
import { mockLeads, mockJobs, mockCampaigns } from "../data/mockData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";

export function Results() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState("jobs");

  const handleExport = (type: string) => {
    toast.success(`Exporting ${type} data...`);
  };

  const handleContact = (name: string) => {
    toast.success(`Opening contact for ${name}...`);
  };

  const formatSalary = (salary?: string) => {
    if (!salary) return 'Not specified';
    return salary;
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = Math.abs(now.getTime() - date.getTime());
    const days = Math.floor(diff / 86400000);
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    return `${Math.floor(days / 7)}w ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Results Workspace" showBack />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header Stats */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white"
        >
          <h2 className="text-2xl font-bold mb-4">Your Results</h2>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <Briefcase className="w-5 h-5 mb-2" />
              <div className="text-2xl font-bold">{mockJobs.length}</div>
              <div className="text-xs text-indigo-100">Jobs</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <Users className="w-5 h-5 mb-2" />
              <div className="text-2xl font-bold">{mockLeads.length}</div>
              <div className="text-xs text-indigo-100">Leads</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <Mail className="w-5 h-5 mb-2" />
              <div className="text-2xl font-bold">{mockCampaigns.length}</div>
              <div className="text-xs text-indigo-100">Campaigns</div>
            </div>
          </div>
        </motion.div>

        {/* Search & Filter */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search results..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            onClick={() => toast.success('Opening filters...')}
            className="p-3 bg-white border border-gray-200 rounded-xl hover:border-indigo-300 transition-colors"
          >
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="jobs">
              <Briefcase className="w-4 h-4 mr-1" />
              Jobs
            </TabsTrigger>
            <TabsTrigger value="leads">
              <Users className="w-4 h-4 mr-1" />
              Leads
            </TabsTrigger>
            <TabsTrigger value="campaigns">
              <Mail className="w-4 h-4 mr-1" />
              Campaigns
            </TabsTrigger>
          </TabsList>

          {/* Jobs Tab */}
          <TabsContent value="jobs" className="space-y-3 mt-0">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">
                {mockJobs.length} opportunities found
              </span>
              <button
                onClick={() => handleExport('jobs')}
                className="flex items-center gap-1 text-xs text-indigo-600 font-medium"
              >
                <Download className="w-3 h-3" />
                Export
              </button>
            </div>

            {mockJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-4 border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{job.title}</h3>
                    <p className="text-sm text-gray-600">{job.company}</p>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 bg-indigo-100 rounded-lg">
                    <Star className="w-3 h-3 text-indigo-600 fill-indigo-600" />
                    <span className="text-xs font-bold text-indigo-600">{job.matchScore}%</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-3 h-3" />
                    {job.type}
                  </div>
                </div>

                <div className="text-sm font-semibold text-gray-900 mb-2">
                  {formatSalary(job.salary)}
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {job.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {job.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{job.skills.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500">Posted {formatDate(job.postedAt)}</span>
                  <button
                    onClick={() => toast.success(`Applying to ${job.title}...`)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-medium hover:bg-indigo-700 transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Apply
                  </button>
                </div>
              </motion.div>
            ))}
          </TabsContent>

          {/* Leads Tab */}
          <TabsContent value="leads" className="space-y-3 mt-0">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">
                {mockLeads.length} leads found
              </span>
              <button
                onClick={() => handleExport('leads')}
                className="flex items-center gap-1 text-xs text-indigo-600 font-medium"
              >
                <Download className="w-3 h-3" />
                Export
              </button>
            </div>

            {mockLeads.map((lead, index) => (
              <motion.div
                key={lead.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-4 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{lead.companyName}</h3>
                    <p className="text-sm text-gray-600">{lead.industry}</p>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 bg-blue-100 rounded-lg">
                    <TrendingUp className="w-3 h-3 text-blue-600" />
                    <span className="text-xs font-bold text-blue-600">{lead.score}</span>
                  </div>
                </div>

                {lead.contactPerson && (
                  <div className="text-sm text-gray-700 mb-2">
                    <span className="font-medium">Contact:</span> {lead.contactPerson}
                  </div>
                )}

                <div className="space-y-1 mb-3">
                  {lead.email && (
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Mail className="w-3 h-3" />
                      {lead.email}
                    </div>
                  )}
                  {lead.phone && (
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Phone className="w-3 h-3" />
                      {lead.phone}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <MapPin className="w-3 h-3" />
                    {lead.location}
                  </div>
                  {lead.website && (
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Globe className="w-3 h-3" />
                      {lead.website}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {lead.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500">Added {formatDate(lead.addedAt)}</span>
                  <button
                    onClick={() => handleContact(lead.companyName)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Mail className="w-3 h-3" />
                    Contact
                  </button>
                </div>
              </motion.div>
            ))}
          </TabsContent>

          {/* Campaigns Tab */}
          <TabsContent value="campaigns" className="space-y-3 mt-0">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">
                {mockCampaigns.length} campaigns
              </span>
              <button
                onClick={() => handleExport('campaigns')}
                className="flex items-center gap-1 text-xs text-indigo-600 font-medium"
              >
                <Download className="w-3 h-3" />
                Export
              </button>
            </div>

            {mockCampaigns.map((campaign, index) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-4 border border-gray-200 hover:border-green-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{campaign.name}</h3>
                    <p className="text-sm text-gray-600 capitalize">{campaign.type} campaign</p>
                  </div>
                  <Badge
                    variant={campaign.status === 'completed' ? 'default' : 'secondary'}
                    className="capitalize"
                  >
                    {campaign.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="text-xs text-gray-600 mb-1">Sent</div>
                    <div className="text-lg font-bold text-gray-900">{campaign.sentCount}</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-2">
                    <div className="text-xs text-gray-600 mb-1">Open Rate</div>
                    <div className="text-lg font-bold text-green-600">{campaign.openRate}%</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-2">
                    <div className="text-xs text-gray-600 mb-1">Response</div>
                    <div className="text-lg font-bold text-blue-600">{campaign.responseRate}%</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500">Created {formatDate(campaign.createdAt)}</span>
                  <button
                    onClick={() => toast.success(`Opening ${campaign.name} details...`)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition-colors"
                  >
                    View Details
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
}
