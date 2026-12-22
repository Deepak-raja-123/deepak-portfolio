export interface SkillCategory {
  id: string;
  title: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  iconName: 'monitor' | 'brain' | 'code' | 'chart' | 'wrench' | 'cpu';
  items: readonly string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  accent: 'primary' | 'secondary' | 'tertiary';
}

export interface ProjectResearchPaper {
  title: string;
  url: string;
  fileName: string;
}

export type ProjectCategory = 'AI & Computer Vision' | 'Web Development';

export const PROJECT_FILTERS = [
  'All',
  'AI & Computer Vision',
  'Web Development',
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  status: 'In Progress' | 'Completed';
  summary: string;
  plannedNote?: string;
  stackLabel: string;
  stack: readonly string[];
  datasetSummary?: string;
  metrics?: readonly ProjectMetric[];
  githubUrl: string;
  researchPaper?: ProjectResearchPaper;
  accent: 'tertiary' | 'primary';
}

export interface ExperienceMilestone {
  id: string;
  type: string;
  title: string;
  organization: string;
  period: string;
  location: string;
  bullets: readonly string[];
  accent: 'primary' | 'tertiary';
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  badges: readonly string[];
  eyebrow?: string;
  accent: 'tertiary' | 'primary';
  iconName: 'school' | 'book';
}

export interface AchievementHighlight {
  id: string;
  title: string;
  description: string;
  accent: 'tertiary' | 'primary';
  iconName: 'trophy' | 'award';
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  badge: string;
  meta: string;
  score?: string;
  imageSrc: string;
  imageAlt: string;
  accent: 'tertiary' | 'secondary' | 'primary';
}

export const PERSONAL_INFO = {
  name: 'Deepak Raja',
  brandTitle: 'Portfolio',
  monogram: 'DR',
  statusBadge: 'Open to Internships · 2027',
  location: 'Coimbatore, India',
  shortLocation: 'Coimbatore, India',
  degreeShort: 'B.Tech AI & DS',
  degreeFull: 'B.Tech Artificial Intelligence and Data Science',
  institution: 'KGiSL Institute of Technology, Coimbatore',
  institutionShort: 'KGiSL Institute of Technology',
  yearLabel: 'Second-year student',
  batch: '2025–2029',
  headline:
    '2nd-Year B.Tech AI&DS Student | Aspiring Data Analyst & Full-Stack Web Developer',
  heroBio:
    'I turn raw data into clear business insights using Python, SQL, and visualization tools—and use my full-stack development skills to build interactive web dashboards that anyone can explore.',
  aboutParagraphs: [
    "I'm a passionate 2nd-year B.Tech Artificial Intelligence and Data Science student with an interest in building clean, efficient, and data-driven applications.",
    'I enjoy turning raw data into meaningful insights using Python, SQL, and visualization tools while developing interactive web applications that solve real-world problems.',
  ],
  careerInterests: [
    'Data Analytics',
    'Business Intelligence',
    'Applied Machine Learning',
    'Full-Stack Web Development',
  ],
  careerObjective:
    'Seeking Data Analyst and Full-Stack Developer internships where I can contribute to data-driven projects, build intuitive analytics interfaces, and learn from experienced engineering teams.',
  profileImage: '/images/profile.png',
  resumePdfUrl: '/Deepak_Raja_Resume.pdf',
  resumeFileName: 'Deepak_Raja_Resume.pdf',
  email: 'deepak14130l111@gmail.com',
  githubUrl: 'https://github.com/Deepak-raja-123',
  githubLabel: 'github.com/Deepak-raja-123',
  linkedinUrl: 'https://www.linkedin.com/in/deepak-raja-8b302b367/',
  linkedinLabel: 'linkedin.com/in/deepak-raja-8b302b367',
} as const;

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'primary',
    iconName: 'monitor',
    items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    accent: 'tertiary',
    iconName: 'brain',
    items: ['Python', 'Computer Vision', 'OpenCV', 'Data Analysis'],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'secondary',
    iconName: 'code',
    items: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'visualization-ui',
    title: 'Visualization & UI',
    accent: 'primary',
    iconName: 'chart',
    items: ['Recharts', 'Lucide React', 'Responsive Design'],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    accent: 'tertiary',
    iconName: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Google Stitch'],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    accent: 'secondary',
    iconName: 'cpu',
    items: ['DSA', 'Operating Systems', 'AI Search Algorithms'],
  },
] as const;

export const FEATURED_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'ai-pipe-inspection-robot',
    title: 'AI Pipe Inspection Robot',
    category: 'AI & Computer Vision',
    status: 'Completed',
    summary:
      'ESP32-CAM-based robotic pipe inspection system using computer vision and YOLOv8-nano for crack detection, supported by a Streamlit monitoring dashboard.',
    stackLabel: 'Technology Stack',
    stack: ['Python', 'YOLOv8-nano', 'OpenCV', 'ESP32-CAM', 'Streamlit'],
    datasetSummary:
      'Dataset: 400 images (200 crack images, 200 non-crack images)',
    metrics: [
      { label: 'Precision', value: '91.4%', accent: 'tertiary' },
      { label: 'Recall', value: '88.7%', accent: 'secondary' },
      { label: 'F1-Score', value: '90.0%', accent: 'primary' },
      { label: 'mAP', value: '92.3%', accent: 'tertiary' },
    ],
    githubUrl: 'https://github.com/PyExpo2K26/PY26080',
    researchPaper: {
      title:
        'Design and Evaluation of an ESP32-CAM-Based Robotic Pipeline Inspection System with YOLOv8-Nano Crack Detection',
      url: '/papers/AI_Pipe_Inspection_Research_Paper.pdf',
      fileName: 'AI_Pipe_Inspection_Research_Paper.pdf',
    },
    accent: 'primary',
  },
  {
    id: 'ai-placement-os',
    title: 'AI Placement OS',
    category: 'Web Development',
    status: 'In Progress',
    summary:
      'AI-powered placement preparation platform designed to help students improve placement readiness through personalized learning roadmaps, AI mentoring, coding practice, aptitude preparation, mock interviews, communication development, and resume analysis.',
    plannedNote:
      'Active development — repository reflects foundational architecture while full platform modules remain in progress.',
    stackLabel: 'Technology Stack',
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Docker',
    ],
    githubUrl: 'https://github.com/Deepak-raja-123/AI-Placement-OS',
    accent: 'tertiary',
  },
] as const;

