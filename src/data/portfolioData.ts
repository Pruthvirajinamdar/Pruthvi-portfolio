export type SkillCategory = 'Languages' | 'Web & Frontend' | 'Database & Tooling';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  focus: string;
  description: string;
}

export type ProjectCategory = 'Full-Stack' | 'Frontend' | 'Database Systems';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  year: string;
  stack: string[];
  image: string;
  imageAlt: string;
  summary: string;
  architecture: string;
  highlights: string[];
  githubUrl: string;
}

export const PROFILE = {
  name: 'Pruthvi Inamdar',
  role: 'B.Tech CSE (AI & ML) Student',
  headline: 'Engineering intelligent software and dependable web systems.',
  intro:
    'I am Pruthvi Inamdar, a Computer Science & Engineering (Artificial Intelligence & Machine Learning) undergraduate at REVA University, Bengaluru. I focus on full-stack web applications, relational database design, and applied machine learning.',
  university: 'REVA University',
  degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
  location: 'Bengaluru, Karnataka',
  email: 'pruthviinamdar0@gmail.com',
  githubUrl: 'https://github.com/pruthviinamdar',
  githubHandle: 'github.com/pruthviinamdar',
  linkedinUrl: 'https://www.linkedin.com/in/pruthvi-inamdar',
  linkedinHandle: 'linkedin.com/in/pruthvi-inamdar',
  heroImage: '/src/assets/images/hero_developer_workspace_1796313084228.jpg',
  heroImageAlt: 'Minimalist dark software engineering workstation of Pruthvi Inamdar',
};

export const HERO_METRICS = [
  { label: 'Program', value: 'B.Tech CSE (AI & ML)' },
  { label: 'Institution', value: 'REVA University, Bengaluru' },
  { label: 'Core Technologies', value: 'Python · React · Java · MySQL' },
  { label: 'Featured Systems', value: '04 Production Projects' },
];

export const INTEREST_AREAS = [
  {
    index: '01',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Studying supervised learning, data preprocessing pipelines, neural architectures, and translating analytical models into practical software tools.',
  },
  {
    index: '02',
    title: 'Full-Stack Web Engineering',
    description:
      'Building responsive, accessible React interfaces backed by structured application logic, clean REST patterns, and predictable state management.',
  },
  {
    index: '03',
    title: 'Relational Database Architecture',
    description:
      'Designing normalized MySQL schemas, transaction-safe booking and ledger queries, and disciplined version control workflows with Git and GitHub.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Languages',
    focus: 'Systems & Data Structures',
    description: 'Memory management, pointers, algorithmic problem solving, and foundational CS principles.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    focus: 'AI / ML & Backend Scripting',
    description: 'Data analysis, machine learning workflows, automation scripts, and rapid prototyping.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    focus: 'Object-Oriented Engineering',
    description: 'Strongly typed application architecture, collections, JDBC connectivity, and modular design.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web & Frontend',
    focus: 'Semantic Structure',
    description: 'Accessible document landmarks, clean form semantics, and SEO-friendly markup.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web & Frontend',
    focus: 'Responsive Layout Systems',
    description: 'Modern Grid and Flexbox architectures, fluid typography, and dark-mode visual systems.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web & Frontend',
    focus: 'Interactive Web Logic',
    description: 'ES6+ asynchronous patterns, DOM manipulation, client-side validation, and state flows.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Web & Frontend',
    focus: 'Component Architecture',
    description: 'Reusable hooks, declarative UI composition, and responsive single-page applications.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database & Tooling',
    focus: 'Relational Data Modeling',
    description: 'Normalized schemas, foreign-key constraints, complex joins, and transactional queries.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Database & Tooling',
    focus: 'Version Control',
    description: 'Branching strategies, clean commit history, conflict resolution, and release tracking.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Database & Tooling',
    focus: 'Collaborative Engineering',
    description: 'Repository management, pull request reviews, issue tracking, and project documentation.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smartweb-pg',
    index: '01',
    title: 'SmartWeb PG',
    category: 'Full-Stack',
    year: '2026',
    stack: ['React', 'JavaScript', 'MySQL', 'CSS'],
    image: '/src/assets/images/project_smartweb_pg_1796313083972.jpg',
    imageAlt: 'Contemporary student coliving lounge representing SmartWeb PG',
    summary:
      'A centralized Paying Guest accommodation management platform streamlining room allocation, monthly rent tracking, and resident service requests.',
    architecture:
      'Built around a role-separated tenant and warden workflow backed by relational room, occupancy, and billing tables in MySQL with a responsive React client interface.',
    highlights: [
      'Real-time bed and room occupancy matrix across multi-floor hostels',
      'Automated monthly rent status tracking and digital payment ledger',
      'Tenant onboarding records and prioritized maintenance ticket resolution',
    ],
    githubUrl: 'https://github.com/pruthviinamdar',
  },
  {
    id: 'donation-management',
    index: '02',
    title: 'Donation Management System',
    category: 'Database Systems',
    year: '2025',
    stack: ['Python', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_donation_system_1796313085750.jpg',
    imageAlt: 'Organized community aid logistics center representing Donation Management System',
    summary:
      'A transparent charitable contribution and relief distribution system connecting donors, campaign organizers, and inventory dispatch records.',
    architecture:
      'Combines a Python and MySQL relational core for auditable pledge-to-distribution tracking with an accessible web portal for campaign discovery and donor receipts.',
    highlights: [
      'Campaign goal progress tracking with categorized monetary and supply pledges',
      'Normalized MySQL audit trail linking every contribution to verified disbursement',
      'Instant digital donor receipt generation and administrator inventory overview',
    ],
    githubUrl: 'https://github.com/pruthviinamdar',
  },
  {
    id: 'movie-booking',
    index: '03',
    title: 'Movie Booking Website',
    category: 'Frontend',
    year: '2025',
    stack: ['React', 'JavaScript', 'HTML', 'CSS'],
    image: '/src/assets/images/project_movie_booking_1796313084922.jpg',
    imageAlt: 'Dark modern cinema auditorium representing Movie Booking Website',
    summary:
      'An interactive cinema reservation web experience featuring showtime discovery, live visual seat map selection, and instant ticket confirmation.',
    architecture:
      'Engineered with modular React state management for seat availability locking, dynamic tier pricing calculation, and responsive multi-step checkout.',
    highlights: [
      'Interactive theater seat grid supporting standard, executive, and recliner tiers',
      'Filterable movie catalog by language, format, and showtime window',
      'Dynamic fare breakdown and downloadable booking pass summary',
    ],
    githubUrl: 'https://github.com/pruthviinamdar',
  },
  {
    id: 'gym-membership',
    index: '04',
    title: 'Gym Membership Management',
    category: 'Database Systems',
    year: '2025',
    stack: ['Java', 'MySQL', 'HTML', 'CSS', 'Git'],
    image: '/src/assets/images/project_gym_management_1796313085318.jpg',
    imageAlt: 'Minimalist dark strength and conditioning studio representing Gym Membership Management',
    summary:
      'An end-to-end fitness center administration tool handling member enrollment, tiered subscription renewals, trainer assignments, and attendance logs.',
    architecture:
      'Structured using object-oriented Java business services integrated with MySQL persistence to ensure reliable plan expiration checks and trainer scheduling.',
    highlights: [
      'Member profile directory with active, expiring, and paused plan tracking',
      'Trainer batch scheduling and automated renewal reminder workflows',
      'Structured attendance logs and monthly revenue reporting views',
    ],
    githubUrl: 'https://github.com/pruthviinamdar',
  },
];
