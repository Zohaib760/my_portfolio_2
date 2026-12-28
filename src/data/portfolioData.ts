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
  roleTitle: 'a Full Stack Software Developer.',
  eyebrow: 'WELCOME TO MY WORLD',
  heroSummary:
    'Software Developer at AptechSoft building production full-stack web platforms, cross-platform Flutter mobile apps, and business desktop software with clean architecture and modern UI/UX.',
  portraitSrc: '/images/zohaib_portrait_cutout.png',
  portraitAlt: 'Zohaib Jadoon — Full Stack Software Developer',
  cvFileName: 'Zohaib_Jadoon_CV.pdf',
  coreStack: ['Full Stack Web', 'Flutter', 'Desktop Apps', 'Figma UI/UX'],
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
    id: 'linkedin',
    label: 'LinkedIn',
    ariaLabel: 'LinkedIn profile',
    icon: 'work',
    href: 'https://www.linkedin.com/in/zohaib-jadoon-78715828a',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    ariaLabel: 'Chat on WhatsApp (+92 3489900477)',
    icon: 'chat',
    href: 'https://wa.me/923489900477',
  },
  {
    id: 'email',
    label: 'Email',
    ariaLabel: 'Send email to zohaibjadoon14@gmail.com',
    icon: 'mail',
    href: 'mailto:zohaibjadoon14@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    ariaLabel: 'GitHub profile',
    icon: 'code',
    href: 'https://github.com/Zohaib760',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT ME',
  heading: 'Who I Am',
  leadParagraph:
    'I am a Software Developer at AptechSoft Peshawar and a BS Software Engineering scholar at CECOS University Peshawar (3.80 CGPA). I specialize in delivering end-to-end software across web platforms, Google Play mobile applications, and enterprise desktop systems.',
  secondaryParagraph:
    'From live classroom quiz platforms and internal team collaboration portals to AI-powered learning systems, pharmaceutical distribution ERPs, and FBR tax data suites, I combine solid full-stack engineering with certified Flutter, Figma UI/UX, and Huawei Cloud expertise.',
  aiParagraph:
    'On the AI and backend engineering side, I design high-concurrency APIs with Python and FastAPI, orchestrating intelligent LangChain workflows and Retrieval-Augmented Generation (RAG) pipelines backed by vector embeddings and context-aware semantic retrieval.',
  devOpsParagraph:
    'To ship resilient software from development to production, I integrate modern DevOps practices—managing containerized builds, automated CI/CD delivery pipelines, cloud server provisioning, and release monitoring for smooth, reliable deployments.',
  stats: [
    {
      id: 'cgpa',
      value: '3.80 CGPA',
      description: 'BS Software Engineering — CECOS University Peshawar (2023–2027)',
      accent: true,
    },
    {
      id: 'aptechsoft-exp',
      value: '17+ Months',
      description: 'Software Developer & Mobile App Engineering at AptechSoft',
      accent: false,
    },
    {
      id: 'projects-count',
      value: '10+ Systems',
      description: 'Full Stack Web, Google Play Mobile & Enterprise Desktop Apps',
      accent: false,
    },
    {
      id: 'certifications-count',
      value: '4+ Certs',
      description: 'IBM, Skillshare/Coursera, IMSciences & Huawei Cloud Certified',
      accent: false,
    },
  ] satisfies StatItem[],
} as const;

export const SERVICES_CONTENT = {
  eyebrow: 'FEATURES',
  heading: 'What I Do',
  items: [
    {
      id: 'full-stack-web',
      icon: 'web',
      title: 'Full Stack Web Development',
      description:
        'Production web platforms, live real-time applications, collaboration portals, and scalable backend APIs built for speed and reliability.',
    },
    {
      id: 'mobile-app',
      icon: 'smartphone',
      title: 'Flutter Mobile App Development',
      description:
        'Cross-platform Android and iOS applications engineered in Flutter and Dart—from Play Store digital libraries to delivery and AI learning apps.',
    },
    {
      id: 'desktop-apps',
      icon: 'desktop_windows',
      title: 'Full Stack Desktop Applications',
      description:
        'Custom desktop ERP, inventory, content publishing, and FBR tax data management systems tailored for business operations.',
    },
    {
      id: 'ui-ux-figma',
      icon: 'design_services',
      title: 'UI/UX Design in Figma',
      description:
        'User-centered wireframes, interactive prototypes, and accessible design systems translated cleanly into responsive interfaces.',
    },
    {
      id: 'ai-edtech',
      icon: 'psychology',
      title: 'AI-Integrated Systems',
      description:
        'Intelligent LMS workflows, automated quiz generation, adaptive learning assistants, and data-driven dashboards.',
    },
    {
      id: 'cloud-backend',
      icon: 'cloud_done',
      title: 'Cloud & Database Architecture',
      description:
        'Relational database modeling, secure authentication, real-time sync, and cloud architecture backed by Huawei Cloud training.',
    },
  ] satisfies ServiceItem[],
} as const;

