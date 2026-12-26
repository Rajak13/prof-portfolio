export interface CardItem {
  id: string;
  number: string;
  title: string;
  meta: string;
  colorVar: string;
  inkVar: string;
  colorHex: string;
  inkHex: string;
  rotationDeg: number;
  summary: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ProjectItem {
  name: string;
  period: string;
  selected: boolean;
  tagline: string;
  tags: string[];
  stack: string[];
  architecture: string;
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
}

export interface FreelanceItem {
  id: string;
  name: string;
  url: string;
  domain: string;
  category: string;
  summary: string;
  stack: string[];
  accent: string;
  image: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export const PORTFOLIO_CONFIG = {
  name: 'Abdul Razzaq Ansari',
  role: 'Full-Stack Developer',
  headline: 'I build full-stack web apps with React, Node.js and PostgreSQL.',
  bio: 'BSc (Hons) Computing graduate with React internship experience, building type-safe frontends, REST and WebSocket APIs, and relational databases in Dharan, Nepal.',
  email: 'abdul.razzaq.01013@gmail.com',
  phone: '+977 9827310498',
  location: 'Dharan, Nepal',
  resumeUrl: '/Abdul-Razzaq-Ansari-CV.pdf',
  avatarUrl: '/images/avatar.png',
  ctaLabel: "Let's Collab",
  pillLabel: 'Hey, take the resume with you',

  cards: [
    {
      id: 'education',
      number: '01',
      title: 'Education',
      meta: '2023 - 2026',
      colorVar: 'var(--c-card-01)',
      inkVar: 'var(--c-card-01-ink)',
      colorHex: '#4f7df3',
      inkHex: '#ffffff',
      rotationDeg: -8,
      summary: 'From SEE in Dharan to BSc (Hons) Computing at Itahari International College.',
    },
    {
      id: 'career',
      number: '02',
      title: 'Career',
      meta: 'Wabu Tech',
      colorVar: 'var(--c-card-02)',
      inkVar: 'var(--c-card-02-ink)',
      colorHex: '#0f766e',
      inkHex: '#ffffff',
      rotationDeg: -4,
      summary: 'React internship at Wabu Tech and freelance web builds.',
    },
    {
      id: 'projects',
      number: '03',
      title: 'Projects',
      meta: '3 builds',
      colorVar: 'var(--c-card-03)',
      inkVar: 'var(--c-card-03-ink)',
      colorHex: '#9b63e6',
      inkHex: '#ffffff',
      rotationDeg: 0,
      summary: 'Elevare, Arena-X, and Veltro across Next.js, Express, FastAPI, Django, and .NET.',
    },
    {
      id: 'skills',
      number: '04',
      title: 'Skills',
      meta: 'Full-stack',
      colorVar: 'var(--c-card-04)',
      inkVar: 'var(--c-card-04-ink)',
      colorHex: '#65db6c',
      inkHex: '#141110',
      rotationDeg: 4,
      summary: 'JavaScript, TypeScript, Python, SQL, React, Next.js, Node.js, Django, and PostgreSQL.',
    },
    {
      id: 'about',
      number: '05',
      title: 'About',
      meta: 'Dharan, NP',
      colorVar: 'var(--c-card-05)',
      inkVar: 'var(--c-card-05-ink)',
      colorHex: '#ecc145',
      inkHex: '#141110',
      rotationDeg: 8,
      summary: 'Daily JavaScript practice, team Git workflows, and seeking a junior full-stack role.',
    },
  ] satisfies CardItem[],

  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/Rajak13' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/abdul-razzaq-ansari-b45b8a397/' },
    { id: 'leetcode', label: 'LeetCode', url: 'https://leetcode.com/u/Rajak01013/' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/abdul.razzaq.01013/' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@Razzaq01013' },
    { id: 'email', label: 'Email', url: 'mailto:abdul.razzaq.01013@gmail.com' },
  ] satisfies SocialLink[],

  experience: [
    {
      role: 'React Intern',
      company: 'Wabu Tech',
      period: 'June 2025 - September 2025',
      location: 'Dharan, Nepal',
      highlights: [
        'Built CRUD flows and multi-generation family tree views in a production React and Next.js app, turning product requirements into working UI with the team.',
        'Worked in a Git team workflow with feature branches, pull requests, and code reviews, adding reusable components that reduced duplication.',
        'Shipped event tracking and calendar features from component design through data integration and testing.',
        'Checked in with team leads early to clarify requirements and surface blockers.',
      ],
    },
  ] satisfies ExperienceItem[],

  freelance: [
    {
      id: 'shabnam',
      name: 'Shabnam Collections',
      url: 'https://shabnamcollections.vercel.app',
      domain: 'shabnamcollections.vercel.app',
      category: 'E-Commerce Storefront',
      summary: 'Responsive online boutique storefront with product catalog browsing, collection filtering, and mobile-first checkout flows.',
      stack: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
      accent: '#0f766e',
      image: '/images/shabnam.png',
    },
    {
      id: 'jersey-hub',
      name: 'The Jersey Hub',
      url: 'https://the-jersey-hub-sooty.vercel.app/',
      domain: 'the-jersey-hub-sooty.vercel.app',
      category: 'Sports Apparel Store',
      summary: 'Dedicated football & sports jersey storefront featuring team/league filtering, size selection, and fast client-side cart interactions.',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      accent: '#1D3557',
      image: '/images/jersey-hub.png',
    },
    {
      id: 'n-bites',
      name: 'N-Bites',
      url: 'https://n-bites.vercel.app',
      domain: 'n-bites.vercel.app',
      category: 'Food & Ordering Web App',
      summary: 'Modern food ordering experience with categorized menu browsing, quick item customization, and responsive layout across devices.',
      stack: ['React', 'Next.js', 'CSS', 'Vercel'],
      accent: '#1B4332',
      image: '/images/nBites.png',
    },
  ] satisfies FreelanceItem[],

  projects: [
    {
      name: 'Elevare',
      period: '2024 - 2026',
      selected: true,
      tagline: 'Three-service collaborative study platform with real-time chat, shared whiteboards, and AI summarization.',
      tags: ['#next-js', '#express', '#fastapi', '#socket-io', '#postgresql'],
      stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Socket.io', 'FastAPI'],
      architecture: 'Next.js/TypeScript frontend on Vercel, Express REST + WebSocket API on Render, and a Python/FastAPI AI summarization microservice backed by PostgreSQL.',
      image: '/images/elevare.png',
      highlights: [
        'Built a three-service app with a Next.js frontend on Vercel, an Express REST and WebSocket API on Render, and a Python FastAPI summarization service.',
        'Designed a relational PostgreSQL schema with SQL migrations for users, tasks, notes, study groups, shared resources, and admin audit tables.',
        'Added HttpOnly cookie JWTs, Google OAuth 2.0, email OTP verification, role-based access control, Helmet headers, and rate limiting.',
        'Built real-time study groups with live chat, shared whiteboards over Socket.io, LiveKit video rooms, and English, Nepali, and Korean support via next-intl.',
      ],
    },
    {
      name: 'Basai',
      period: '2026',
      selected: true,
      tagline: 'Multi-tenant boutique hospitality OS and direct booking engine built for heritage properties across Nepal.',
      tags: ['#next-js', '#django-rest', '#multi-tenant', '#postgresql', '#vercel'],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Django 6', 'DRF', 'SimpleJWT', 'PostgreSQL'],
      architecture: 'Next.js 16 App Router frontend on Vercel paired with a Django REST + SimpleJWT multi-tenant backend on Render and Neon Serverless PostgreSQL.',
      image: '/images/basai.png',
      liveUrl: 'https://basai-np.vercel.app/',
      githubUrl: 'https://github.com/Rajak13/basai',
      highlights: [
        'Built a multi-tenant hospitality operating system and direct booking engine for heritage properties across Kathmandu, Pokhara, Mustang, and Dharan.',
        'Engineered the guest discovery and direct booking flow with a custom calendar, sanctuary filtering, lightbox galleries, and mobile-first drawer navigation.',
        'Implemented a multi-step hotelier onboarding wizard with a live reactive preview pane, tax/payment setup (eSewa/Khalti, 13% VAT, 10% service charge), and staff delegation.',
        'Designed Django REST APIs with SimpleJWT authentication, multi-tenant DB routing, and revenue/occupancy analytics endpoints.',
      ],
    },
    {
      name: 'Veltro',
      period: '2026',
      selected: true,
      tagline: 'Multi-role enterprise web frontend spanning 14 feature pages with shared design tokens and Zod validation.',
      tags: ['#next-js', '#typescript', '#zustand', '#react-query', '#zod'],
      stack: ['.NET', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'React Query', 'Zod'],
      architecture: 'Next.js/TypeScript frontend consuming a .NET API, with Zustand client auth state, React Query server cache, and end-to-end Zod + react-hook-form validation.',
      image: '/images/veltro.png',
      highlights: [
        'Led frontend work across 14 feature pages for admin, staff, and customer roles with role-based route guards.',
        'Built a shared component library (Button, Input, Modal, Table, Badge, Card) and managed client auth state with Zustand.',
        'Enforced form and API type safety using TypeScript interfaces, Zod schemas, and react-hook-form in a feature-branch Git workflow.',
      ],
    },
    {
      name: 'Arena-X',
      period: '2025 - 2026',
      selected: false,
      tagline: 'Multi-role sports tournament, venue booking, and real-time match scoring platform.',
      tags: ['#react', '#vite', '#django-channels', '#redux-toolkit', '#khalti'],
      stack: ['React', 'TypeScript', 'Vite', 'Redux Toolkit', 'React Query', 'Django', 'DRF', 'Django Channels', 'Khalti'],
      architecture: 'React + Vite SPA using Redux Toolkit & React Query, backed by Django REST Framework, SimpleJWT, Django Channels WebSockets, and Khalti payments.',
      highlights: [
        'Built a multi-role platform for players, organizers, referees, venue owners, and admins covering tournament brackets, match scoring, venue booking, and standings.',
        'Added real-time chat, presence, and notifications with Django Channels, SimpleJWT authentication, Khalti payments, and pytest-django test suites.',
      ],
    },
  ] satisfies ProjectItem[],

  skills: [
    { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
    { group: 'Frontend', items: ['React', 'Next.js (App Router)', 'Vite', 'Tailwind CSS', 'Zustand', 'Redux Toolkit', 'React Query', 'Zod', 'next-intl'] },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI', 'Django', 'Django REST Framework', 'REST API design', 'Socket.io', 'Django Channels', 'JWT', 'OAuth 2.0'] },
    { group: 'Databases', items: ['PostgreSQL', 'Relational schema design', 'SQL migrations', 'MySQL', 'SQLite'] },
    { group: 'Cloud and Tools', items: ['Git', 'GitHub', 'Vercel', 'Render', 'AWS (Cloud Foundations)', 'pytest', 'Code review'] },
  ],

  education: [
    {
      degree: 'SEE (Secondary Education Examination)',
      institution: 'Summit Secondary Boarding School',
      period: '2020',
      location: 'Dharan, Nepal',
    },
    {
      degree: '+2 (Higher Secondary)',
      institution: 'Dharan Adarsha College',
      period: '2022',
      location: 'Dharan, Nepal',
    },
    {
      degree: 'BSc (Hons) Computing',
      institution: 'Itahari International College, London Metropolitan University',
      period: '2026',
      location: 'Morang, Nepal',
    },
  ] satisfies EducationItem[],

  certifications: [
    'AWS Academy Cloud Foundations',
    'AWS Machine Learning Foundations',
    'AWS Machine Learning for NLP',
    'C++ Certification',
  ],
};
