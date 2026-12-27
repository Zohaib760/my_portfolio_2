import type {
  ContactChannel,
  NavItem,
  ProjectFilterOption,
  ProjectItem,
  ResumeEntry,
  ResumeTabId,
  ServiceItem,
  SkillGroup,
  SocialLink,
  StatItem,
} from '../types/portfolio';

export const PROFILE = {
  brandName: 'ZOHAIB',
  fullName: 'Zohaib Jadoon',
  roleTitle: 'a Full Stack Developer.',
  eyebrow: 'WELCOME TO MY WORLD',
  heroSummary:
    'I build reliable web applications, cross-platform mobile apps, and scalable backend APIs with clean architecture and thoughtful user experience.',
  portraitSrc: '/images/zohaib_portrait_cutout.jpg',
  portraitAlt: 'Zohaib Jadoon — Software Developer',
  cvFileName: 'Zohaib_Jadoon_CV.pdf',
  coreStack: ['React', 'Flutter', 'Laravel'],
  copyright: '© 2026 Zohaib Jadoon. All rights reserved.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    ariaLabel: 'GitHub profile',
    icon: 'code',
    href: '#contact',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    ariaLabel: 'LinkedIn profile',
    icon: 'work',
    href: '#contact',
  },
  {
    id: 'email',
    label: 'Email',
    ariaLabel: 'Send email',
    icon: 'mail',
    href: '#contact',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT ME',
  heading: 'Who I Am',
  leadParagraph:
    'I am a software developer focused on building fast, maintainable web and mobile products. From designing relational database schemas in PostgreSQL to crafting responsive interfaces in React and Flutter, I care about clarity at every layer of the stack.',
  secondaryParagraph:
    'My background spans full-stack SaaS platforms, RESTful backend services with Laravel, and cross-platform mobile apps backed by Firebase and Supabase.',
  stats: [
    {
      id: 'experience-years',
      value: '4+ Years',
      description: 'Production engineering across web & mobile',
      accent: true,
    },
    {
      id: 'degree',
      value: 'BS SE',
      description: 'BS Software Engineering — CECOS University',
      accent: false,
    },
  ] satisfies StatItem[],
} as const;

export const SERVICES_CONTENT = {
  eyebrow: 'FEATURES',
  heading: 'What I Do',
  items: [
    {
      id: 'full-stack',
      icon: 'layers',
      title: 'Full Stack Development',
      description:
        'End-to-end web architecture connecting modern React frontends with resilient Laravel and Node.js services.',
    },
    {
      id: 'mobile-app',
      icon: 'smartphone',
      title: 'Mobile App Development',
      description:
        'Cross-platform iOS and Android applications built in Flutter and Dart with smooth native performance.',
    },
    {
      id: 'backend',
      icon: 'dns',
      title: 'Backend Development',
      description:
        'Secure REST APIs, authentication flows, background queues, and server-side logic engineered for scale.',
    },
    {
      id: 'web-apps',
      icon: 'web',
      title: 'Web Application Development',
      description:
        'Interactive single-page dashboards, internal portals, and responsive customer-facing web products.',
    },
    {
      id: 'database',
      icon: 'database',
      title: 'Database Integration',
      description:
        'Relational modeling, query tuning, and real-time sync using PostgreSQL, Supabase, and Firebase.',
    },
    {
      id: 'ui-implementation',
      icon: 'design_services',
      title: 'UI Implementation',
      description:
        'Pixel-accurate, WCAG-accessible component systems translated faithfully from design specs to production code.',
    },
  ] satisfies ServiceItem[],
} as const;

export const PORTFOLIO_FILTERS: ProjectFilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'backend', label: 'Backend' },
];