export const PORTFOLIO_FILTERS: ProjectFilterOption[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Full Stack Web' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'desktop', label: 'Desktop Apps' },
];

export const PORTFOLIO_CONTENT = {
  eyebrow: 'PRODUCTION WEB, MOBILE & DESKTOP SYSTEMS',
  heading: 'My Projects',
  projects: [
    {
      id: 'quizeora-web',
      category: 'web',
      categoryLabel: 'FULL STACK WEB PROJECT',
      title: 'Quizeora — Live Classroom Quiz Platform',
      description:
        'Real-time multiplayer quiz platform for creating and hosting live quizzes, generating questions with AI, and competing with players in real time.',
      highlights:
        'Built at AptechSoft featuring AI-assisted question generation, live multiplayer rooms, gamified leaderboards, and exam practice tracks.',
      image: '/images/project_quizeora_web.jpg',
      imageAlt: 'Quizeora live classroom quiz web platform',
      tags: ['Full Stack Web', 'Real-Time Quizzes', 'EdTech', 'AptechSoft'],
      liveHref: 'https://quizeora.aptechsoft.com/',
      liveLabel: 'Live Site',
    },
    {
      id: 'aptechsoft-web',
      category: 'web',
      categoryLabel: 'FULL STACK WEB PROJECT',
      title: 'AptechSoft — Digital Engineering Platform',
      description:
        'Official corporate web platform for AptechSoft showcasing custom web, mobile, and AI engineering services alongside online credential verification.',
      highlights:
        'Features responsive service architecture, portfolio showcases, client inquiry pipelines, and an integrated certificate verification portal.',
      image: '/images/project_aptechsoft_web.jpg',
      imageAlt: 'AptechSoft official corporate web platform',
      tags: ['Full Stack Web', 'Corporate Platform', 'Certificate Verification'],
      liveHref: 'https://www.aptechsoft.com/',
      liveLabel: 'Live Site',
    },
    {
      id: 'collab-aptechsoft',
      category: 'web',
      categoryLabel: 'FULL STACK WEB PROJECT',
      title: 'AptechSoft Collab — Team & Task Portal',
      description:
        'Full-stack team collaboration, performance analytics, and task management portal evaluating work progress, deadlines, and deliverable submission quality.',
      highlights:
        'Features workspace and channel management, on-time completion KPIs, 1-to-5 star deliverables quality scoring, and exportable team performance reports.',
      image: '/images/project_collab_web.jpg',
      imageAlt: 'AptechSoft Collab team communication and task management portal',
      tags: ['Full Stack Web', 'Team Collaboration', 'Task Management'],
      liveHref: 'https://collab.aptechsoft.com/',
      liveLabel: 'Live Site',
    },
    {
      id: 'ai-powered-lms-web',
      category: 'web',
      categoryLabel: 'FULL STACK WEB PROJECT • FYP',
      title: 'AI-Powered LMS — Web Platform (FYP)',
      description:
        'Final Year Project full-stack Learning Management System web portal powered by AI for automated quiz generation, lecture assistance, and student analytics.',
      highlights:
        'Integrates AI study assistance, instructor course builders, adaptive assessments, mastery tracking, and seamless synchronization with the mobile app.',
      image: '/images/project_ai_lms_web.jpg',
      imageAlt: 'AI-Powered Learning Management System web platform',
      tags: ['Full Stack Web', 'AI Integration', 'LMS', 'Final Year Project'],
      statusLabel: 'Final Year Project',
    },
    {
      id: 'kitab-kor-mobile',
      category: 'mobile',
      categoryLabel: 'FULL STACK MOBILE APP',
      title: 'Kitab Kor — Islamic Books & Media App',
      description:
        'Published Google Play mobile application providing a rich digital library of Pashto Islamic books, categorized chapters, and audio/video lectures.',
      highlights:
        'Live on Google Play Store with fast book indexing, offline reading support, multimedia lecture streaming, and real-time catalog updates from the admin suite.',
      image: '/images/project_kitab_kor_mobile.jpg',
      imageAlt: 'Kitab Kor mobile app on Google Play Store',
      tags: ['Flutter', 'Dart', 'Google Play', 'Full Stack Mobile'],
      liveHref:
        'https://play.google.com/store/apps/details?id=com.pashtobooks.pashtoislamicbooks&pcampaignid=web_share',
      liveLabel: 'Google Play',
    },
    {
      id: 'ai-powered-lms-mobile',
      category: 'mobile',
      categoryLabel: 'FULL STACK MOBILE APP • FYP',
      title: 'AI-Powered LMS — Mobile App (FYP)',
      description:
        'Cross-platform mobile learning companion for my Final Year Project, bringing AI tutoring, interactive quizzes, and course modules to students on the go.',
      highlights:
        'Engineered in Flutter with real-time progress sync to the web LMS, conversational AI concept explanations, and mobile-friendly practice assessments.',
      image: '/images/project_ai_lms_mobile.jpg',
      imageAlt: 'AI-Powered LMS Flutter mobile companion application',
      tags: ['Flutter', 'AI Tutor', 'Cross-Platform', 'Final Year Project'],
      statusLabel: 'Final Year Project',
    },
    {
      id: 'freshcart-mobile',
      category: 'mobile',
      categoryLabel: 'FULL STACK MOBILE APP',
      title: 'FreshCart — Online Grocery Shopping & Delivery',
      description:
        'Full-stack mobile grocery commerce and delivery application featuring category browsing, smart basket checkout, promotions, and live order tracking.',
      highlights:
        'Designed for fast daily grocery ordering with intuitive product search, real-time stock status, cart management, and step-by-step delivery status updates.',
      image: '/images/project_freshcart_mobile.jpg',
      imageAlt: 'FreshCart online grocery shopping and delivery mobile app',
      tags: ['Flutter', 'E-Commerce', 'Delivery Tracking', 'Full Stack'],
      statusLabel: 'Mobile Commerce',
    },
    {
      id: 'nextcare-pharmacy-desktop',
      category: 'desktop',
      categoryLabel: 'FULL STACK DESKTOP APP',
      title: 'NextCare Distributors (MedDist) — Pharmacy App',
      description:
        'Full-stack desktop pharmaceutical distribution ERP managing products, pharmacy customers, staff & bookers, sales vs. recovery, and expiry claims.',
      highlights:
        'Tracks daily invoiced sales, credit recovery, batch stock valuation, quotations, returns, near-expiry alerts (90-day watch), and low-stock reorders.',
      image: '/images/project_nextcare_desktop.jpg',
      imageAlt: 'NextCare Distributors pharmacy desktop ERP application',
      tags: ['Desktop App', 'Pharmacy ERP', 'Inventory & Billing', 'Full Stack'],
      statusLabel: 'Enterprise Desktop',
    },
    {
      id: 'kitab-kor-admin-desktop',
      category: 'desktop',
      categoryLabel: 'FULL STACK DESKTOP APP',
      title: 'Kitab Kor — Admin Desktop App',
      description:
        'Full-stack desktop Admin CMS for uploading complete PDF books, organizing categories, managing home promotional banners, and sending app announcements.',
      highlights:
        'Includes live reader-app sync status, multi-language catalog analytics (Pashto, Arabic, Urdu, English), draft review workflows, and push notifications.',
      image: '/images/project_kitab_kor_desktop.jpg',
      imageAlt: 'Kitab Kor Admin desktop content management application',
      tags: ['Desktop App', 'Admin CMS', 'Cloud Sync', 'Media Publishing'],
      statusLabel: 'Admin Desktop Suite',
    },
    {
      id: 'nazir-khan-fbr-desktop',
      category: 'desktop',
      categoryLabel: 'FULL STACK DESKTOP APP',
      title: 'Nazir Khan Associates — FBR Data Management App',
      description:
        'Custom full-stack desktop data management system for Nazir Khan Associates to organize taxpayer registries, FBR compliance records, and tax filings.',
      highlights:
        'Centralizes NTN/STRN client profiles, sales tax annexures, withholding statements, invoice reconciliation, and structured FBR return exports.',
      image: '/images/project_nazir_fbr_desktop.jpg',
      imageAlt: 'Nazir Khan Associates FBR tax data management desktop app',
      tags: ['Desktop App', 'FBR Tax Data', 'Records & Reporting', 'Full Stack'],
      statusLabel: 'Enterprise Desktop',
    },
  ] satisfies ProjectItem[],
} as const;

