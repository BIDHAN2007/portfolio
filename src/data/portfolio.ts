export type SkillCategory = 'all' | 'programming' | 'frontend' | 'backend' | 'interests';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  stage: 'Core Study' | 'Learning' | 'Fundamentals' | 'Exploring';
  description: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  type: 'Live Platform' | 'Upcoming';
}

export interface JourneyItem {
  id: string;
  index: string;
  category: 'Education' | 'Learning' | 'Credential';
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export const PROFILE = {
  name: 'Bidhan',
  monogram: 'B.',
  profession: 'Aspiring Software Developer',
  degree: 'Bachelor of Computer Applications (BCA Honours)',
  university: 'Omdayal Group of Universities',
  affiliation: 'MAKAUT, West Bengal',
  heroHeadingLine1: 'Building Digital',
  heroHeadingLine2: 'Experiences That Matter.',
  heroSupporting:
    "I'm Bidhan, an aspiring developer passionate about building modern web experiences, exploring emerging technologies, and turning ideas into functional products.",
  rotatingInterests: [
    'Frontend Web Development',
    'Backend Development',
    'Python Programming',
    'AI & Machine Learning',
    'Cybersecurity',
    'Automation & Emerging Tech',
  ],
  aboutParagraphs: [
    "I'm currently pursuing a Bachelor of Computer Applications (BCA Honours) at Omdayal Group of Universities, affiliated with MAKAUT, West Bengal. My journey centers on building strong computer science fundamentals while translating what I learn into working web software.",
    'I enjoy moving across the stack—from crafting clean, responsive interfaces on the frontend to understanding how PHP, databases, and backend logic power real applications underneath. Writing code in Python, C, Java, and JavaScript helps me think carefully about structure, logic, and problem-solving.',
    'Beyond coursework, I spend time exploring artificial intelligence, machine learning, cybersecurity, and automation—staying curious about how emerging technologies can shape more capable, reliable digital products.',
  ],
  aboutPillars: [
    {
      index: '01',
      title: 'Continuous Learning',
      detail: 'Strengthening foundations through coursework, self-study, and hands-on experimentation.',
    },
    {
      index: '02',
      title: 'Problem-Solving',
      detail: 'Breaking down real problems into clear, maintainable software logic and clean user flows.',
    },
    {
      index: '03',
      title: 'Real-World Building',
      detail: 'Turning ideas into live, usable web projects like CampusConnect that connect people.',
    },
    {
      index: '04',
      title: 'Emerging Tech',
      detail: 'Actively exploring AI/ML, cybersecurity, and automation as part of my long-term path.',
    },
  ],
  links: {
    github: 'https://github.com/BIDHAN2007',
    githubLabel: 'github.com/BIDHAN2007',
    // Placeholders — replace with your actual email and LinkedIn profile URL
    emailPlaceholder: 'your-email@example.com',
    isEmailPlaceholder: true,
    linkedinPlaceholder: 'https://www.linkedin.com/in/your-profile',
    linkedinLabel: 'linkedin.com/in/your-profile',
    isLinkedinPlaceholder: true,
  },
} as const;

export const SKILL_CATEGORIES: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Areas' },
  { id: 'programming', label: 'Programming' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'interests', label: 'Other Interests' },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'programming',
    categoryLabel: 'Programming',
    stage: 'Core Study',
    description: 'General-purpose programming, logic building, and a foundation for AI/ML and automation.',
  },
  {
    name: 'C',
    category: 'programming',
    categoryLabel: 'Programming',
    stage: 'Core Study',
    description: 'Structured programming fundamentals, memory concepts, and algorithmic thinking.',
  },
  {
    name: 'Java',
    category: 'programming',
    categoryLabel: 'Programming',
    stage: 'Core Study',
    description: 'Object-oriented programming principles, classes, and core software development concepts.',
  },
  {
    name: 'JavaScript',
    category: 'programming',
    categoryLabel: 'Programming',
    stage: 'Learning',
    description: 'Interactive web behavior, modern ES syntax, and client-side application logic.',
  },
  {
    name: 'HTML',
    category: 'frontend',
    categoryLabel: 'Frontend',
    stage: 'Core Study',
    description: 'Semantic document structure, accessible markup, and clean web layouts.',
  },
  {
    name: 'CSS',
    category: 'frontend',
    categoryLabel: 'Frontend',
    stage: 'Core Study',
    description: 'Responsive styling, layout systems, visual hierarchy, and smooth UI transitions.',
  },
  {
    name: 'React',
    category: 'frontend',
    categoryLabel: 'Frontend',
    stage: 'Learning',
    description: 'Component-driven interfaces, state management basics, and modern frontend workflows.',
  },
  {
    name: 'PHP',
    category: 'backend',
    categoryLabel: 'Backend',
    stage: 'Fundamentals',
    description: 'Server-side scripting and core web backend development fundamentals.',
  },
  {
    name: 'Backend Fundamentals',
    category: 'backend',
    categoryLabel: 'Backend',
    stage: 'Learning',
    description: 'Understanding request-response lifecycles, server logic, and structured application data.',
  },
  {
    name: 'AI & Machine Learning',
    category: 'interests',
    categoryLabel: 'Other Interests',
    stage: 'Exploring',
    description: 'Curious about intelligent systems, data-driven models, and practical AI applications.',
  },
  {
    name: 'Cybersecurity',
    category: 'interests',
    categoryLabel: 'Other Interests',
    stage: 'Exploring',
    description: 'Foundational security awareness backed by online coursework and defensive thinking.',
  },
  {
    name: 'Automation',
    category: 'interests',
    categoryLabel: 'Other Interests',
    stage: 'Exploring',
    description: 'Interested in scripting repetitive workflows and building smarter digital tools.',
  },
  {
    name: 'Databases',
    category: 'interests',
    categoryLabel: 'Other Interests',
    stage: 'Fundamentals',
    description: 'Studying relational thinking, data modeling, and how web apps persist information.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campusconnect',
    index: '01',
    title: 'CampusConnect',
    tagline: 'College Event Management Platform',
    description:
      'Designed to connect students and college communities through a centralized web experience for event discovery, registration, communities, and collaboration.',
    focusAreas: ['Event Discovery', 'Registration', 'Communities', 'Collaboration', 'Web Platform'],
    liveUrl: 'https://campusconnect-one-rouge.vercel.app/',
    githubUrl: 'https://github.com/BIDHAN2007',
    featured: true,
    type: 'Live Platform',
  },
];