export const PORTFOLIO_CONTENT = {
  eyebrow: 'VISIT MY PORTFOLIO AND KEEP YOUR FEEDBACK',
  heading: 'My Portfolio',
  projects: [
    {
      id: 'cloud-metrics',
      category: 'fullstack',
      categoryLabel: 'FULL STACK WEB APP',
      title: 'Cloud Metrics Dashboard',
      description:
        'Real-time observability portal tracking API latency, error budgets, and deployment health across clusters.',
      highlights:
        'Built with React, TypeScript, Laravel queues, and PostgreSQL time-series partitioning. Reduced incident triage time by 42%.',
      image: '/images/project_cloud_metrics.jpg',
      imageAlt: 'Cloud Metrics Dashboard interface',
      tags: ['React', 'Laravel', 'PostgreSQL'],
      githubHref: '#contact',
    },
    {
      id: 'swiftcart',
      category: 'mobile',
      categoryLabel: 'MOBILE APPLICATION',
      title: 'SwiftCart Mobile Commerce',
      description:
        'Cross-platform shopping app with offline cart persistence, live order tracking, and push notifications.',
      highlights:
        'Engineered in Flutter & Dart with clean BLoC state management and sub-second catalog filtering.',
      image: '/images/project_flutter_commerce.jpg',
      imageAlt: 'SwiftCart Flutter Mobile App',
      tags: ['Flutter', 'Dart', 'Firebase'],
      githubHref: '#contact',
    },
    {
      id: 'schemaflow',
      category: 'backend',
      categoryLabel: 'BACKEND & DATA',
      title: 'SchemaFlow API Gateway',
      description:
        'Multi-tenant REST gateway with role-based access control, automated rate limiting, and query auditing.',
      highlights:
        'Powered by PHP 8, Laravel, and Supabase/PostgreSQL row-level security policies.',
      image: '/images/project_api_gateway.jpg',
      imageAlt: 'SchemaFlow API & Database Explorer',
      tags: ['PHP', 'Laravel', 'Supabase'],
      githubHref: '#contact',
    },
  ] satisfies ProjectItem[],
} as const;

export const SKILLS_CONTENT = {
  eyebrow: 'TECHNICAL STACK',
  heading: 'Skills & Technologies',
  groups: [
    {
      id: 'frontend',
      title: 'Frontend',
      skills: ['React', 'JavaScript', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      skills: ['Laravel', 'PHP', 'REST APIs'],
    },
    {
      id: 'mobile',
      title: 'Mobile',
      skills: ['Flutter', 'Dart', 'Firebase'],
    },
    {
      id: 'database-tools',
      title: 'Database & Tools',
      skills: ['PostgreSQL', 'Supabase', 'Git'],
    },
  ] satisfies SkillGroup[],
} as const;

export const RESUME_CONTENT: {
  eyebrow: string;
  heading: string;
  tabs: { id: ResumeTabId; label: string }[];
  entries: Record<ResumeTabId, ResumeEntry[]>;
} = {
  eyebrow: 'CAREER & EDUCATION',
  heading: 'My Resume',
  tabs: [
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
  ],
  entries: {
    experience: [
      {
        id: 'northstar',
        period: '2024 — PRESENT',
        badge: 'Full-Time',
        title: 'Senior Full Stack Developer',
        organization: 'Northstar Digital Systems',
        description:
          'Leading React and Laravel architecture for multi-tenant SaaS products and mentoring junior engineers.',
      },
      {
        id: 'crescent',
        period: '2022 — 2024',
        badge: 'Full-Time',
        title: 'Mobile & Backend Engineer',
        organization: 'Crescent App Studio',
        description:
          'Shipped cross-platform Flutter applications integrated with Firebase, Supabase, and PostgreSQL backends.',
      },
    ],
    education: [
      {
        id: 'bs-se',
        period: '2018 — 2022',
        title: 'BS Software Engineering',
        organization: 'CECOS University',
        description:
          'Focused on software architecture, distributed systems, relational database design, and human-computer interaction.',
      },
      {
        id: 'linux-foundation',
        period: '2023',
        title: 'Cloud & PostgreSQL Certification',
        organization: 'Linux Foundation Training',
        description:
          'Database performance tuning, indexing strategies, and containerized API deployment.',
      },
    ],
  },
};

export const CONTACT_CONTENT = {
  eyebrow: 'GET IN TOUCH',
  heading: 'Contact Me',
  cardTitle: 'Let’s build something together',
  cardDescription:
    'Available for full-stack web applications, mobile builds, and technical consulting. Reach out via the form or connect directly.',
  channels: [
    { id: 'email', label: 'Email', icon: 'mail', href: 'mailto:' },
    { id: 'linkedin', label: 'LinkedIn', icon: 'work', href: '#contact' },
    { id: 'github', label: 'GitHub', icon: 'code', href: '#contact' },
  ] satisfies ContactChannel[],
} as const;