export const SKILLS_CONTENT = {
  eyebrow: 'TECHNICAL STACK',
  heading: 'Skills & Technologies',
  groups: [
    {
      id: 'web-development',
      title: 'Full Stack Web',
      skills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
    },
    {
      id: 'mobile-desktop',
      title: 'Mobile & Desktop',
      skills: ['Flutter', 'Dart', 'Desktop Apps', 'Cross-Platform UI'],
    },
    {
      id: 'backend-cloud',
      title: 'AI, Backend & DevOps',
      skills: ['Python', 'FastAPI', 'LangChain', 'RAG', 'Huawei Cloud', 'DevOps'],
    },
    {
      id: 'design-tools',
      title: 'UI/UX & Workflow',
      skills: ['Figma UI/UX', 'Prototyping', 'Git & GitHub', 'AI Integration'],
    },
  ] satisfies SkillGroup[],
} as const;

export const RESUME_CONTENT: {
  eyebrow: string;
  heading: string;
  tabs: { id: ResumeTabId; label: string }[];
  entries: Record<ResumeTabId, ResumeEntry[]>;
} = {
  eyebrow: 'EXPERIENCE, EDUCATION & CERTIFICATIONS',
  heading: 'My Resume',
  tabs: [
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Training & Certifications' },
  ],
  entries: {
    experience: [
      {
        id: 'aptechsoft-developer',
        period: '11 MONTHS — PRESENT',
        badge: 'Part-Time • Continuing',
        title: 'Software Developer',
        organization: 'AptechSoft — Peshawar',
        description:
          'Developing and maintaining production full-stack web platforms (including Quizeora, AptechSoft Collab, and corporate web systems), cross-platform mobile applications, and desktop business solutions.',
      },
      {
        id: 'aptechsoft-internship',
        period: '6 MONTHS INTERNSHIP',
        badge: 'Verified Certificate',
        title: 'Mobile App Developer Intern',
        organization: 'AptechSoft — Peshawar',
        description:
          'Completed an intensive 6-month mobile application development internship building cross-platform Flutter apps, integrating RESTful backends, and shipping polished user interfaces.',
        credentialHref: 'https://www.aptechsoft.com/verify-certificate?search=INT-2025-004',
        credentialLabel: 'Verify Certificate (INT-2025-004)',
      },
    ],
    education: [
      {
        id: 'bs-se-cecos',
        period: '2023 — 2027',
        badge: 'CGPA: 3.80',
        title: 'BS Software Engineering',
        organization: 'CECOS University — Peshawar',
        description:
          'Undergraduate scholar maintaining a 3.80 CGPA with focus on software architecture, full-stack web & mobile engineering, database systems, and building an AI-Powered LMS (Web & Mobile) as Final Year Project.',
      },
    ],
    certifications: [
      {
        id: 'ibm-flutter',
        period: 'SPECIALIZATION',
        badge: 'IBM • Coursera',
        title: 'Flutter App Development Specialization',
        organization: 'IBM',
        description:
          'Comprehensive specialization covering Flutter widget architecture, Dart programming, state management, cross-platform mobile UI, and backend API integration.',
        credentialHref:
          'https://www.coursera.org/account/accomplishments/specialization/SZ5C7V1LD0LK',
        credentialLabel: 'View Coursera Certificate',
      },
      {
        id: 'figma-uiux',
        period: 'SPECIALIZATION',
        badge: 'Skillshare • Coursera',
        title: 'Figma UI/UX Design Essentials Specialization',
        organization: 'Skillshare (via Coursera)',
        description:
          'Mastered user interface design fundamentals, user flows, wireframing, interactive prototyping, and reusable component design systems in Figma.',
        credentialHref:
          'https://www.coursera.org/account/accomplishments/specialization/QGZ3LF5W8BFT',
        credentialLabel: 'View Coursera Certificate',
      },
      {
        id: 'imsciences-fullstack',
        period: '3 MONTHS TRAINING',
        badge: '3 Months',
        title: 'Full Stack Web Development',
        organization: 'IMSciences — Peshawar',
        description:
          'Hands-on 3-month training program covering modern frontend interfaces, server-side web architecture, relational databases, and full-stack deployment.',
      },
      {
        id: 'huawei-cloud-corvit',
        period: '3 MONTHS TRAINING',
        badge: '3 Months',
        title: 'Huawei Cloud Solution Architect',
        organization: 'Corvit Systems — Peshawar',
        description:
          'Practical 3-month cloud architecture training focused on Huawei Cloud compute, networking, storage, security, and scalable cloud deployment topologies.',
      },
    ],
  },
};

export const CONTACT_CONTENT = {
  eyebrow: 'GET IN TOUCH',
  heading: 'Contact Me',
  cardTitle: 'Let’s build something impactful',
  cardDescription:
    'Available for full-stack web platforms, Flutter mobile apps, and custom desktop software. Connect with me directly through any channel below.',
  channels: [
    {
      id: 'email',
      label: 'Email',
      value: 'zohaibjadoon14@gmail.com',
      icon: 'mail',
      href: 'mailto:zohaibjadoon14@gmail.com',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: '+92 3489900477',
      icon: 'chat',
      href: 'https://wa.me/923489900477',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/zohaib-jadoon-78715828a',
      icon: 'work',
      href: 'https://www.linkedin.com/in/zohaib-jadoon-78715828a',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/Zohaib760',
      icon: 'code',
      href: 'https://github.com/Zohaib760',
    },
  ] satisfies ContactChannel[],
} as const;
