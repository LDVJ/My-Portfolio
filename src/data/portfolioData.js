export const PERSONAL_INFO = {
  name: 'Jyotirmay Verma',
  label: '< Python Backend Developer | AI Integration | QA Automation />',
  location: 'Ghaziabad, India',
  phone: '+91 8287500845',
  phoneHref: 'tel:+918287500845',
  email: 'vermajyotirmay54@gmail.com',
  emailHref: 'mailto:vermajyotirmay54@gmail.com',
  github: 'https://github.com/LDVJ',
  linkedin: 'https://www.linkedin.com/in/jyotirmay-verma-7453392a7/',
  heroDescription:
    'Python backend developer with 1.8 years of QA engineering experience across FinTech, IoT, and SaaS products. I build async FastAPI REST APIs, RBAC auth systems, and grounded LLM integrations backed by production-grade testing.',
  aboutSummary:
    'Python backend developer with 1.8 years of QA engineering experience across FinTech, IoT and SaaS products. Builds REST APIs with FastAPI (async and sync), PostgreSQL, JWT and OAuth2 authentication, role-based access control and Docker. Integrates LLM APIs with grounded, structured responses. Tests backend systems with Python, pytest and Postman and traces defects to the root cause. Built three projects: a full-stack ordering platform, a multi-tenant AI chat backend and a social media API.',
  typingPhrases: [
    'FastAPI Engineer',
    'REST API Architect',
    'AI Integration Builder',
    'QA Automation Engineer',
  ],
  orbitText: 'OPEN TO OPPORTUNITIES · PYTHON BACKEND · FASTAPI · AI INTEGRATION · ',
  profileImage: '/images/jyotirmay-hero.png',
};

export const SKILL_TIERS = [
  {
    tier: 'Strong',
    items: [
      'Python',
      'FastAPI (async & sync)',
      'SQLAlchemy (async & sync)',
      'Pydantic',
      'PostgreSQL',
      'REST API Design',
      'JWT',
      'OAuth2',
      'RBAC',
      'API Testing',
      'Postman',
      'Regression & E2E Testing',
    ],
  },
  {
    tier: 'Working',
    items: [
      'Alembic Migrations',
      'Docker',
      'Git',
      'GitHub',
      'Linux',
      'SQL',
      'pytest',
      'requests',
      'LLM APIs (Gemini, OpenAI-compatible)',
      'Structured JSON Output',
      'Prompt Design',
      'React',
      'JavaScript',
      'HTML',
      'CSS',
      'Render',
    ],
  },
  {
    tier: 'Learning',
    items: [
      'pgvector',
      'RAG Pipelines',
      'Vector Embeddings',
      'Bash Scripting',
      'PyTorch',
    ],
  },
];

export const EXPERIENCE = {
  role: 'QA Engineer | Python Engineer',
  company: '75Way Technologies',
  location: 'Mohali, Punjab',
  period: 'Apr 2024 – Dec 2025',
  summary:
    'Tested and coordinated QA across seven client projects at the same time: REST APIs, web and mobile apps, IoT, FinTech and AI-powered products.',
  responsibilities: [
    'Validated REST endpoints, request and response schemas, database operations and edge cases using Python scripts and Postman.',
    'Tested third-party API integrations covering authentication flows, data processing and business logic.',
    'Worked with developers to reproduce backend failures, find root causes and verify fixes before production releases.',
    'Wrote test cases, ran regression and end-to-end cycles, reported defects with clear steps to reproduce and resolved client tickets.',
  ],
  testedProjects: [
    {
      name: 'FinTech Platform',
      domain: 'International Fund Transfer',
      details:
        'API and business-rule testing of fund transfer and currency conversion; verified calculations, API responses, transaction data, and negative edge cases.',
    },
    {
      name: 'Fleet Management',
      domain: 'IoT',
      details:
        'Integration testing of device connectivity and command handling; response latency and failure-scenario testing; fuel consumption, idling, and RBAC validation.',
    },
    {
      name: 'Tap2Dine',
      domain: 'Restaurant Ordering App',
      details:
        'Functional and role-permission testing of admin panels across three admin levels (Delta, Restaurant, Branch) alongside order data validation.',
    },
    {
      name: 'Middle Cart',
      domain: 'Delivery Ordering App',
      details:
        'Functional and edge-case testing of order matching between users and nearest drivers, including multiple orders from the same pickup location.',
    },
    {
      name: 'Street Smart',
      domain: 'Job Platform',
      details:
        'Functional testing of job listings, application tracking and AI-assisted resume features; resolved client tickets.',
    },
    {
      name: 'Tageto',
      domain: 'Tennis Machine Control App',
      details: 'Mobile testing across devices for functionality and response.',
    },
    {
      name: 'Inovico & Dor',
      domain: 'Web Apps',
      details:
        'Daily UI and cross-browser review of an animation-based website; real-time functional testing of a live-audience word-display app.',
    },
  ],
};

