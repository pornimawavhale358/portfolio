import type { Project, Certificate, NavLink } from '../types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const PROGRAMMING_SKILLS = [
  { name: 'Java', level: 80 },
  { name: 'C', level: 75 },
  { name: 'C++', level: 70 },
  { name: 'Python', level: 75 },
];

export const TECHNICAL_SKILLS = [
  'Object-Oriented Programming',
  'Data Structures Basics',
  'Database Fundamentals',
  'Git & GitHub',
  'Basic Web Development',
  'Software Development Lifecycle',
];

export const SOFT_SKILLS = [
  { name: 'Teamwork', icon: '🤝' },
  { name: 'Communication', icon: '💬' },
  { name: 'Leadership', icon: '🎯' },
  { name: 'Time Management', icon: '⏱️' },
  { name: 'Problem Solving', icon: '🧩' },
  { name: 'Quick Learning', icon: '📚' },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 1,
    title: 'C Programming Certificate',
    issuer: 'Certified Programming Course',
    icon: 'c',
  },
  {
    id: 2,
    title: 'Java Programming Certificate',
    issuer: 'Certified Programming Course',
    icon: 'java',
  },
  {
    id: 3,
    title: 'Python Programming Certificate',
    issuer: 'Certified Programming Course',
    icon: 'python',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Biometric Attendance System',
    description:
      'A biometric-based attendance management system that records attendance accurately using fingerprint authentication. This system helps educational institutions reduce manual work, prevent proxy attendance, and maintain reliable digital records.',
    features: [
      'Secure biometric authentication',
      'Fast attendance recording',
      'Reliable database management',
      'Automated report generation',
    ],
    technologies: ['Python', 'Database', 'Biometric SDK', 'GUI Framework'],
    image: '',
    github: '#',
    demo: '#',
  },
  {
    id: 2,
    title: 'Smart Mail Filter',
    description:
      'An intelligent email filtering system that automatically categorizes incoming emails based on content analysis. It helps users efficiently manage their inbox by separating important messages from spam and promotional content.',
    features: [
      'Smart email categorization',
      'Intelligent content filtering',
      'User-friendly interface',
      'Custom filter rules',
    ],
    technologies: ['Java', 'Email API', 'Algorithm Design', 'UI Framework'],
    image: '',
    github: '#',
    demo: '#',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Certified Programmer',
    description: 'Completed professional certifications in C, Java, and Python programming languages.',
    icon: '🏆',
  },
  {
    title: 'Project Developer',
    description: 'Developed real-world software projects including biometric systems and email filters.',
    icon: '💻',
  },
  {
    title: 'Multi-Language Proficiency',
    description: 'Strong foundation in multiple programming languages including Java, C, C++, and Python.',
    icon: '🌟',
  },
  {
    title: 'Eager Innovator',
    description: 'Passionate about building solutions that solve real-world problems using technology.',
    icon: '🚀',
  },
];
