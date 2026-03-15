// Mock job data for the NanoJob Bot application
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  matchScore: number;
  logo: string;
  description: string;
  requirements: string[];
  matchedSkills: string[];
  missingSkills: string[];
  recommendedSkills: string[];
  deadline: string;
  postedDate: string;
  latitude?: number;
  longitude?: number;
  featured?: boolean;
  trending?: boolean;
}

export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Senior UI/UX Designer",
    company: "TechFlow Studios",
    location: "Nairobi, Kenya",
    salary: "KES 180,000 - 250,000",
    type: "Full-time",
    matchScore: 92,
    logo: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=200&h=200&fit=crop",
    description: "Join our creative team to design innovative digital experiences for global clients.",
    requirements: ["Figma", "User Research", "Prototyping", "Design Systems"],
    matchedSkills: ["Figma", "User Research", "Prototyping"],
    missingSkills: ["Design Systems"],
    recommendedSkills: ["Accessibility Design", "Motion Design"],
    deadline: "2026-04-15",
    postedDate: "2026-03-10",
    latitude: -1.2864,
    longitude: 36.8172,
    featured: true,
    trending: true
  },
  {
    id: "2",
    title: "Remote React Developer",
    company: "CloudSync Inc",
    location: "Remote",
    salary: "KES 200,000 - 300,000",
    type: "Full-time",
    matchScore: 88,
    logo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=200&h=200&fit=crop",
    description: "Build cutting-edge web applications using React and modern JavaScript frameworks.",
    requirements: ["React", "TypeScript", "Node.js", "REST APIs"],
    matchedSkills: ["React", "TypeScript", "REST APIs"],
    missingSkills: ["Node.js"],
    recommendedSkills: ["GraphQL", "Docker"],
    deadline: "2026-04-20",
    postedDate: "2026-03-12",
    featured: true
  },
  {
    id: "3",
    title: "Marketing Intern",
    company: "GrowthHub Africa",
    location: "Nairobi, Kenya",
    salary: "KES 40,000 - 60,000",
    type: "Internship",
    matchScore: 75,
    logo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=200&fit=crop",
    description: "Learn digital marketing strategies while working with diverse African startups.",
    requirements: ["Social Media", "Content Writing", "Analytics"],
    matchedSkills: ["Social Media", "Content Writing"],
    missingSkills: ["Analytics"],
    recommendedSkills: ["SEO", "Email Marketing"],
    deadline: "2026-04-10",
    postedDate: "2026-03-14",
    latitude: -1.2921,
    longitude: 36.8219
  },
  {
    id: "4",
    title: "Data Analyst",
    company: "InsightCorp",
    location: "Nairobi, Kenya",
    salary: "KES 120,000 - 180,000",
    type: "Full-time",
    matchScore: 82,
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=200&fit=crop",
    description: "Transform data into actionable insights using advanced analytics tools.",
    requirements: ["Python", "SQL", "Data Visualization", "Statistics"],
    matchedSkills: ["Python", "SQL", "Data Visualization"],
    missingSkills: ["Statistics"],
    recommendedSkills: ["Machine Learning", "R Programming"],
    deadline: "2026-04-25",
    postedDate: "2026-03-13",
    latitude: -1.2820,
    longitude: 36.8195,
    trending: true
  },
  {
    id: "5",
    title: "Mobile App Developer",
    company: "AppVentures",
    location: "Remote",
    salary: "KES 150,000 - 220,000",
    type: "Contract",
    matchScore: 79,
    logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=200&fit=crop",
    description: "Develop cross-platform mobile applications using React Native.",
    requirements: ["React Native", "JavaScript", "Mobile UI", "APIs"],
    matchedSkills: ["React Native", "JavaScript", "APIs"],
    missingSkills: ["Mobile UI"],
    recommendedSkills: ["Flutter", "Swift"],
    deadline: "2026-04-18",
    postedDate: "2026-03-11"
  },
  {
    id: "6",
    title: "Product Manager",
    company: "InnovateLabs",
    location: "Nairobi, Kenya",
    salary: "KES 220,000 - 320,000",
    type: "Full-time",
    matchScore: 85,
    logo: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop",
    description: "Lead product strategy and development for innovative tech solutions.",
    requirements: ["Product Strategy", "Agile", "Stakeholder Management", "Analytics"],
    matchedSkills: ["Product Strategy", "Agile", "Analytics"],
    missingSkills: ["Stakeholder Management"],
    recommendedSkills: ["User Research", "Roadmapping"],
    deadline: "2026-04-30",
    postedDate: "2026-03-09",
    latitude: -1.2880,
    longitude: 36.8230,
    featured: true
  },
  {
    id: "7",
    title: "Content Writer",
    company: "MediaWorks",
    location: "Nairobi, Kenya",
    salary: "KES 60,000 - 90,000",
    type: "Part-time",
    matchScore: 71,
    logo: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=200&h=200&fit=crop",
    description: "Create engaging content for digital platforms and social media.",
    requirements: ["Content Writing", "SEO", "Social Media"],
    matchedSkills: ["Content Writing", "Social Media"],
    missingSkills: ["SEO"],
    recommendedSkills: ["Copywriting", "Email Marketing"],
    deadline: "2026-04-12",
    postedDate: "2026-03-15",
    latitude: -1.2900,
    longitude: 36.8200
  },
  {
    id: "8",
    title: "DevOps Engineer",
    company: "CloudStack Pro",
    location: "Remote",
    salary: "KES 250,000 - 350,000",
    type: "Full-time",
    matchScore: 90,
    logo: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=200&h=200&fit=crop",
    description: "Manage cloud infrastructure and CI/CD pipelines for enterprise applications.",
    requirements: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    matchedSkills: ["AWS", "Docker", "Kubernetes"],
    missingSkills: ["CI/CD"],
    recommendedSkills: ["Terraform", "Jenkins"],
    deadline: "2026-04-28",
    postedDate: "2026-03-08",
    trending: true
  }
];

export const chatSuggestions = [
  "Remote jobs",
  "Internships near me",
  "Entry-level tech roles",
  "UI/UX positions in Nairobi",
  "Data science jobs",
  "Marketing internships"
];