export const EDUCATION = {
  degree: 'B.Tech, Computer Science and Engineering',
  period: '2020 – 2024',
  institution: 'Jaypee University of Information Technology, Waknaghat',
  score: 'CGPA 7.5',
  additional: 'Software Engineering with AI program (in progress)',
};

export const PROJECTS = [
  {
    id: 'campusbite',
    title: 'CampusBite: Restaurant Ordering & Delivery Platform',
    period: 'Nov 2026',
    image: null,
    imageAlt: 'CampusBite platform overview',
    badge: 'Full-Stack · FinTech / Ordering',
    description:
      'Full-stack platform where customers order food, restaurant owners manage menus and orders, and delivery partners deliver them.',
    highlights: [
      'Solved multi-role data access with RBAC on async REST routes using OAuth2 password flow and Bearer JWT.',
      'Modelled order lifecycle (placed, cancelled, delivered, returned), payment ledger, and returns in PostgreSQL via Alembic migrations.',
      'Added Gemini API order insights with totals computed deterministically in Python and SQL.',
      'Built owner SQL analytics dashboard, polling-based order tracking, React Router UI, and Docker setup.',
    ],
    tech: [
      'React',
      'FastAPI (async)',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'OAuth2',
      'JWT',
      'Docker',
      'Gemini API',
    ],
    links: [
      {
        label: 'GitHub Repo',
        href: 'https://github.com/LDVJ/Restaurant-Ordering-Delivery-Platform',
        icon: 'github',
      },
    ],
  },
  {
    id: 'ai-receptionist',
    title: 'AI Receptionist: Hotel Guest Chat System',
    period: 'Jun 2026 – Present',
    image: '/images/logo.png',
    imageAlt: 'AI Receptionist project screenshot',
    badge: 'Multi-Tenant AI · SaaS',
    description:
      "Multi-tenant chat backend that answers hotel guest questions strictly from each hotel's own FAQ data.",
    highlights: [
      'Prevented hallucinations by grounding replies in hotel FAQ data with forced structured JSON output, admin logging, and safe fallback.',
      'Designed multi-tenant relational models isolating each hotel’s FAQ and guest data.',
      'Built JWT-protected admin endpoints for FAQ management with Alembic migrations and live Render deployment.',
    ],
    tech: [
      'FastAPI',
      'async SQLAlchemy',
      'PostgreSQL (Neon)',
      'Alembic',
      'Gemini API',
      'JWT',
      'Render',
    ],
    links: [
      {
        label: 'Live App',
        href: 'https://ai-receptionist-frontend-f3eg.onrender.com',
        icon: 'external',
      },
      {
        label: 'API Docs',
        href: 'https://ai-receptionist-6we2.onrender.com/docs',
        icon: 'docs',
      },
    ],
  },
  {
    id: 'socially',
    title: 'Socially: Social Media Backend API',
    period: 'Jan 2026 – Present',
    image: '/images/socially.png',
    imageBg: 'light',
    imageAlt: 'Socially API project screenshot',
    badge: 'Backend API · Social',
    description:
      'REST API for a social platform supporting posts, likes, and directional follow / follow-back relationships.',
    highlights: [
      'Solved directional follow and follow-back logic using directed relationship modelling in PostgreSQL.',
      'Implemented OAuth2 authentication with secure password hashing and protected routes.',
      'Containerised with Docker, managed schema versions via Alembic, and deployed on Render.',
    ],
    tech: [
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'OAuth2',
      'Docker',
      'Render',
    ],
    links: [
      {
        label: 'API Docs',
        href: 'https://socially-hym9.onrender.com/docs',
        icon: 'docs',
      },
    ],
  },
];
