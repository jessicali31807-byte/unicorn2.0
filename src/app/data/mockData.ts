export type Role = "student" | "professor" | "alumni";
export type EventType = "hackathon" | "networking" | "seminar" | "workshop" | "career_fair" | "talk" | "competition";
export type FilterCategory = "professors" | "tas" | "alumni" | "research" | "academic_events" | "competitions" | "talks" | "networking_events" | "industry_seminars" | "clubs";

export interface ResearchLink {
  title: string;
  url: string;
  journal?: string;
  year: number;
}

export interface OfficeHour {
  day: string;
  startTime: string;
  endTime: string;
  location: string;
  type: "office_hours" | "by_appointment" | "virtual";
}

export interface Opportunity {
  id: string;
  title: string;
  type: "internship" | "mentorship" | "research" | "job" | "project";
  description: string;
  deadline?: string;
  applicationLink?: string;
}

export interface WorkExperience {
  company: string;
  position: string;
  startYear: number;
  endYear?: number;
  description: string;
}

export interface Club {
  id: string;
  name: string;
  description: string;
  leaders: string[];
  instagram?: string;
  applicationLink?: string;
  applicationDeadline?: string;
  tags: string[];
  image: string;
}

export interface Student {
  id: string;
  role: "student";
  name: string;
  avatar: string;
  gradYear: number;
  program: string;
  department: string;
  university: string;
  bio: string;
  tags: string[];
  classCodes: string[];
  experience: string[];
  eventsAttended: string[];
  clubsMemberships: string[];
  isMentor: boolean;
  mentorAvailability?: OfficeHour[];
  email: string;
}

export interface Professor {
  id: string;
  role: "professor";
  name: string;
  avatar: string;
  title: string;
  department: string;
  university: string;
  bio: string;
  tags: string[];
  researchTopics: string[];
  researchLinks: ResearchLink[];
  officeHours: OfficeHour[];
  publications: number;
  email: string;
  website?: string;
  hIndex: number;
  matchScore?: number;
  lookingForResearchers: boolean;
  researchApplicationLink?: string;
  isTA: boolean;
  taCourses?: string[];
}

export interface Alumni {
  id: string;
  role: "alumni";
  name: string;
  avatar: string;
  graduationYear: number;
  degree: string;
  company: string;
  jobTitle: string;
  department: string;
  university: string;
  bio: string;
  tags: string[];
  opportunities: Opportunity[];
  mentoringAreas: string[];
  officeHours: OfficeHour[];
  linkedin?: string;
  matchScore?: number;
  pastWorkExperience: WorkExperience[];
  available1on1: boolean;
}

export interface AcademicEvent {
  id: string;
  title: string;
  type: EventType;
  date: string;
  time: string;
  endTime: string;
  location: string;
  isVirtual: boolean;
  description: string;
  tags: string[];
  image: string;
  organizer: string;
  spotsTotal: number;
  spotsRemaining: number;
  registrationDeadline: string;
  matchScore?: number;
}

