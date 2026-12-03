export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  detail: string;
  metric: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  summary: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'AI & ML' | 'IoT & Systems' | 'Web & Full-Stack';
  description: string;
  architectureFocus: string;
  tags: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export const PROFILE = {
  fullName: 'Sharvani C. S.',
  role: 'B.E. - Artificial Intelligence and Machine Learning Student',
  shortRole: 'B.E. Artificial Intelligence & Machine Learning',
  location: 'Bengaluru, Karnataka, India',
  university: 'REVA University, Bengaluru',
  cgpa: '9.5',
  graduationYear: '2025 – 2029 (Expected)',
  email: 'csvani2006@gmail.com',
  resumePath: '/Sharvani_CS_Resume.pdf',
  heroImage: '/src/assets/images/hero_ai_workspace_1796288326251.jpg',
  heroImageAlt: 'Minimalist software and AI engineering workspace with navy desk and subtle teal lighting',
  bio: 'Artificial Intelligence and Machine Learning undergraduate at REVA University with a CGPA of 9.5. Interested in software development, artificial intelligence, machine learning, and building technology-driven solutions to real-world problems. Familiar with programming and web development fundamentals, with a strong focus on developing practical applications and strengthening technical expertise.',
} as const;

export const EDUCATION: EducationItem[] = [
  {
    id: 'reva-be-aiml',
    degree: 'Bachelor of Engineering (B.E.) - Artificial Intelligence and Machine Learning',
    institution: 'REVA University, Bengaluru',
    location: 'Bengaluru, Karnataka, India',
    duration: '2025 – 2029 (Expected)',
    cgpa: '9.5',
    highlights: [
      'Coursework focused on programming fundamentals, structured problem-solving, database systems, and AI/ML foundations.',
      'Translating classroom concepts into practical software prototypes spanning web development, conversational AI, and IoT systems.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cgpa-excellence',
    index: '01',
    title: 'Academic Excellence in AI & ML',
    detail: 'Achieved a CGPA of 9.5 in undergraduate studies at REVA University.',
    metric: '9.5 CGPA',
  },
  {
    id: 'hackathon-ideation',
    index: '02',
    title: 'Technology Ideation & Hackathons',
    detail: 'Actively engaged in technology-focused project ideation and hackathon planning.',
    metric: 'Active Builder',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    summary: 'Core algorithmic implementation, systems thinking, and structured data querying.',
    skills: ['Python', 'C', 'SQL'],
  },
  {
    id: 'web',
    category: 'Web Technologies',
    summary: 'Component-driven frontend architecture, responsive layouts, and interactive UI logic.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'databases',
    category: 'Databases',
    summary: 'Relational schema design, persistence layers, and cloud-hosted Postgres backends.',
    skills: ['MySQL', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'tools',
    category: 'Developer Tools',
    summary: 'Version control workflows, API inspection, and collaborative software environments.',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'Postman'],
  },
  {
    id: 'core',
    category: 'Core Areas',
    summary: 'Foundational intelligence modeling and analytical decomposition of real-world problems.',
    skills: ['Artificial Intelligence', 'Machine Learning Fundamentals', 'Problem-Solving'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-medication-dispenser',
    index: '01',
    title: 'Smart Medication Dispenser',
    subtitle: 'Automated Adherence & Healthcare IoT Concept',
    category: 'IoT & Systems',
    description:
      'Conceptualized a smart medication management solution for elderly individuals and people with memory difficulties. Focuses on scheduled medication reminders and automated dispensing to improve medication adherence.',
    architectureFocus:
      'Designed around time-triggered compartment actuation, reliable adherence alerts, and simplified interaction patterns tailored for elderly accessibility.',
    tags: ['IoT', 'Healthcare Tech', 'Automation', 'AI/ML'],
    image: '/src/assets/images/project_medication_dispenser_1796288327320.jpg',
    imageAlt: 'Smart automated medication dispenser hardware concept render on stone surface',
  },
  {
    id: 'sahara-ai',
    index: '02',
    title: 'Sahara AI',
    subtitle: 'AI-Powered Social Support Platform',
    category: 'AI & ML',
    description:
      'Conceptualized an AI-powered platform designed to provide accessible social and emotional support, focusing on interactive conversations and supportive guidance through AI technology.',
    architectureFocus:
      'Emphasizes calm, empathetic conversational interfaces, low-friction web accessibility, and structured prompt guidance for supportive dialogue.',
    tags: ['Artificial Intelligence', 'Conversational AI', 'Web App'],
    image: '/src/assets/images/project_sahara_ai_1796288327830.jpg',
    imageAlt: 'Minimalist translucent glass light sculpture symbolizing calm conversational AI',
  },
  {
    id: 'jalrakshak-2',
    index: '03',
    title: 'JalRakshak 2.0',
    subtitle: 'Smart Water Management System',
    category: 'IoT & Systems',
    description:
      'Proposed an intelligent water management solution focused on water conservation and efficient resource utilization, exploring IoT, web technologies, and intelligent monitoring.',
    architectureFocus:
      'Combines sensor-based flow tracking with a centralized web monitoring dashboard to surface usage anomalies and reduce preventable water waste.',
    tags: ['IoT', 'Web Technologies', 'Smart Monitoring', 'Sustainability'],
    image: '/src/assets/images/project_jalrakshak_water_1796288327402.jpg',
    imageAlt: 'Technical isometric visualization of smart water conservation flow channels and sensors',
  },
  {
    id: 'cafe-booking-system',
    index: '04',
    title: 'Cafe Booking System',
    subtitle: 'Digital Table Reservation & Seating Platform',
    category: 'Web & Full-Stack',
    description:
      'Digital table reservation and management platform built to streamline cafe seating and reduce walk-in wait times.',
    architectureFocus:
      'Structured relational table availability tracking paired with a clean web reservation workflow for guests and floor staff.',
    tags: ['Web Development', 'Database', 'Full-Stack'],
    image: '/src/assets/images/project_cafe_booking_1796288329036.jpg',
    imageAlt: 'Modern specialty cafe table with ceramic cup and digital table reservation marker',
    githubUrl: 'https://github.com/csvani2006/cafe-booking-system',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/csvani2006',
    url: 'https://github.com/csvani2006',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/sharvani-c-s-462617384',
    url: 'https://linkedin.com/in/sharvani-c-s-462617384',
  },
  {
    id: 'vercel',
    label: 'Vercel',
    handle: 'vercel.com/cs-1c37',
    url: 'https://vercel.com/cs-1c37',
  },
];