export type RoomId = 'projects' | 'tech' | 'upcoming' | 'journey' | 'contact';

export interface HouseRoom {
  id: RoomId;
  index: string;
  floor: 'Ground Floor' | 'Upper Floor' | 'Courtyard';
  name: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  sectionId: string;
  accentFrom: string;
  accentTo: string;
  softBg: string;
  border: string;
  text: string;
  highlights: string[];
}

export const HOUSE_ROOMS: HouseRoom[] = [
  {
    id: 'projects',
    index: '01',
    floor: 'Ground Floor',
    name: 'Projects Hall',
    shortLabel: 'Projects',
    subtitle: 'CampusConnect · Live Web Platform',
    description:
      'Step inside the main hall to explore live web builds—starting with CampusConnect, designed for college event discovery, registration, communities, and collaboration.',
    sectionId: 'projects',
    accentFrom: '#2563EB',
    accentTo: '#38BDF8',
    softBg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
    highlights: ['Event Discovery', 'Registration', 'Communities', 'Live on Vercel'],
  },
  {
    id: 'tech',
    index: '02',
    floor: 'Ground Floor',
    name: 'Technology Workshop',
    shortLabel: 'Tech Stack',
    subtitle: 'Languages, Web & Foundations',
    description:
      'The workbench room showcasing every language, frontend tool, backend fundamental, and emerging area currently under active study—honest and organized by stage.',
    sectionId: 'skills',
    accentFrom: '#7C3AED',
    accentTo: '#A855F7',
    softBg: '#F5F3FF',
    border: '#DDD6FE',
    text: '#6D28D9',
    highlights: ['Python · C · Java · JS', 'HTML · CSS · React', 'PHP & Backend', 'AI/ML & Security'],
  },
  {
    id: 'upcoming',
    index: '03',
    floor: 'Upper Floor',
    name: 'Future Lab',
    shortLabel: 'Next Builds',
    subtitle: 'Open Studio · Upcoming Projects',
    description:
      'Upstairs sits the open build bay reserved for upcoming web, Python, automation, AI/ML, and cybersecurity experiments as new projects ship.',
    sectionId: 'projects',
    accentFrom: '#EC4899',
    accentTo: '#F97316',
    softBg: '#FDF2F8',
    border: '#FBCFE8',
    text: '#BE185D',
    highlights: ['Project 02 Slot', 'Python & Automation', 'AI / ML Experiments', 'Security Projects'],
  },
  {
    id: 'journey',
    index: '04',
    floor: 'Upper Floor',
    name: 'Study & Archive',
    shortLabel: 'Journey',
    subtitle: 'Education, Learning & Credentials',
    description:
      'The sunlit upper-floor library holding academic milestones (BCA Honours at Omdayal Group / MAKAUT), self-directed study, data analytics, and the 10-hour Cybersecurity credential.',
    sectionId: 'experience',
    accentFrom: '#059669',
    accentTo: '#0891B2',
    softBg: '#ECFDF5',
    border: '#A7F3D0',
    text: '#047857',
    highlights: ['BCA Honours', 'MAKAUT Affiliated', 'Data Analytics', '10-Hr Cybersecurity'],
  },
  {
    id: 'contact',
    index: '05',
    floor: 'Courtyard',
    name: 'Garden Courtyard',
    shortLabel: 'Contact',
    subtitle: 'Connect & Collaborate',
    description:
      'Exit to the open-air courtyard to connect on GitHub, grab the email placeholder, or draft a message about collaborations, learning, or new ideas.',
    sectionId: 'contact',
    accentFrom: '#F59E0B',
    accentTo: '#EC4899',
    softBg: '#FFF7ED',
    border: '#FED7AA',
    text: '#C2410C',
    highlights: ['GitHub: BIDHAN2007', 'Email (placeholder)', 'LinkedIn (placeholder)', 'Demo Message Form'],
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    id: 'bca',
    index: '01',
    category: 'Education',
    title: 'Bachelor of Computer Applications (BCA Honours)',
    subtitle: 'Omdayal Group of Universities · Affiliated with MAKAUT, West Bengal',
    description:
      'Building a strong academic foundation in computer science, programming languages, databases, web technologies, and software engineering principles.',
    tags: ['BCA Honours', 'MAKAUT', 'Computer Applications'],
  },
  {
    id: 'dev-learning',
    index: '02',
    category: 'Learning',
    title: 'Programming & Web Development Learning',
    subtitle: 'Self-directed study & hands-on project building',
    description:
      'Developing practical fluency across Python, C, Java, JavaScript, HTML, CSS, React (learning), and PHP backend fundamentals while turning concepts into functional web builds.',
    tags: ['Frontend', 'Backend Fundamentals', 'Python / C / Java / JS'],
  },
  {
    id: 'data-analytics',
    index: '03',
    category: 'Learning',
    title: 'Data Analytics Learning',
    subtitle: 'Analytical thinking & emerging technology exploration',
    description:
      'Exploring how structured data analysis supports better decision-making and connects naturally to future learning in artificial intelligence and machine learning.',
    tags: ['Data Analytics', 'Problem Solving', 'AI / ML Interest'],
  },
  {
    id: 'cybersecurity',
    index: '04',
    category: 'Credential',
    title: 'Cybersecurity Online Course',
    subtitle: 'Tech Mahindra Foundation via Skill India Digital Hub',
    description:
      'Completed a 10-hour online Cybersecurity course through Tech Mahindra Foundation via Skill India Digital Hub, building core awareness of digital safety and security fundamentals.',
    tags: ['10-Hour Course', 'Cybersecurity', 'Skill India Digital Hub'],
  },
];
