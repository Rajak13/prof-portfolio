export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface FolderItem {
  id: string;
  name: string;
  kind: string;
  year: string;
  color: string;
  colorDark: string;
  image: string;
  tagline: string;
  stack: string[];
  architecture: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  body: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export const PORTFOLIO_CONFIG = {
  name: 'Abdul Razzaq',
  fullName: 'Abdul Razzaq Ansari',
  role: 'Full-Stack Developer',
  locationShort: 'in Dharan, Nepal',
  headlineLead: 'I build full-stack web apps with React, Node.js and PostgreSQL.',
  headlineMuted: 'Every project has its own folder.',
  bio: 'BSc (Hons) Computing graduate with React internship experience at Wabu Tech, building type-safe frontends, REST and WebSocket APIs, and relational databases.',
  email: 'abdul.razzaq.01013@gmail.com',
  location: 'Dharan, Nepal',
  resumeUrl: '/Abdul-Razzaq-Ansari-CV.pdf',
  pubooksUrl: 'https://pubooks.vercel.app',

  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/Rajak13' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/abdul-razzaq-ansari-b45b8a397/' },
    { id: 'leetcode', label: 'LeetCode', url: 'https://leetcode.com/u/Rajak01013/' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/abdul.razzaq.01013/' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@Razzaq01013' },
    { id: 'email', label: 'Email', url: 'mailto:abdul.razzaq.01013@gmail.com' },
  ] satisfies SocialLink[],

  // 60-30-10 rule: majority macOS folder blue, with coral/terracotta & amber accents
  folders: [
    {
      id: 'elevare',
      name: 'Elevare',
      kind: 'Full-Stack App',
      year: '2026',
      color: '#4DA1FF',
      colorDark: '#2E7CE0',
      image: '/images/elevare-hero.png',
      tagline: 'Three-service collaborative study platform with real-time chat, shared whiteboards, and AI summarization.',
      stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Socket.io', 'FastAPI'],
      architecture: 'Next.js/TypeScript frontend on Vercel, Express REST + WebSocket API on Render, and a Python/FastAPI AI summarization microservice backed by PostgreSQL.',
      liveUrl: 'https://elevarelearning.vercel.app',
      githubUrl: 'https://github.com/Rajak13/Abdul-Razzaq-Ansari-Elevare',
      highlights: [
        'Built a three-service app with a Next.js frontend on Vercel, an Express REST and WebSocket API on Render, and a Python FastAPI summarization service.',
        'Designed a relational PostgreSQL schema with SQL migrations for users, tasks, notes, study groups, shared resources, and admin audit tables.',
        'Added HttpOnly cookie JWTs, Google OAuth 2.0, email OTP verification, role-based access control, Helmet headers, and rate limiting.',
        'Built real-time study groups with live chat, shared whiteboards over Socket.io, LiveKit video rooms, and English, Nepali, and Korean support via next-intl.',
      ],
    },
    {
      id: 'basai',
      name: 'Basai',
      kind: 'Hospitality OS',
      year: '2026',
      color: '#E35336',
      colorDark: '#C13B20',
      image: '/images/basai-hero.jpg',
      tagline: 'Multi-tenant boutique hospitality OS and direct booking engine built for heritage properties across Nepal.',
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Django 6', 'DRF', 'PostgreSQL'],
      architecture: 'Next.js 16 App Router frontend on Vercel paired with a Django REST + SimpleJWT multi-tenant backend on Render and Neon Serverless PostgreSQL.',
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
      id: 'veltro',
      name: 'Veltro',
      kind: 'Enterprise Web',
      year: '2026',
      color: '#4DA1FF',
      colorDark: '#2E7CE0',
      image: '/images/veltro-hero.png',
      tagline: 'Multi-role enterprise web frontend spanning 14 feature pages with shared design tokens and Zod validation.',
      stack: ['.NET', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'React Query', 'Zod'],
      architecture: 'Next.js/TypeScript frontend consuming a .NET API, with Zustand client auth state, React Query server cache, and end-to-end Zod + react-hook-form validation.',
      liveUrl: 'https://veltro-vms.vercel.app',
      githubUrl: 'https://github.com/Rajak13/Veltro_Group6_Frontend',
      highlights: [
        'Led frontend work across 14 feature pages for admin, staff, and customer roles with role-based route guards.',
        'Built a shared component library (Button, Input, Modal, Table, Badge, Card) and managed client auth state with Zustand.',
        'Enforced form and API type safety using TypeScript interfaces, Zod schemas, and react-hook-form in a feature-branch Git workflow.',
      ],
    },
    {
      id: 'wabu-tech',
      name: 'Wabu Tech',
      kind: 'React Internship',
      year: '2025',
      color: '#F2B93B',
      colorDark: '#D2981C',
      image: '/images/bansawali-hero.png',
      tagline: 'React Intern shipping 12 production features in a multi-generation family tree web application.',
      stack: ['React', 'Next.js', 'TypeScript', 'Git', 'Pull Requests'],
      architecture: 'Production React and Next.js application built in a collaborative feature-branch Git workflow with code reviews.',
      highlights: [
        'Built CRUD flows and multi-generation family tree views in a production React and Next.js app, turning product requirements into working UI with the team.',
        'Worked in a Git team workflow with feature branches, pull requests, and code reviews, adding reusable components that reduced duplication.',
        'Shipped event tracking and calendar features from component design through data integration and testing.',
        'Checked in with team leads early to clarify requirements and surface blockers.',
      ],
    },
    {
      id: 'shabnam',
      name: 'Shabnam Collections',
      kind: 'E-Commerce',
      year: '2025',
      color: '#4DA1FF',
      colorDark: '#2E7CE0',
      image: '/images/shabnam.jpg',
      tagline: 'Responsive online boutique storefront for a women’s clothing store in Dharan.',
      stack: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
      architecture: 'Fast Next.js storefront deployed on Vercel with mobile-first collection filtering and product browsing.',
      liveUrl: 'https://shabnamcollections.vercel.app',
      highlights: [
        'Built a clean, fast-loading storefront tailored for mobile shoppers in Nepal.',
        'Implemented collection filtering, product detail views, and responsive layout across devices.',
      ],
    },
    {
      id: 'jersey-hub',
      name: 'The Jersey Hub',
      kind: 'Sports Store',
      year: '2025',
      color: '#4DA1FF',
      colorDark: '#2E7CE0',
      image: '/images/jerseyhub-hero.jpg',
      tagline: 'Dedicated football and sports jersey storefront with team filtering, customization, and instant cart state.',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      architecture: 'Type-safe React + TypeScript storefront with client-side filtering and cart state.',
      liveUrl: 'https://the-jersey-hub-sooty.vercel.app/',
      highlights: [
        'Built league and team filtering with clean size and kit customization flows.',
        'Delivered instant client-side cart updates with a responsive layout.',
      ],
    },
    {
      id: 'n-bites',
      name: 'N-Bites',
      kind: 'Food Web App',
      year: '2025',
      color: '#4DA1FF',
      colorDark: '#2E7CE0',
      image: '/images/n-bites-hero.jpg',
      tagline: 'Modern food ordering experience with categorized menu browsing and quick item customization.',
      stack: ['React', 'Next.js', 'CSS', 'Vercel'],
      architecture: 'Responsive Next.js ordering interface deployed on Vercel.',
      liveUrl: 'https://n-bites.vercel.app',
      highlights: [
        'Designed categorized menu browsing with quick item customization.',
        'Optimized layout and interactions for mobile ordering.',
      ],
    },
  ] satisfies FolderItem[],

  journals: [
    {
      id: 'realtime-elevare',
      title: 'Splitting Elevare into Next.js, Express, and FastAPI',
      date: '2026',
      readTime: '3 min read',
      summary: 'Why separating WebSocket study rooms from Python AI summarization kept latency low and deployments clean.',
      body: [
        'When Elevare grew from a note-taking app into live study groups with whiteboards and AI summaries, keeping everything in a single process started slowing down real-time events.',
        'Moving Socket.io rooms and auth into an Express service while isolating AI summarization in FastAPI meant long-running LLM calls never blocked chat messages or whiteboard sync.',
        'Testing with 30+ real users surfaced edge cases around reconnects and stale room state that local testing completely missed.',
      ],
    },
    {
      id: 'multitenant-basai',
      title: 'Designing Multi-Tenant Booking Flows in Basai',
      date: '2026',
      readTime: '3 min read',
      summary: 'Notes on modeling Nepal hospitality taxes, room inventory, and live hotelier onboarding previews.',
      body: [
        'Heritage properties in Nepal handle pricing with 13% VAT, 10% service charge, and local payment rails like eSewa and Khalti.',
        'Building a live reactive preview pane inside the onboarding wizard let hoteliers see their property storefront update as they configured rooms and taxes, cutting onboarding friction significantly.',
      ],
    },
    {
      id: 'wabu-internship',
      title: '12 Features in Production at Wabu Tech',
      date: '2025',
      readTime: '2 min read',
      summary: 'What shipping real React code inside a team Git workflow taught me about component boundaries.',
      body: [
        'My internship at Wabu Tech was the shift from solo side projects to shared codebases with pull requests, code reviews, and strict deadlines.',
        'Extracting reusable form and calendar primitives early saved hours across later tickets and made reviews much faster.',
      ],
    },
  ] satisfies JournalEntry[],

  experience: [
    {
      role: 'React Intern',
      company: 'Wabu Tech',
      period: 'June 2025 - September 2025',
      location: 'Dharan, Nepal',
      highlights: [
        'Shipped 12 features including CRUD flows, multi-generation family tree views, and calendar tracking in a production React/Next.js app.',
        'Worked in a Git team workflow with feature branches, pull requests, and code reviews.',
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      degree: 'BSc (Hons) Computing — First Class Honours',
      institution: 'Itahari International College, London Metropolitan University',
      period: '2026',
      location: 'Morang, Nepal',
    },
    {
      degree: '+2 (Higher Secondary)',
      institution: 'Dharan Adarsha College',
      period: '2022',
      location: 'Dharan, Nepal',
    },
    {
      degree: 'SEE (Secondary Education Examination)',
      institution: 'Summit Secondary Boarding School',
      period: '2020',
      location: 'Dharan, Nepal',
    },
  ] satisfies EducationItem[],

  skills: [
    { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Zustand', 'React Query', 'Zod'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'FastAPI', 'Django', 'DRF', 'Socket.io'] },
    { group: 'Data & Cloud', items: ['PostgreSQL', 'MySQL', 'Git', 'Vercel', 'Render', 'AWS Foundations'] },
  ],
};