export interface MeetingRequest {
  id: string;
  profileId: string;
  profileName: string;
  profileAvatar: string;
  date: string;
  time: string;
  duration: number;
  type: "one_on_one" | "office_hours";
  message: string;
  status: "pending" | "confirmed" | "declined" | "cancelled";
  location: string;
  bookedAt?: string;
  cancellable: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Notification {
  id: string;
  type: "event_added" | "meeting_confirmed" | "meeting_cancelled" | "message";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionable: boolean;
  action?: {
    type: "remove_event" | "view_message" | "view_meeting";
    targetId: string;
  };
}

export const ALL_KEYWORDS = [
  "Machine Learning", "Deep Learning", "Natural Language Processing",
  "Computer Vision", "Robotics", "Quantum Computing",
  "Bioinformatics", "Neuroscience", "Climate Science",
  "Cybersecurity", "Blockchain", "Data Science",
  "Software Engineering", "Web Development", "Mobile Dev",
  "UX/UI Design", "Product Management", "Entrepreneurship",
  "Fintech", "Healthcare Tech", "Social Impact",
  "Physics", "Chemistry", "Biology",
  "Mathematics", "Statistics", "Economics",
  "Psychology", "Philosophy", "Ethics in AI",
  "Sustainability", "Energy Systems", "Space Tech",
];

export const professors: Professor[] = [
  {
    id: "prof-1",
    role: "professor",
    name: "Dr. James Chen",
    avatar: "https://images.unsplash.com/photo-1687438894129-bcf072c1113c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    title: "Associate Professor",
    department: "Computer Science",
    university: "University of Toronto",
    bio: "I lead the Intelligent Systems Lab at UofT, where we push the boundaries of AI and machine learning. My work focuses on making AI interpretable, fair, and deployable in high-stakes environments.",
    tags: ["Machine Learning", "Deep Learning", "Ethics in AI", "Computer Vision", "Robotics"],
    researchTopics: [
      "Interpretable Machine Learning",
      "Fairness in AI Systems",
      "Multi-modal Learning",
      "Autonomous Robotics"
    ],
    researchLinks: [
      { title: "Towards Fair and Interpretable ML Systems", url: "#", journal: "NeurIPS 2024", year: 2024 },
      { title: "Multi-Modal Reasoning in LLMs", url: "#", journal: "ICML 2023", year: 2023 },
      { title: "Robust Vision Transformers for Edge Devices", url: "#", journal: "CVPR 2023", year: 2023 },
    ],
    officeHours: [
      { day: "Monday", startTime: "14:00", endTime: "16:00", location: "BA2165", type: "office_hours" },
      { day: "Wednesday", startTime: "10:00", endTime: "11:30", location: "Zoom", type: "virtual" },
      { day: "Friday", startTime: "13:00", endTime: "14:00", location: "BA2165", type: "by_appointment" },
    ],
    publications: 87,
    email: "j.chen@utoronto.ca",
    website: "https://jchen.utoronto.ca",
    hIndex: 32,
    matchScore: 94,
    lookingForResearchers: true,
    researchApplicationLink: "https://research.utoronto.ca/apply",
    isTA: false,
  },
  {
    id: "prof-2",
    role: "professor",
    name: "Dr. Sarah Mitchell",
    avatar: "https://images.unsplash.com/photo-1758270704587-43339a801396?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    title: "Full Professor",
    department: "Cognitive Neuroscience",
    university: "University of Toronto",
    bio: "My research explores the intersection of AI and neuroscience — understanding how the brain processes information to build better computational models. I'm passionate about mentoring students who bridge disciplines.",
    tags: ["Neuroscience", "Deep Learning", "Bioinformatics", "Psychology", "Ethics in AI"],
    researchTopics: [
      "Neural Correlates of Decision Making",
      "Brain-Computer Interfaces",
      "Cognitive Computational Modeling",
      "AI-Assisted Neuroimaging"
    ],
    researchLinks: [
      { title: "Decoding Emotional States via fMRI-AI", url: "#", journal: "Nature Neuroscience", year: 2024 },
      { title: "Hierarchical Predictive Coding in Vision", url: "#", journal: "Neuron", year: 2023 },
    ],
    officeHours: [
      { day: "Tuesday", startTime: "15:00", endTime: "17:00", location: "MY330", type: "office_hours" },
      { day: "Thursday", startTime: "11:00", endTime: "12:00", location: "Zoom", type: "virtual" },
    ],
    publications: 124,
    email: "s.mitchell@utoronto.ca",
    website: "https://smitchell.utoronto.ca",
    hIndex: 45,
    matchScore: 87,
    lookingForResearchers: false,
    isTA: true,
    taCourses: ["CSC148", "CSC207"],
  },
  {
    id: "prof-3",
    role: "professor",
    name: "Dr. David Okoye",
    avatar: "https://images.unsplash.com/photo-1574687175332-dd01d500359e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    title: "Assistant Professor",
    department: "Earth Sciences",
    university: "University of Toronto",
    bio: "I use machine learning and satellite data to understand climate tipping points. Looking for motivated students who want to tackle one of humanity's biggest challenges with data-driven tools.",
    tags: ["Climate Science", "Machine Learning", "Data Science", "Sustainability", "Energy Systems"],
    researchTopics: [
      "Climate Tipping Point Prediction",
      "Remote Sensing with ML",
      "Carbon Cycle Modeling",
      "Ocean Heat Content Analysis"
    ],
    researchLinks: [
      { title: "ML-Driven Early Warning for Climate Tipping Points", url: "#", journal: "Science", year: 2024 },
      { title: "Satellite-Based Forest Carbon Estimation", url: "#", journal: "Nature Climate Change", year: 2023 },
    ],
    officeHours: [
      { day: "Monday", startTime: "10:00", endTime: "12:00", location: "MY420", type: "office_hours" },
      { day: "Wednesday", startTime: "14:00", endTime: "15:30", location: "Zoom", type: "virtual" },
    ],
    publications: 43,
    email: "d.okoye@utoronto.ca",
    hIndex: 18,
    matchScore: 76,
    lookingForResearchers: true,
    researchApplicationLink: "https://research.utoronto.ca/apply",
    isTA: false,
  },
  {
    id: "prof-4",
    role: "professor",
    name: "Dr. Elena Vasquez",
    avatar: "https://images.unsplash.com/photo-1758685734503-58a8accc24e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    title: "Research Professor",
    department: "Biomedical Engineering",
    university: "University of Toronto",
    bio: "I develop AI tools for early disease detection, from cancer screening to rare genetic disorders. My lab collaborates closely with clinical partners at UHN and SickKids to bring research from bench to bedside.",
    tags: ["Bioinformatics", "Healthcare Tech", "Deep Learning", "Data Science", "Biology"],
    researchTopics: [
      "Medical Image Analysis",
      "Genomic Data Mining",
      "Pathology AI Systems",
      "Clinical Decision Support"
    ],
    researchLinks: [
      { title: "Deep Learning for Early Pancreatic Cancer Detection", url: "#", journal: "NEJM AI", year: 2024 },
      { title: "Foundation Models for Pathology", url: "#", journal: "Cell", year: 2024 },
    ],
    officeHours: [
      { day: "Tuesday", startTime: "09:00", endTime: "11:00", location: "PA123-B", type: "office_hours" },
      { day: "Friday", startTime: "14:00", endTime: "15:00", location: "Zoom", type: "virtual" },
    ],
    publications: 61,
    email: "e.vasquez@utoronto.ca",
    hIndex: 27,
    matchScore: 71,
    lookingForResearchers: true,
    researchApplicationLink: "https://research.utoronto.ca/apply",
    isTA: false,
  },
];

export const alumni: Alumni[] = [
  {
    id: "alum-1",
    role: "alumni",
    name: "Maya Rodriguez",
    avatar: "https://images.unsplash.com/photo-1570629239978-ebc558da8ad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    graduationYear: 2019,
    degree: "M.S. Computer Science",
    company: "NovaMind AI",
    jobTitle: "Co-Founder & CEO",
    department: "Computer Science",
    university: "University of Toronto",
    bio: "Built NovaMind AI from a dorm-room project at UofT to a $50M Series B startup. I want to give back by mentoring students who are serious about turning their ideas into companies.",
    tags: ["Entrepreneurship", "Machine Learning", "Product Management", "Fintech", "Software Engineering"],
    opportunities: [
      {
        id: "opp-1",
        title: "Summer ML Research Intern",
        type: "internship",
        description: "Work on cutting-edge NLP models alongside our research team. Stipend $6,000/month. Apply by April 1.",
        deadline: "2026-04-01",
      },
      {
        id: "opp-2",
        title: "1:1 Startup Mentorship",
        type: "mentorship",
        description: "I offer 4 weekly 30-min sessions to students building their first startup. Focus on go-to-market, fundraising, and team building.",
      },
    ],
    mentoringAreas: ["Startup Building", "Fundraising", "Product Strategy", "ML Engineering"],
    officeHours: [
      { day: "Saturday", startTime: "10:00", endTime: "12:00", location: "Zoom", type: "virtual" },
    ],
    linkedin: "https://linkedin.com",
    matchScore: 91,
    pastWorkExperience: [
      {
        company: "NovaMind AI",
        position: "Co-Founder & CEO",
        startYear: 2019,
        endYear: 2026,
        description: "Built NovaMind AI from a UofT dorm-room project to a $50M Series B startup.",
      },
    ],
    available1on1: true,
  },
  {
    id: "alum-2",
    role: "alumni",
    name: "James Park",
    avatar: "https://images.unsplash.com/photo-1754531976838-436a70636c96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    graduationYear: 2016,
    degree: "Ph.D. Electrical & Computer Engineering",
    company: "Google DeepMind",
    jobTitle: "Senior Research Scientist",
    department: "Electrical & Computer Engineering",
    university: "University of Toronto",
    bio: "Research scientist at DeepMind working on reinforcement learning and robotics. Happy to talk about PhD life, research career paths, and what it's really like at a top AI lab.",
    tags: ["Deep Learning", "Robotics", "Machine Learning", "Software Engineering", "Ethics in AI"],
    opportunities: [
      {
        id: "opp-3",
        title: "DeepMind Research Residency (Referral)",
        type: "research",
        description: "I can refer exceptional UofT candidates for DeepMind's Research Residency program. Must have strong ML fundamentals and research experience.",
      },
    ],
    mentoringAreas: ["PhD Applications", "ML Research", "Career at Big Tech", "Paper Writing"],
    officeHours: [
      { day: "Sunday", startTime: "15:00", endTime: "16:30", location: "Zoom", type: "virtual" },
      { day: "Wednesday", startTime: "18:00", endTime: "19:00", location: "Zoom", type: "by_appointment" },
    ],
    linkedin: "https://linkedin.com",
    matchScore: 85,
    pastWorkExperience: [
      {
        company: "Google DeepMind",
        position: "Senior Research Scientist",
        startYear: 2016,
        endYear: 2026,
        description: "Research scientist at DeepMind working on reinforcement learning and robotics.",
      },
    ],
    available1on1: true,
  },
  {
    id: "alum-3",
    role: "alumni",
    name: "Dr. Priya Sharma",
    avatar: "https://images.unsplash.com/photo-1583911860071-a2638580e8f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    graduationYear: 2020,
    degree: "Ph.D. Statistical Sciences",
    company: "Bloomberg LP",
    jobTitle: "Head of Quantitative Research",
    department: "Statistical Sciences",
    university: "University of Toronto",
    bio: "I lead a team of quant researchers at Bloomberg building next-gen financial analytics. Passionate about mentoring women in STEM and guiding UofT students into quant finance and data science.",
    tags: ["Data Science", "Statistics", "Fintech", "Mathematics", "Economics"],
    opportunities: [
      {
        id: "opp-4",
        title: "Quant Research Internship — Bloomberg",
        type: "internship",
        description: "Summer internship on the QR team. Need strong stats/math background, Python skills. $8,000/month stipend.",
        deadline: "2026-03-30",
      },
      {
        id: "opp-5",
        title: "Women in Quant Finance Mentorship",
        type: "mentorship",
        description: "Monthly group sessions for women pursuing quant roles. Mix of technical prep and career navigation.",
      },
    ],
    mentoringAreas: ["Quant Finance", "PhD to Industry", "Women in STEM", "Data Science Career"],
    officeHours: [
      { day: "Thursday", startTime: "18:00", endTime: "19:30", location: "Zoom", type: "virtual" },
    ],
    linkedin: "https://linkedin.com",
    matchScore: 79,
    pastWorkExperience: [
      {
        company: "Bloomberg LP",
        position: "Head of Quantitative Research",
        startYear: 2020,
        endYear: 2026,
        description: "Leading a team of quant researchers at Bloomberg building next-gen financial analytics.",
      },
    ],
    available1on1: true,
  },
  {
    id: "alum-4",
    role: "alumni",
    name: "Marcus Williams",
    avatar: "https://images.unsplash.com/photo-1758873272222-ccd8c4296864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    graduationYear: 2021,
    degree: "B.S. Computer Science",
    company: "Stripe",
    jobTitle: "Staff Software Engineer",
    department: "Computer Science",
    university: "University of Toronto",
    bio: "Engineer at Stripe building payment infrastructure at scale. I love helping UofT students land top software engineering roles — resume reviews, mock interviews, referrals.",
    tags: ["Software Engineering", "Web Development", "Fintech", "System Design", "Entrepreneurship"],
    opportunities: [
      {
        id: "opp-6",
        title: "Stripe New Grad SWE (Referral)",
        type: "job",
        description: "Looking to refer strong UofT new grad candidates for Stripe's SWE program. Competitive TC, great team.",
      },
      {
        id: "opp-7",
        title: "Mock Technical Interviews",
        type: "mentorship",
        description: "Free mock interviews for students preparing for FAANG/top startup interviews. Leetcode + system design.",
      },
    ],
    mentoringAreas: ["Interview Prep", "Software Engineering", "Career Strategy", "Networking"],
    officeHours: [
      { day: "Saturday", startTime: "14:00", endTime: "16:00", location: "Zoom", type: "virtual" },
    ],
    linkedin: "https://linkedin.com",
    matchScore: 68,
    pastWorkExperience: [
      {
        company: "Stripe",
        position: "Staff Software Engineer",
        startYear: 2021,
        endYear: 2026,
        description: "Building payment infrastructure at scale. Previously interned at UofT's startup incubator.",
      },
    ],
    available1on1: true,
  },
];

export const events: AcademicEvent[] = [
  {
    id: "event-1",
    title: "UofT AI & Society Hackathon",
    type: "hackathon",
    date: "2026-03-28",
    time: "09:00",
    endTime: "21:00",
    location: "Myhal Centre, 55 St. George St.",
    isVirtual: false,
    description: "48-hour hackathon focused on building AI solutions for social good. Teams of 2-4. Cash prizes, mentorship from industry leaders, and fast-track interviews with top companies.",
    tags: ["Machine Learning", "Ethics in AI", "Social Impact", "Software Engineering"],
    image: "https://images.unsplash.com/photo-1520110120835-c96534a4c984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    organizer: "UofT AI Lab",
    spotsTotal: 200,
    spotsRemaining: 47,
    registrationDeadline: "2026-03-25",
    matchScore: 96,
  },
  {
    id: "event-2",
    title: "Women in Tech Leadership Summit",
    type: "networking",
    date: "2026-04-05",
    time: "10:00",
    endTime: "18:00",
    location: "BA4555",
    isVirtual: false,
    description: "Annual summit connecting women in tech across UofT and industry. Keynotes, panels, workshops, and structured networking with top executives.",
    tags: ["Entrepreneurship", "Product Management", "Software Engineering", "Fintech"],
    image: "https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    organizer: "UofT WiT Chapter",
    spotsTotal: 500,
    spotsRemaining: 123,
    registrationDeadline: "2026-04-01",
    matchScore: 88,
  },
  {
    id: "event-3",
    title: "NeurIPS Student Workshop Series",
    type: "seminar",
    date: "2026-04-12",
    time: "13:00",
    endTime: "17:00",
    location: "Zoom (Virtual)",
    isVirtual: true,
    description: "A 4-part virtual workshop series preparing UofT students for NeurIPS paper submission. Includes feedback sessions, presentation coaching, and office hours with senior researchers.",
    tags: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision"],
    image: "https://images.unsplash.com/photo-1758413350815-7b06dbbfb9a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    organizer: "UofT NeurIPS Student Committee",
    spotsTotal: 150,
    spotsRemaining: 62,
    registrationDeadline: "2026-04-10",
    matchScore: 93,
  },
  {
    id: "event-4",
    title: "Climate Tech Innovation Challenge",
    type: "hackathon",
    date: "2026-04-19",
    time: "08:00",
    endTime: "20:00",
    location: "MY420",
    isVirtual: false,
    description: "Build tech solutions for climate change in 24 hours. Mentors from climate-tech startups, $50K in prizes, and potential for summer research positions at UofT partner labs.",
    tags: ["Climate Science", "Sustainability", "Data Science", "Energy Systems", "Machine Learning"],
    image: "https://images.unsplash.com/photo-1520110120835-c96534a4c984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    organizer: "UofT Climate Initiative",
    spotsTotal: 120,
    spotsRemaining: 34,
    registrationDeadline: "2026-04-15",
    matchScore: 79,
  },
  {
    id: "event-5",
    title: "Quant Finance Career Fair",
    type: "career_fair",
    date: "2026-04-24",
    time: "11:00",
    endTime: "16:00",
    location: "BA1323",
    isVirtual: false,
    description: "Connect with top hedge funds, banks, and fintech firms recruiting for quant research, data science, and software engineering roles. Bring your resume and elevator pitch.",
    tags: ["Fintech", "Data Science", "Statistics", "Mathematics", "Economics"],
    image: "https://images.unsplash.com/photo-1761195689615-9469b65dac01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    organizer: "UofT Finance Network",
    spotsTotal: 300,
    spotsRemaining: 201,
    registrationDeadline: "2026-04-22",
    matchScore: 72,
  },
  {
    id: "event-6",
    title: "Biotech & AI Symposium 2026",
    type: "seminar",
    date: "2026-05-02",
    time: "09:00",
    endTime: "17:00",
    location: "PA123-B",
    isVirtual: false,
    description: "Bringing together leading researchers in biomedical AI, genomics, and drug discovery. Includes poster sessions, invited talks, and a student pitch competition.",
    tags: ["Bioinformatics", "Healthcare Tech", "Deep Learning", "Biology", "Data Science"],
    image: "https://images.unsplash.com/photo-1758413350815-7b06dbbfb9a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    organizer: "UofT Biomedical Engineering Society",
    spotsTotal: 250,
    spotsRemaining: 88,
    registrationDeadline: "2026-04-28",
    matchScore: 65,
  },
];

export const mockMeetingRequests: MeetingRequest[] = [
  {
    id: "req-1",
    profileId: "prof-1",
    profileName: "Dr. James Chen",
    profileAvatar: "https://images.unsplash.com/photo-1687438894129-bcf072c1113c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    date: "2026-03-18",
    time: "14:00",
    duration: 30,
    type: "one_on_one",
    message: "Hi Dr. Chen, I'm working on interpretable ML for medical diagnosis and would love 30 minutes to discuss potential collaboration opportunities.",
    status: "confirmed",
    location: "BA2165",
    bookedAt: "2026-03-15T10:00:00Z",
    cancellable: true,
  },
  {
    id: "req-2",
    profileId: "alum-1",
    profileName: "Maya Rodriguez",
    profileAvatar: "https://images.unsplash.com/photo-1570629239978-ebc558da8ad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    date: "2026-03-21",
    time: "10:30",
    duration: 30,
    type: "one_on_one",
    message: "I've been building a healthcare AI startup and would love your perspective on go-to-market strategy for B2B SaaS in healthcare.",
    status: "pending",
    location: "Zoom",
    cancellable: false,
  },
  {
    id: "req-3",
    profileId: "prof-2",
    profileName: "Dr. Sarah Mitchell",
    profileAvatar: "https://images.unsplash.com/photo-1758270704587-43339a801396?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    date: "2026-03-25",
    time: "15:00",
    duration: 60,
    type: "office_hours",
    message: "Attending office hours to discuss research opportunities in your lab for next semester.",
    status: "pending",
    location: "MY330",
    cancellable: false,
  },
];

export const currentUser = {
  id: "student-1",
  role: "student" as Role,
  name: "Alex Kim",
  avatar: "https://images.unsplash.com/photo-1620650764255-6797e68c7904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
  year: "Junior",
  major: "Computer Science + Cognitive Science",
  university: "University of Toronto",
  bio: "Third-year student at UofT studying CS & Cog Sci, interested in the intersection of AI and human cognition. Looking for research opportunities and mentors in ML and neuroscience.",
  tags: ["Machine Learning", "Neuroscience", "Deep Learning", "Bioinformatics", "Ethics in AI", "Software Engineering"],
  gpa: 3.9,
  email: "alex.kim@utoronto.ca",
};

export const clubs: Club[] = [
  {
    id: "club-1",
    name: "UofT AI Club",
    description: "A community for UofT students interested in artificial intelligence and machine learning. We host workshops, paper reading groups, and project teams.",
    leaders: ["student-1", "student-2"],
    instagram: "https://instagram.com/uoftaiclub",
    applicationLink: "https://forms.gle/uoftAIClubApplication",
    applicationDeadline: "2026-04-30",
    tags: ["Machine Learning", "Deep Learning", "AI"],
    image: "https://images.unsplash.com/photo-1520110120835-c96534a4c984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  },
  {
    id: "club-2",
    name: "UofT Neuroscience Society",
    description: "A group for UofT students passionate about neuroscience and its applications in AI and medicine. Regular journal clubs and guest speaker events.",
    leaders: ["student-3"],
    instagram: "https://instagram.com/uoftneurosociety",
    applicationLink: "https://forms.gle/uoftNeuroSocietyApplication",
    applicationDeadline: "2026-05-15",
    tags: ["Neuroscience", "AI"],
    image: "https://images.unsplash.com/photo-1520110120835-c96534a4c984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  },
];

export const students: Student[] = [
  {
    id: "student-1",
    role: "student",
    name: "Alex Kim",
    avatar: "https://images.unsplash.com/photo-1620650764255-6797e68c7904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    gradYear: 2027,
    program: "Honours Bachelor of Science",
    department: "Computer Science",
    university: "University of Toronto",
    bio: "Third-year student at UofT studying CS & Cog Sci, interested in the intersection of AI and human cognition. Looking for research opportunities and mentors in ML and neuroscience.",
    tags: ["Machine Learning", "Neuroscience", "Deep Learning", "Bioinformatics", "Ethics in AI", "Software Engineering"],
    classCodes: ["CSC148", "CSC207"],
    experience: ["Intern at RBC Borealis", "Research Assistant at UofT DGP Lab"],
    eventsAttended: ["event-1", "event-3"],
    clubsMemberships: ["club-1"],
    isMentor: true,
    mentorAvailability: [
      { day: "Monday", startTime: "10:00", endTime: "11:00", location: "Zoom", type: "virtual" },
    ],
    email: "alex.kim@utoronto.ca",
  },
  {
    id: "student-2",
    role: "student",
    name: "Emily Johnson",
    avatar: "https://images.unsplash.com/photo-1570629239978-ebc558da8ad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    gradYear: 2027,
    program: "Honours Bachelor of Science",
    department: "Computer Science",
    university: "University of Toronto",
    bio: "Third-year CS student with a focus on NLP and human-computer interaction. Active in the UofT AI Club and looking for summer research positions.",
    tags: ["Machine Learning", "Neuroscience", "Deep Learning", "Bioinformatics", "Ethics in AI", "Software Engineering"],
    classCodes: ["CSC148", "CSC207"],
    experience: ["Intern at Shopify", "Research Assistant at UofT NLP Group"],
    eventsAttended: ["event-1", "event-3"],
    clubsMemberships: ["club-1"],
    isMentor: true,
    mentorAvailability: [
      { day: "Tuesday", startTime: "14:00", endTime: "15:00", location: "Zoom", type: "virtual" },
    ],
    email: "emily.johnson@utoronto.ca",
  },
  {
    id: "student-3",
    role: "student",
    name: "John Doe",
    avatar: "https://images.unsplash.com/photo-1570629239978-ebc558da8ad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    gradYear: 2026,
    program: "Honours Bachelor of Science",
    department: "Neuroscience",
    university: "University of Toronto",
    bio: "Fourth-year Neuroscience student interested in brain-computer interfaces and cognitive modelling. President of the UofT Neuroscience Society.",
    tags: ["Neuroscience", "Machine Learning", "Deep Learning", "Bioinformatics", "Ethics in AI", "Biology"],
    classCodes: ["BIO270", "PSY280"],
    experience: ["Research Assistant at Krembil Brain Institute", "Volunteer at CAMH"],
    eventsAttended: ["event-1", "event-3"],
    clubsMemberships: ["club-2"],
    isMentor: true,
    mentorAvailability: [
      { day: "Wednesday", startTime: "10:00", endTime: "11:00", location: "Zoom", type: "virtual" },
    ],
    email: "john.doe@utoronto.ca",
  },
];

export const chatMessages: ChatMessage[] = [
  {
    id: "msg-1",
    senderId: "student-1",
    receiverId: "prof-1",
    message: "Hi Dr. Chen, I'm working on interpretable ML for medical diagnosis and would love 30 minutes to discuss potential collaboration opportunities.",
    timestamp: "2026-03-15T10:00:00Z",
    read: false,
  },
  {
    id: "msg-2",
    senderId: "prof-1",
    receiverId: "student-1",
    message: "Sure, Alex! I'd be happy to discuss. Let's set up a meeting.",
    timestamp: "2026-03-15T10:05:00Z",
    read: false,
  },
];

export const notifications: Notification[] = [
  {
    id: "notif-1",
    type: "meeting_confirmed",
    title: "Meeting Confirmed",
    message: "Your meeting with Dr. James Chen on 2026-03-18 at 14:00 in BA2165 has been confirmed.",
    timestamp: "2026-03-15T10:00:00Z",
    read: false,
    actionable: true,
    action: {
      type: "view_meeting",
      targetId: "req-1",
    },
  },
  {
    id: "notif-2",
    type: "message",
    title: "New Message",
    message: "You have a new message from Dr. James Chen.",
    timestamp: "2026-03-15T10:05:00Z",
    read: false,
    actionable: true,
    action: {
      type: "view_message",
      targetId: "msg-2",
    },
  },
];