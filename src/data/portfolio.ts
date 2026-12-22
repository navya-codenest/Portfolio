export const PROFILE = {
  name: 'Navya Rajan',
  displayName: 'NAVYA RAJAN',
  initials: 'NR',
  role: 'Aspiring Software Development Engineer',
  headline: 'Building Solutions Through Code.',
  intro:
    "I'm a Computer Science and Engineering undergraduate passionate about software development, problem-solving and creating technology that makes a difference.",
  degreeShort: 'B.Tech CSE',
  degreeFull: 'Bachelor of Technology',
  branch: 'Computer Science and Engineering',
  institution: "Vignan's Institute of Information Technology",
  graduationYear: '2028',
  cgpa: '8.9',
  githubUrl: 'https://github.com/navya-codenest',
  githubHandle: 'github.com/navya-codenest',
  linkedinUrl: 'https://www.linkedin.com/in/navya-rajan-850b03348/',
  linkedinHandle: 'linkedin.com/in/navya-rajan-850b03348',
  email: 'navyaviit@gmail.com',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_PARAGRAPHS = [
  "I'm Navya Rajan, a Computer Science and Engineering undergraduate at Vignan's Institute of Information Technology.",
  'I enjoy exploring technology, developing software solutions and continuously improving my programming and problem-solving abilities.',
  'My academic journey, hackathon participation and project experiences have helped me develop a practical understanding of technology and teamwork.',
  'Beyond technical learning, I value communication, collaboration and continuous growth.',
  "I'm currently working towards becoming a Software Development Engineer and looking forward to opportunities where I can contribute, learn and grow.",
];

export const CORE_VALUES = [
  {
    title: 'Problem Solving',
    description: 'Approaching challenges methodically with clear logical thinking.',
  },
  {
    title: 'Communication',
    description: 'Expressing ideas clearly across technical and non-technical conversations.',
  },
  {
    title: 'Collaboration',
    description: 'Working effectively with peers in team projects and hackathons.',
  },
  {
    title: 'Continuous Learning',
    description: 'Steadily strengthening fundamentals and exploring modern engineering practices.',
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'code' | 'globe' | 'layers' | 'wrench';
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for structured problem-solving and fundamentals',
    icon: 'code',
    skills: ['C', 'Python', 'Java'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Building responsive and accessible web interfaces',
    icon: 'globe',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'fundamentals',
    title: 'Additional Skills',
    subtitle: 'Engineering foundations and analytical competencies',
    icon: 'layers',
    skills: [
      'SQL',
      'Problem Solving',
      'Data Structures and Algorithms',
      'Software Development Fundamentals',
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    subtitle: 'Everyday development and version-control workflow',
    icon: 'wrench',
    skills: ['GitHub', 'Visual Studio Code'],
  },
];

export interface ProjectItem {
  id: 'algoplay' | 'jenseva';
  number: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  recognition?: string;
  focusAreas: string[];
  repoUrl: string | null;
  statusNote: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'algoplay',
    number: '01',
    title: 'AlgoPlay',
    category: 'Educational Technology',
    summary:
      'An educational technology concept focused on making technology-enabled learning more accessible, particularly in rural areas.',
    details: [
      'Designed around improving access to technology-enabled learning experiences for students in rural areas.',
      'Explores approachable ways to make foundational learning more engaging through practical educational technology.',
      'Selected at the college level for Smart India Hackathon 2025.',
    ],
    recognition: 'Selected at college level for Smart India Hackathon 2025.',
    focusAreas: ['Educational Technology', 'Accessible Learning', 'Rural Reach'],
    repoUrl: null,
    statusNote: 'Individual repository link not yet published — browse Navya’s GitHub profile for updates.',
  },
  {
    id: 'jenseva',
    number: '02',
    title: 'JenSeva',
    category: 'Smart Governance',
    summary:
      'A smart municipal complaint management system focused on improving the complaint management process through a technology-based solution related to GVMC.',
    details: [
      'Focused on streamlining how municipal complaints are managed using a structured, technology-based approach.',
      'Related to GVMC (Greater Visakhapatnam Municipal Corporation) civic service workflows.',
      'Explores how digital systems can support clearer tracking and more organised governance processes.',
    ],
    focusAreas: ['Smart Governance', 'Civic Services', 'GVMC'],
    repoUrl: null,
    statusNote: 'Individual repository link not yet published — browse Navya’s GitHub profile for updates.',
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  organisation: string;
  focusAreas: string[];
  summary: string;
  futureNote: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'student-tribe',
    role: 'Community Growth Intern',
    organisation: 'Student Tribe',
    focusAreas: [
      'Community engagement',
      'Communication',
      'Collaboration',
      'Community growth',
    ],
    summary:
      'Contributing within a student-focused community environment centred on active engagement, clear communication, and collaborative growth.',
    futureNote: 'Additional role details, timeline, and key takeaways can be added here.',
  },
];

export interface AchievementItem {
  id: string;
  year: string;
  event: string;
  project: string;
  recognition: string;
  badge: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'sih-2026',
    year: '2026',
    event: 'Smart India Hackathon 2026',
    project: 'Smart City Traffic Management',
    recognition: 'Selected at college level.',
    badge: 'College-Level Selection',
  },
  {
    id: 'sih-2025',
    year: '2025',
    event: 'Smart India Hackathon 2025',
    project: 'AlgoPlay',
    recognition: 'Selected at college level.',
    badge: 'College-Level Selection',
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string | null;
  domain: string;
  date?: string;
  certificateUrl: string | null;
  verifyUrl: string | null;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-daa',
    title: 'Design and Analysis of Algorithms (DAA)',
    issuer: 'NPTEL (IIT Madras)',
    domain: 'Computer Science Core',
    date: 'Jul–Sep 2026',
    certificateUrl: '/certificates/NOC26CS110S272100974%20(1).pdf',
    verifyUrl: null,
  },
  {
    id: 'cisco-c',
    title: 'C Essentials 1',
    issuer: 'Cisco Networking Academy',
    domain: 'Programming',
    date: 'Mar 2025',
    certificateUrl: '/certificates/_certificate_navyaviit-gmail-com_aa2d7cc5-7c71-4954-a84e-75bd62af88e5.pdf',
    verifyUrl: null,
  },
  {
    id: 'html-cert',
    title: 'HTML Essentials',
    issuer: 'Cisco Networking Academy & JS Institute',
    domain: 'Web Development',
    date: 'Aug 2025',
    certificateUrl: '/certificates/HTML_Essentials_certificate_navyaviit-gmail-com_e4f37db7-aab7-494b-9e46-dee3181a9f00.pdf',
    verifyUrl: null,
  },
  {
    id: 'js-cert',
    title: 'JavaScript Essentials 1',
    issuer: 'Cisco Networking Academy & JS Institute',
    domain: 'Web Development',
    date: 'Oct 2025',
    certificateUrl: '/certificates/JavaScript_Essentials_1_certificate_navyaviit-gmail-com_ac8166aa-d58b-456a-8b02-2ec45bb415a9.pdf',
    verifyUrl: null,
  },
  {
    id: 'freeacademy-react',
    title: 'React Fundamentals',
    issuer: 'FreeAcademy.ai',
    domain: 'Web Development',
    date: 'Oct 2026',
    certificateUrl: '/certificates/React%20Fundamentals%20-%20Certificate.pdf',
    verifyUrl: 'https://freeacademy.ai/verify/FA-2026-RF-RFZP3N',
  },
  {
    id: 'ibm-ai',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    domain: 'Artificial Intelligence',
    date: 'Dec 2025',
    certificateUrl: '/certificates/IBMDesign20251226-32-ysw61c.pdf',
    verifyUrl: 'https://www.credly.com/badges/8e4d083e-8451-448a-b553-a1b9f7e98948',
  },
  {
    id: 'freeacademy-prompt',
    title: 'Prompt Engineering',
    issuer: 'FreeAcademy.ai',
    domain: 'Artificial Intelligence',
    date: 'Aug 2026',
    certificateUrl: '/certificates/Prompt%20Engineering%20-%20Certificate-1.pdf',
    verifyUrl: 'https://freeacademy.ai/verify/FA-2026-PE-FUWT2H',
  },
  {
    id: 'ibm-problem-solving',
    title: 'Customer Engagement: Problem Solving and Process Controls',
    issuer: 'IBM SkillsBuild',
    domain: 'Professional Skills',
    date: 'Dec 2025',
    certificateUrl: '/certificates/IBMDesign20251226-31-cdblmn.pdf',
    verifyUrl: 'https://www.credly.com/badges/893591d0-7825-42cb-8e07-dd1b8511e7db',
  },
  {
    id: 'ibm-communication',
    title: 'Customer Engagement: Communication and Personality Dynamics',
    issuer: 'IBM SkillsBuild',
    domain: 'Professional Skills',
    date: 'Dec 2025',
    certificateUrl: '/certificates/IBMDesign20251226-32-t2jkba.pdf',
    verifyUrl: 'https://www.credly.com/badges/f61181a3-be86-4214-86be-8328447ab0f1',
  },
  {
    id: 'codeblitz-2k26',
    title: 'CodeBlitz 2K26 — Coding Contest (Round 1 Participation)',
    issuer: "Dept. of CSE (AI), Vignan's IIT",
    domain: 'Competitive Coding',
    date: 'Oct 2026',
    certificateUrl: '/certificates/certificate_18.pdf',
    verifyUrl: null,
  },
  {
    id: 'claude-101',
    title: 'Claude 101 Workshop',
    issuer: 'Outskill',
    domain: 'AI Productivity',
    certificateUrl: null,
    verifyUrl: null,
  },
  {
    id: 'css-cert',
    title: 'CSS Certification',
    issuer: null,
    domain: 'Web Development',
    certificateUrl: null,
    verifyUrl: null,
  },
];