export const EXPERIENCE_MILESTONES: readonly ExperienceMilestone[] = [
  {
    id: 'btech-aids-milestone',
    type: 'Undergraduate Degree',
    title: 'B.Tech Artificial Intelligence and Data Science Student',
    organization: 'KGiSL Institute of Technology',
    period: '2025–2029',
    location: 'Coimbatore, India',
    bullets: [
      'Pursuing undergraduate coursework in Artificial Intelligence, Data Science, Data Structures, and Operating Systems.',
      'PyExpo 2026 – Top 25 Teams: Selected among the Top 25 teams out of 135 participating teams at KGiSL Institute of Technology with the AI Pipe Inspection Robot.',
      'NPTEL Certification (IIT Madras): Earned Elite certification (67%) in Python for Data Science (4 weeks, July–August 2026).',
    ],
    accent: 'primary',
  },
  {
    id: 'hack-spark-2026-milestone',
    type: 'Hackathon Milestone',
    title: 'Hack Spark 2026 – National Level 24 Hours Hackathon',
    organization:
      'Nehru Institute of Information Technology and Management & Nehru College of Management',
    period: '8–9 October 2026',
    location: 'Coimbatore, India',
    bullets: [
      'Participated in the National Level 24 Hours Hackathon under competitive time constraints.',
      'Awarded a Certificate of Merit in recognition of participation and solution presentation.',
    ],
    accent: 'tertiary',
  },
  {
    id: 'class-xii-milestone',
    type: 'Academic Foundation',
    title: 'Class XII (Higher Secondary Education)',
    organization: 'Higher Secondary Board',
    period: '2024',
    location: 'India · Score: 89%',
    bullets: [
      'Completed Higher Secondary education in 2024 with an 89% score before entering undergraduate studies in AI & Data Science.',
    ],
    accent: 'primary',
  },
] as const;

export const EDUCATION_HISTORY: readonly EducationEntry[] = [
  {
    id: 'btech-aids',
    degree: 'B.Tech Artificial Intelligence and Data Science',
    institution: 'KGiSL Institute of Technology, Coimbatore',
    period: '2025–2029',
    badges: ['Batch: 2025–2029', '2nd-Year Undergraduate'],
    accent: 'tertiary',
    iconName: 'school',
  },
  {
    id: 'class-xii',
    eyebrow: 'Previous Education',
    degree: 'Class XII (Higher Secondary)',
    institution: 'Higher Secondary Education',
    period: '2024',
    badges: ['Completed: 2024', 'Score: 89%'],
    accent: 'primary',
    iconName: 'book',
  },
] as const;

export const ACHIEVEMENT_HIGHLIGHTS: readonly AchievementHighlight[] = [
  {
    id: 'pyexpo-top25',
    title: 'PyExpo 2026 – Top 25 Teams',
    description:
      'Selected among the Top 25 teams out of 135 participating teams at KGiSL Institute of Technology.',
    accent: 'tertiary',
    iconName: 'trophy',
  },
  {
    id: 'hack-spark-merit',
    title: 'Hack Spark 2026 – National Level 24 Hours Hackathon',
    description:
      'Participated in the National Level 24 Hours Hackathon and received a Certificate of Merit.',
    accent: 'primary',
    iconName: 'award',
  },
] as const;

export const VERIFIED_CERTIFICATES: readonly CertificateItem[] = [
  {
    id: 'nptel-python-ds',
    title: 'NPTEL – Python for Data Science',
    issuer: 'NPTEL / IIT Madras',
    badge: 'Elite',
    score: 'Score: 67%',
    meta: '4 weeks · July–August 2026',
    imageSrc: '/images/certificates/nptel-python-data-science.png',
    imageAlt:
      'NPTEL Elite Certificate for Python for Data Science awarded to Deepak Raja R',
    accent: 'tertiary',
  },
  {
    id: 'pyexpo-2026',
    title: 'PyExpo 2026',
    issuer: 'KGiSL Institute of Technology',
    badge: 'Certificate of Participation',
    meta: 'PyExpo 2026 Events',
    imageSrc: '/images/certificates/pyexpo-2026.jpg',
    imageAlt: 'PyExpo 2026 Certificate of Participation awarded to Deepak Raja R',
    accent: 'secondary',
  },
  {
    id: 'hack-spark-2026',
    title: 'Hack Spark 2026',
    issuer:
      'Nehru Institute of Information Technology and Management & Nehru College of Management, Coimbatore',
    badge: 'Certificate of Merit',
    meta: 'National Level 24 Hours Hackathon · 8–9 October 2026',
    imageSrc: '/images/certificates/hack-spark-2026.jpg',
    imageAlt: 'Hack Spark 2026 Certificate of Merit awarded to Deepak Raja R',
    accent: 'primary',
  },
] as const;
