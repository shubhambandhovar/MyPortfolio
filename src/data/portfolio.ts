/**
 * Canonical portfolio data for Shubham Shrivastava.
 * Grounded in verified education, training history, repository codebases, confirmed certificates,
 * and clearly labeled project planning documentation.
 */

import {
  PROJECT_FILTER_CATEGORIES,
  additionalProjects,
} from './additionalProjects';
import {
  COURSE_DOMAINS,
  SEMESTER_LIST,
  academicOverviewStats,
  coursework,
  getCourseTitlesByCodes,
  getCoursesByDomain,
  getCoursesBySemester,
  type CourseDomain,
  type CourseFilterDomain,
  type CourseRecord,
  type SemesterNumber,
} from './coursework';
import {
  CREDENTIAL_CATEGORIES,
  VOLUNTEERING_HOURS,
  certifications,
  getCredentialValidity,
  researchPapers,
  type Certification,
  type CredentialCategory,
  type ResearchPaper,
} from './credentials';
import { PROJECT_LINKS } from './projectLinks';
import {
  defaultResumeRole,
  formatResumeCertification,
  getResumeVariant,
  normalizeAsciiHyphens,
  resumeContact,
  resumeEducation,
  resumeResearch,
  resumeVariants,
  type ResumeRoleId,
  type ResumeVariant,
} from './resumes';

export {
  COURSE_DOMAINS,
  CREDENTIAL_CATEGORIES,
  PROJECT_FILTER_CATEGORIES,
  PROJECT_LINKS,
  SEMESTER_LIST,
  VOLUNTEERING_HOURS,
  academicOverviewStats,
  additionalProjects,
  certifications,
  coursework,
  defaultResumeRole,
  formatResumeCertification,
  getCourseTitlesByCodes,
  getCoursesByDomain,
  getCoursesBySemester,
  getCredentialValidity,
  getResumeVariant,
  normalizeAsciiHyphens,
  researchPapers,
  resumeContact,
  resumeEducation,
  resumeResearch,
  resumeVariants,
  type Certification,
  type CourseDomain,
  type CourseFilterDomain,
  type CourseRecord,
  type CredentialCategory,
  type ResearchPaper,
  type ResumeRoleId,
  type ResumeVariant,
  type SemesterNumber,
};

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Shubham Shrivastava',
  displayName: 'Shubham Shrivastava',
  firstName: 'SHUBHAM',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A SHUBHAM ORIGINAL',
  role: 'Software Development • AI / ML • Data • Product',
  tagline: ['Building Software', 'Exploring AI', 'Solving Real Problems'],
  secondaryTagline: 'Software Development • AI/ML • Data Analytics • Product Thinking',
  oneLiner: 'From code to intelligence, data to decisions, and ideas to products.',
  intro:
    "I'm Shubham Shrivastava, a Computer Science and Engineering graduate from Lovely Professional University with interests in software engineering, artificial intelligence, data analytics, system design, and product development.",
  aboutStory: [
    'My projects explore real-time collaborative systems, intelligent healthcare platforms, developer productivity applications, digital software solutions, and AI-powered human assistance.',
    'Through these projects, I apply technical knowledge, analytical thinking, requirement analysis, and product-oriented problem-solving to design practical digital experiences.',
    'I am continuously expanding my capabilities in full-stack development, artificial intelligence, machine learning, large language models, system architecture, data analytics, and product management.',
  ],
  location: 'India',
  phone: '+91 7354255105',
  email: 'shubhambandhovar@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/shubham-shrivastava15/',
    github: 'https://github.com/shubhambandhovar',
    leetcode: 'https://leetcode.com/u/mr_shubham_shrivastava/',
    geeksforgeeks: 'https://www.geeksforgeeks.org/profile/shubhambandhovar',
    codechef: 'https://www.codechef.com/users/bandhovar',
    codeforces: 'https://codeforces.com/profile/shubhambandhovar',
  },
  resumePdf: '/assets/Shubham_Shrivastava_Software_Development_Engineer.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Shubham Shrivastava',
  },
  interests: [
    'Software & Full-Stack Engineering',
    'Applied AI & LLMs',
    'Data Analytics',
    'System Design',
    'Product Management',
  ],
};

export const education = [
  {
    school: 'Lovely Professional University (LPU)',
    place: 'India',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    period: '2022 - 2026',
    score: 'CGPA: 7.39/10',
  },
  {
    school: 'Class XII (Senior Secondary)',
    place: 'MP Board · Physics, Chemistry and Mathematics (PCM)',
    degree: 'MP Board | Physics, Chemistry and Mathematics (PCM)',
    period: '2020 - 2021',
    score: '65%',
  },
  {
    school: 'Class X (Matriculation)',
    place: 'CBSE Board',
    degree: 'CBSE Board',
    period: '2017 - 2018',
    score: '50.2%',
  },
];

export const trainingHistory = [
  {
    org: 'CipherSchools',
    title: 'MERN Stack Development Training',
    place: 'Certificate ID: CS2025-14273',
    period: 'July 2025',
    points: [
      'Completed hands-on full-stack training building dynamic web applications with MongoDB, Express.js, React.js, and Node.js.',
      'Developed responsive interfaces, RESTful APIs, authentication flows, and deployment-ready project structures.',
    ],
  },
  {
    org: 'CipherSchools',
    title: 'Data Structures & Algorithms Training',
    place: 'Certificate ID: CS2024-10759',
    period: 'January – February 2025',
    points: [
      'Completed intensive training in core Data Structures and Algorithms, recursion, dynamic programming, and algorithmic problem-solving patterns.',
    ],
  },
  {
    org: 'Lovely Professional University & iamneo',
    title: 'OOP & Data Structures Coursework Trainings (72 Hours Each)',
    place: 'Academic Certification',
    period: 'July – November 2023 (Issued Jan 2024)',
    points: [
      'Completed structured 72-hour programmes in Object-Oriented Programming (CSE202) and Data Structures & Algorithms (CSE205).',
    ],
  },
];

export type Metric = { value: string; label: string };

export type ProjectModule = {
  name: string;
  tag?: string;
  summary: string;
  items: string[];
};

export type ProjectGroup = {
  title: string;
  items: string[];
};

export type ProjectFilterCategory =
  | 'All Projects'
  | 'More Projects'
  | 'Featured'
  | 'Software Development'
  | 'Web Development'
  | 'AI / Machine Learning'
  | 'Data Analytics'
  | 'Business Intelligence'
  | 'Foundational Projects';

export type Project = {
  id: string;
  displayOrder: number;
  featured?: boolean;
  showInResume?: boolean;
  resumeRoleEligibility?: ResumeRoleId[];
  filterCategories?: ProjectFilterCategory[];
  sourceStatus?: 'Public Repository' | 'Private Repository' | 'Concept / In Planning';
  screenshots?: { src: string; caption: string }[];
  limitations?: string[];
  title: string;
  shortTitle?: string;
  subtitle: string;
  tagline?: string;
  year: string;
  duration?: string;
  projectType: string;
  status: string;
  isLatest?: boolean;
  genre: string;
  categories: string[];
  logline: string;
  overview: string;
  problemStatement: string[];
  solution: string;
  stack: string[];
  implementedTechnologies?: string[];
  proposedTechnologies?: string[];
  build: string[];
  features: string[];
  plannedCapabilities?: string[];
  modules?: ProjectModule[];
  architecture?: {
    label: string;
    note?: string;
    components: string[];
  };
  technicalHighlights?: string[];
  aiCapabilities?: ProjectGroup[];
  ecosystem?: ProjectGroup[];
  conceptualDataModel?: ProjectGroup[];
  workflows?: { title: string; steps: string[] };
  safetyAndTrust?: string[];
  productAnalysis?: string[];
  analyticsMetrics?: ProjectGroup[];
  roadmap?: ProjectGroup[];
  demonstratedSkills: string[];
  futureScope?: string[];
  metrics: Metric[];
  proofPoints?: Metric[];
  /** Omit when a public repository does not exist yet — never link to a 404 or unrelated repo. */
  github?: string;
  liveUrl?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants' | 'boost' | 'helpora';
};

export const projects: Project[] = [
  {
    id: 'helpora',
    displayOrder: 1,
    title: 'Helpora',
    subtitle: 'On-Demand Human Assistance & Safety Platform',
    tagline: 'Whenever You Need Someone.',
    year: 'Dec 2026 - Present',
    duration: 'Dec 2026 - Present',
    projectType: 'AI-Powered Service Marketplace',
    status: 'In Planning & System Design',
    isLatest: true,
    genre: 'Artificial Intelligence • Mobility • Safety • System Design • Product Innovation',
    categories: ['Artificial Intelligence', 'Mobility', 'Safety', 'System Design', 'Product Innovation'],
    logline:
      'Whenever You Need Someone. — An AI-powered, safety-first human assistance platform concept connecting individuals needing immediate or scheduled help with verified drivers, personal helpers, and service partners.',
    overview:
      'Helpora is a proposed on-demand human assistance ecosystem built around the philosophy "Someone needs help. Someone needs work. We connect them." Across Web, Android, and iOS targets, it addresses unsafe driving situations (such as returning home safely with your own vehicle), everyday errands, pickup/drop, event help, and physical assistance through AI task interpretation, location-based matching, safety controls, and transparent booking workflows.',
    problemStatement: [
      'Unsafe Driving & Mobility: Individuals traveling with personal vehicles may become unable to drive safely due to alcohol, fatigue, sudden non-emergency illness, or minor injury—where conventional ride-hailing leaves the personal vehicle behind.',
      'Fragmented Everyday Assistance: Errands, grocery runs, document collection, forgotten belongings, event prep, and small moving tasks are scattered across disconnected channels.',
      'Trust & Safety Barriers: Engaging unfamiliar helpers raises concerns around identity verification, accountability, pricing clarity, and live safety monitoring.',
      'Flexible Earning Access: Skilled local helpers and licensed drivers often lack structured, trusted platforms for flexible work.',
    ],
    solution:
      'A centralized, safety-first service marketplace concept where customers describe tasks via text, voice, or predefined modules, an AI concierge interprets requirements and runs safety checks, and an intelligent matching engine pairs verified nearby partners with transparent pricing, OTP verification, live tracking, and SOS protections.',
    stack: [
      'Proposed: React / Next.js / React Native',
      'Proposed: Node.js / FastAPI',
      'Proposed: MongoDB / PostgreSQL / Redis',
      'Proposed: Socket.IO',
      'Proposed: LLM & NLP',
      'Proposed: Google Maps & Geospatial',
      'Proposed: Razorpay / Stripe',
      'Proposed: Docker & Nginx',
    ],
    proposedTechnologies: [
      'JavaScript / TypeScript / Python',
      'React.js / Next.js / React Native / Tailwind CSS / Shadcn UI / Redux Toolkit',
      'Node.js / Express.js / FastAPI / Socket.IO',
      'MongoDB / PostgreSQL / Redis / Cloud Object Storage / Geospatial Indexing',
      'NLP / Gemini or OpenAI API / Scikit-learn / Pandas / NumPy',
      'Google Maps API / Geolocation / Route Optimization',
      'Razorpay / Stripe / Webhooks',
      'JWT / OAuth 2.0 / RBAC / OTP Verification / Audit Logging',
      'Docker / Docker Compose / Nginx / CI/CD',
    ],
    build: [
      'Identified transportation safety gaps (Safe Return Home with personal vehicle) and fragmented everyday assistance needs.',
      'Defined the product concept, value proposition, target customer/partner segments, and 6 specialized service modules plus AI Concierge and Partner ecosystem.',
      'Designed the proposed 17-step end-to-end booking workflow, conceptual 30+ entity data model, and modular monolith system architecture.',
      'Defined safety, verification, and responsible AI guardrails (AI cannot bypass verification, authorize payments, or auto-confirm bookings), alongside proposed product/operational/marketplace KPIs and a 4-phase roadmap.',
    ],
    features: [
      'Proposed: Helpora Safe (Safe Return Home) — one-tap verified driver + vehicle relocation, OTP, live GPS, trusted contacts & SOS',
      'Proposed: Helpora AI Concierge — natural-language request parsing, safety checks, complexity estimation & explicit booking confirmation',
      'Proposed: Unified marketplace spanning Drive, Assist (errands), Go (pickup/drop), Events & Move modules',
      'Proposed: Intelligent location-based partner matching, transparent pricing & two-way verification/ratings',
      'Proposed: Dedicated Customer, Service Partner, Admin & future Corporate Business portals',
    ],
    modules: [
      {
        name: 'Helpora Safe — Safe Return Home',
        tag: 'Flagship Safety Concept',
        summary: 'Verified personal driver assignment & vehicle relocation when users cannot safely drive home.',
        items: [
          'One-tap safe return booking & transparent pricing',
          'Verified, licensed driver assignment & vehicle relocation (distinct rules for motorcycles)',
          'Real-time GPS tracking, ETA & trusted contact sharing',
          'OTP service verification, SOS button & emergency contact integration (medical emergencies routed to emergency services)',
        ],
      },
      {
        name: 'Helpora Drive — Personal Drivers',
        tag: 'Mobility',
        summary: 'Flexible personal driver bookings for city, outstation, airport, and servicing trips.',
        items: ['Instant, hourly, full-day & scheduled drivers', 'Outstation & airport assistance', 'Vehicle servicing pickup/drop & relocation'],
      },
      {
        name: 'Helpora Assist — Personal Helpers',
        tag: 'Errands',
        summary: 'Everyday errands and multi-stop personal/family support.',
        items: ['Grocery & gift shopping', 'Document collection & household organization', 'Multiple errands in one booking & family assistance'],
      },
      {
        name: 'Helpora Go — Pickup & Drop',
        tag: 'Logistics',
        summary: 'Local parcel, document, and forgotten-belongings delivery.',
        items: ['Documents, parcels & forgotten items', 'Multi-stop pickup/drop & route optimization', 'Distance-based pricing & proof of delivery'],
      },
      {
        name: 'Helpora Events & Move',
        tag: 'Specialized Help',
        summary: 'Event support teams and small-scale physical relocation assistance.',
        items: ['Event prep, serving, guest & cleanup helpers (multi-helper bookings)', 'Furniture shifting, packing, luggage & small moving (with weight/safety limits)'],
      },
      {
        name: 'Helpora AI & Partner Ecosystem',
        tag: 'AI + Supply',
        summary: 'Conversational task concierge paired with a verified partner operations portal.',
        items: [
          'Natural-language booking parsing & clarifying questions',
          'Partner KYC, driving licence & background verification workflows',
          'Availability, task acceptance, navigation, earnings & payouts',
        ],
      },
    ],
    aiCapabilities: [
      {
        title: 'NLP & Conversational LLM Concierge (Proposed)',
        items: [
          'Intent recognition, task classification & structured entity extraction',
          'Voice-to-text & multilingual request interpretation',
          'Ambiguity clarification & explicit user booking confirmation',
        ],
      },
      {
        title: 'Matching, Forecasting & Risk (Proposed)',
        items: [
          'Multi-factor matching: proximity, skills, verification status, ETA, availability & history',
          'Demand forecasting, peak-hour & geographic heatmap analytics',
          'Fraud & suspicious booking detection with human escalation',
        ],
      },
      {
        title: 'Responsible AI Guardrails (Design Requirement)',
        items: [
          'AI never independently authorizes payments or confirms bookings without explicit user approval',
          'AI cannot bypass partner verification, override safety rules, or accept restricted/dangerous tasks',
          'High-risk or emergency requests are rejected or escalated to appropriate human/emergency channels',
        ],
      },
    ],
    ecosystem: [
      {
        title: 'Customer Application (Proposed)',
        items: ['Auth & profiles', 'AI concierge & service discovery', 'Instant/scheduled bookings & GPS tracking', 'In-app chat, payments, invoices, ratings & SOS controls'],
      },
      {
        title: 'Service Partner App (Proposed)',
        items: ['Registration, KYC & licence verification', 'Availability & task acceptance', 'Navigation, OTP start/end verification', 'Earnings, payouts, analytics & safety reporting'],
      },
      {
        title: 'Admin & Future Business Dashboards (Proposed)',
        items: ['Partner verification, pricing rules & dispute/incident management', 'Fraud monitoring, RBAC & audit logs', 'Future corporate accounts, bulk bookings & consolidated invoicing'],
      },
    ],
    architecture: {
      label: 'Proposed System Architecture (Modular Monolith → Future Services)',
      note: 'Conceptual architecture only — designed for maintainability first, with clear module boundaries that can split into services later. Not yet deployed.',
      components: [
        'Client Layer: Customer Web/Mobile, Partner App, Admin Dashboard',
        'Gateway & Security: API Gateway, Auth/RBAC, Rate Limiting & Audit Logs',
        'Intelligence & Matching: AI Concierge, Matching Engine, Pricing Engine, Safety & Risk Module',
        'Core Operations: Booking State Manager, Geolocation/Tracking, Payments & Payouts, Notifications & Chat',
        'Data & Async Layer: Primary DB, Geospatial Indexing, Redis Cache & Background Job Queue',
      ],
    },
    conceptualDataModel: [
      {
        title: 'Identity & Verification',
        items: ['Users', 'User Profiles', 'Emergency Contacts', 'Service Partners', 'Partner Documents', 'Verification Records', 'Partner Skills', 'Partner Availability'],
      },
      {
        title: 'Services, AI & Bookings',
        items: ['Service Categories', 'Services', 'Custom Task Requests', 'AI Conversations', 'Bookings', 'Booking Assignments', 'Booking Status History', 'Location & Trip Records'],
      },
      {
        title: 'Finance, Trust & Governance',
        items: ['Pricing Rules', 'Payments', 'Transactions', 'Partner Earnings', 'Payouts', 'Refunds', 'Invoices', 'Notifications', 'Messages', 'Ratings & Reviews', 'Safety Incidents', 'Disputes & Support Tickets', 'Audit Logs'],
      },
    ],
    workflows: {
      title: 'Proposed 17-Step Booking & Fulfillment Workflow',
      steps: [
        '1. Customer opens Helpora → 2. Selects service or describes need → 3. AI interprets request → 4. Eligibility & safety checks run',
        '5. Pricing engine estimates cost → 6. Matching engine finds verified nearby partners → 7. Customer explicitly confirms booking',
        '8. Partner accepts → 9. Customer receives partner details & ETA → 10. Real-time tracking activates → 11. OTP verification starts service',
        '12. Partner completes task → 13. Completion verified → 14. Payment finalized → 15. Invoice generated → 16. Two-way ratings → 17. Audit & operational records updated',
      ],
    },
    safetyAndTrust: [
      'Identity, driving licence, background & service-specific qualification verification (no regulatory/insurance approvals claimed)',
      'OTP start/completion verification, live GPS tracking & trusted-contact trip sharing',
      'SOS button, emergency contact integration & human escalation for incidents/disputes',
      'Restricted-task detection, fraud monitoring, transparent pricing & full booking audit trails',
    ],
    productAnalysis: [
      'Problem discovery, customer segmentation & multi-persona journey mapping (Customer, Partner, Admin)',
      'Functional & non-functional requirement specification across 6 core service verticals',
      'Supply-and-demand marketplace modeling, operational risk analysis & MVP prioritization',
      'Phased product roadmapping balancing safety guardrails with flexible local earning opportunities',
    ],
    analyticsMetrics: [
      {
        title: 'Product & Retention KPIs (Planned)',
        items: ['Booking conversion rate', 'Cancellation rate', 'Customer retention rate', 'Repeat booking rate', 'Customer satisfaction'],
      },
      {
        title: 'Operational KPIs (Planned)',
        items: ['Average partner response time', 'Average arrival time', 'Service completion time', 'Partner utilization', 'Geographic demand & peak periods'],
      },
      {
        title: 'Marketplace & Safety KPIs (Planned)',
        items: ['Total & completed bookings', 'Average booking value & GMV', 'CAC & LTV concepts', 'Safety incident rate', 'Refund & dispute rates'],
      },
    ],
    roadmap: [
      {
        title: 'Phase 1 — MVP & Controlled Pilot (Proposed)',
        items: ['Auth & partner verification', 'Safe, Drive, Assist, Go, Events & Move modules', 'Basic AI booking, GPS tracking, payments, ratings, admin & essential safety'],
      },
      {
        title: 'Phase 2 — Operational Enhancements (Proposed)',
        items: ['Advanced AI concierge', 'Enhanced partner matching', 'Multi-task & multi-helper bookings', 'Scheduled/recurring assistance & family accounts'],
      },
      {
        title: 'Phase 3 — Intelligent Ecosystem (Proposed)',
        items: ['Predictive demand forecasting', 'Recommendation systems', 'Corporate assistance workflows', 'Automated ops & advanced fraud monitoring'],
      },
      {
        title: 'Phase 4 — Future Scalability (Proposed)',
        items: ['Multi-region architecture', 'Regional language support', 'Scalable infrastructure & internationalization readiness'],
      },
    ],
    demonstratedSkills: [
      'System Design & Modular Architecture (Planning)',
      'AI Product & Responsible AI Design',
      'Product Discovery & MVP Roadmapping',
      'Business & Workflow Modeling',
      'Marketplace KPI & Analytics Definition',
      'Safety & Risk Framework Design',
    ],
    futureScope: [
      'Intended social impact: encourage safer personal mobility decisions, improve access to trusted assistance, and create flexible local earning opportunities.',
      'Next steps: technical prototyping of the booking state machine, geospatial matching service, and conversational requirement parser.',
    ],
    metrics: [],
    proofPoints: [
      { value: 'Planning', label: 'System design & product architecture' },
      { value: '6 Modules', label: 'Safe, Drive, Assist, Go, Events & Move' },
      { value: 'AI + Safety', label: 'NLP concierge & responsible AI rules' },
      { value: '4 Phases', label: 'MVP-to-scale conceptual roadmap' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'helpora',
  },
  {
    id: 'bandhovar-tech',
    displayOrder: 2,
    title: 'Bandhovar Tech',
    subtitle: 'Software Solutions & Digital Services Platform',
    tagline: 'Digital Software Solutions',
    year: 'Oct 2026 - Nov 2026',
    duration: 'Oct 2026 - Nov 2026',
    projectType: 'Professional Software Solutions Website',
    status: 'Web Platform Project',
    genre: 'Web Development • Software Solutions • Digital Product Design',
    categories: ['Web Development', 'Software Solutions', 'Digital Product Design'],
    logline:
      'A professional software solutions platform designed to showcase website development, mobile application development, custom software solutions, and business process digitization services through a modern digital experience.',
    overview:
      'Bandhovar Tech focuses on designing a structured web platform that communicates software engineering capabilities, technology services, and business-oriented digital workflows. The project examines how clear service information architecture, responsive UI, and structured inquiry portals improve technical service presentation.',
    problemStatement: [
      'Difficulty presenting technical software services clearly to non-technical stakeholders.',
      'Poorly structured digital service descriptions and fragmented inquiry journeys.',
      'Limited accessibility and responsiveness across mobile and desktop viewports.',
      'Inefficient communication of business technology requirements during discovery.',
    ],
    solution:
      'A responsive software solutions web platform featuring clear service categorization, interactive requirement inquiry flows, and role-aware portal interfaces built for project clarity.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    implementedTechnologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Redux',
      'Node.js',
      'Express.js',
      'MongoDB & Mongoose',
      'JWT & RBAC Middleware',
    ],
    build: [
      'Designed website information architecture presenting website, mobile app, custom software, and process digitization service categories.',
      'Developed responsive React + Tailwind CSS interfaces with multi-step inquiry workflows and accessible navigation.',
      'Implemented supporting Express.js and MongoDB REST routes with JWT role-based access control for project, inquiry, and support portal views.',
    ],
    features: [
      'Service showcase for websites, web apps, mobile apps & custom software',
      'Structured business process digitization & technology consulting pages',
      'Responsive multi-device interface with accessible navigation',
      'Interactive contact and requirement-discovery inquiry workflow',
      'Role-aware portal interfaces with JWT authentication',
    ],
    architecture: {
      label: 'Web Platform Architecture',
      components: [
        'Public Service Presentation & Inquiry UI (React, Vite, Tailwind CSS)',
        'Role-Aware Portal Views (Admin, Client & Team Workflows)',
        'Express.js REST APIs with Validation & Rate Limiting',
        'MongoDB Models for Inquiries, Content & Project Tracking',
      ],
    },
    technicalHighlights: [
      'Clean service information architecture translating technical offerings into clear user journeys.',
      'Dynamic inquiry form validation designed to capture structured project requirements.',
      'Modular frontend and backend separation with role-governed API endpoints.',
    ],
    demonstratedSkills: [
      'Responsive Web Development',
      'Information Architecture',
      'UX & Solution Planning',
      'Requirement Analysis',
      'Business Process Understanding',
      'Full-Stack Integration',
    ],
    futureScope: [
      'Interactive scope estimation templates and accessibility enhancements.',
      'Automated test coverage across public inquiry and portal flows.',
    ],
    metrics: [],
    proofPoints: [
      { value: 'Web Platform', label: 'Service showcase & structured inquiry UI' },
      { value: 'Full-Stack', label: 'React, Vite, Node.js, Express & MongoDB' },
      { value: 'UX + BA', label: 'Information architecture & requirement flow' },
    ],
    github: PROJECT_LINKS.bandhovarTech.github,
    liveUrl: PROJECT_LINKS.bandhovarTech.liveUrl,
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'devboost-ai',
    displayOrder: 3,
    title: 'DevBoost AI',
    subtitle: 'AI-Powered Developer Productivity Platform',
    tagline: 'Developer Productivity Workspace',
    year: 'Aug 2026 - Sep 2026',
    duration: 'Aug 2026 - Sep 2026',
    projectType: 'Developer Productivity Application',
    status: 'Frontend & Core API Built',
    genre: 'Artificial Intelligence • Developer Tools • Full-Stack Development',
    categories: ['Artificial Intelligence', 'Developer Tools', 'Full-Stack Development'],
    logline:
      'A developer-focused productivity platform designed to combine intelligent assistance, modern application interfaces, and streamlined software development workflows within a unified digital experience.',
    overview:
      'DevBoost AI explores how modern full-stack web interfaces and generative AI integrations can reduce context switching across routine engineering tasks. It pairs a public landing experience and interactive DOM previews with authentication-aware routing and Express REST API endpoints.',
    problemStatement: [
      'Fragmented software development workflows across disconnected utilities.',
      'Frequent context switching between editors, docs, and debugging helpers.',
      'Time-consuming repetitive tasks like README authoring and commit drafting.',
      'Need for developers to preview tool value clearly before onboarding.',
    ],
    solution:
      'A modular React and Express.js web application featuring a product-first public homepage, interactive product previews, authentication-aware navigation, and extensible Gemini API routes.',
    stack: ['React 19', 'JavaScript', 'Vite', 'Tailwind CSS', 'React Router', 'Node.js', 'Express.js', 'REST APIs', 'Gemini API'],
    implementedTechnologies: [
      'React 19',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Google Gemini API (@google/genai)',
    ],
    build: [
      'Built a responsive public landing page with a structured navbar, hero section, interactive DOM-based product preview, and authentication-aware CTAs.',
      'Implemented reusable React components, client-side React Router navigation, and auth/history views.',
      'Built Express.js REST API routes integrating the Google Gemini API for developer tool endpoints.',
    ],
    features: [
      'Established: Public landing page, navbar, hero & interactive product preview',
      'Established: Authentication-aware navigation, CTAs & client-side routing',
      'Established: Modular React component architecture & Express REST integration',
      'Established + Extensible: Gemini-backed tool routes (Explainer, README, Commit, Debug)',
    ],
    plannedCapabilities: [
      'Deeper context-aware IDE/repository workflows and automated evaluation benchmarks.',
      'Expanded multi-file refactoring and intelligent workflow recommendations.',
    ],
    architecture: {
      label: 'Modular Client–Server Architecture',
      components: [
        'Public Landing Experience & Interactive DOM Previews (React + Vite + Tailwind)',
        'Authentication-Aware App Router & Tool Views',
        'Express.js REST API Controllers & Rate-Limiting Structure',
        'Google Gemini API Adapter',
      ],
    },
    technicalHighlights: [
      'Product-led landing page allowing visitors to inspect workflows before signing up.',
      'Separation between public marketing/preview components and authenticated tool routes.',
      'Clean Express controller boundaries for extensible prompt-based developer tools.',
    ],
    demonstratedSkills: [
      'React & Vite Frontend',
      'Component Architecture',
      'Responsive UI Design',
      'Auth-Aware Routing',
      'Node.js & Express REST APIs',
      'Developer Experience Planning',
    ],
    futureScope: [
      'Compare AI suggestion accuracy against benchmarked developer tasks.',
      'Add deeper workspace context and extensible tool presets.',
    ],
    metrics: [],
    proofPoints: [
      { value: 'Landing + App', label: 'Interactive preview & auth-aware routes' },
      { value: 'Modular UI', label: 'React 19, Vite, Router & Tailwind CSS' },
      { value: 'Express API', label: 'REST controllers & Gemini integration' },
    ],
    github: PROJECT_LINKS.devboostAi.github,
    liveUrl: PROJECT_LINKS.devboostAi.liveUrl,
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'boost',
  },
  {
    id: 'canvasflow-ai',
    displayOrder: 4,
    title: 'CanvasFlow AI',
    subtitle: 'AI-Powered Real-Time Collaborative Whiteboard',
    tagline: 'Real-Time Visual Collaboration',
    year: 'Dec 2025 - Jan 2026',
    duration: 'Dec 2025 - Jan 2026',
    projectType: 'Collaborative Web Application',
    status: 'Completed Core Implementation',
    genre: 'Artificial Intelligence • Real-Time Systems • Full-Stack Development',
    categories: ['Artificial Intelligence', 'Real-Time Systems', 'Full-Stack Development'],
    logline:
      'An intelligent collaborative whiteboard application combining real-time multi-user interaction, interactive canvas editing, persistent board data, and AI-assisted workflows.',
    overview:
      'CanvasFlow AI enables distributed collaborators to brainstorm and design inside shared digital workspaces. It explores real-time WebSocket synchronization, shared canvas state management, concurrent object interaction, authentication, persistent MongoDB storage, and Gemini-assisted diagramming.',
    problemStatement: [
      'Difficulty collaborating visually across distributed teams.',
      'Inconsistent board state and cursor visibility across simultaneous users.',
      'Conflicting edits when multiple collaborators interact with shared canvas objects.',
      'Fragmented transition between freehand brainstorming and structured diagrams.',
    ],
    solution:
      'A synchronized React 19 and Konva.js whiteboard paired with an asynchronous Python FastAPI and Python-SocketIO backend, MongoDB Motor persistence, Google OAuth / JWT security, and Gemini AI diagramming suggestions.',
    stack: ['React 19', 'Konva.js', 'Socket.IO', 'Python', 'FastAPI', 'MongoDB', 'Motor', 'Google OAuth', 'Gemini API', 'Docker'],
    implementedTechnologies: [
      'React 19',
      'Konva.js',
      'Socket.IO Client',
      'Tailwind CSS',
      'Shadcn UI',
      'Python',
      'FastAPI',
      'Python-SocketIO',
      'MongoDB Motor',
      'JWT Authentication',
      'Google OAuth 2.0',
      'Gemini API',
      'Docker & Docker Compose',
      'Nginx / Vercel / Render',
    ],
    build: [
      'Built an interactive canvas frontend using React 19, Konva.js, Tailwind CSS, and Shadcn UI supporting pen, shapes, text annotations, and undo/redo history.',
      'Engineered an async Python FastAPI + Python-SocketIO ASGI backend handling real-time rooms, JOIN_BOARD, cursor synchronization, board updates, and object locking workflows.',
      'Integrated MongoDB async persistence via Motor, JWT authentication, Google OAuth 2.0, shareable board tokens, and Gemini API diagram/annotation suggestions.',
      'Packaged deployment configurations using Docker, Docker Compose, Nginx, Vercel, and Render/Heroku workflows.',
    ],
    features: [
      'Interactive digital whiteboards with Konva.js drawing tools & undo/redo',
      'Real-time multi-user collaboration & live cursor presence via Socket.IO',
      'Board joining, object movement synchronization & object locking workflows',
      'Persistent board storage with async MongoDB Motor',
      'JWT authentication, Google OAuth 2.0 & secure board sharing links',
      'Gemini AI diagramming and annotation suggestions',
    ],
    architecture: {
      label: 'Full-Stack Real-Time Architecture',
      components: [
        'Frontend: React 19, Konva.js, Socket.IO Client, Tailwind CSS, Shadcn UI',
        'Backend: Python FastAPI, Python-SocketIO (ASGI), JWT & Google OAuth 2.0',
        'Data & AI: MongoDB Motor Async Driver, Gemini API, S3 Integration',
        'Deployment: Docker, Docker Compose, Nginx, Vercel / Render / Heroku configs',
      ],
    },
    technicalHighlights: [
      'Real-time bidirectional Socket.IO event workflows (JOIN_BOARD, LOCK_OBJECT, MOVE_ELEMENT / board updates).',
      'Async FastAPI + Motor persistence keeping board versions synchronized across collaborators.',
      'Dual authentication supporting email/password JWT and Google OAuth 2.0.',
      'Containerized multi-service setup with Nginx reverse proxy configuration.',
    ],
    demonstratedSkills: [
      'React & Konva.js Canvas UI',
      'Python & FastAPI',
      'WebSockets & Socket.IO',
      'MongoDB Async Persistence',
      'OAuth & JWT Security',
      'Containerized Deployment',
    ],
    futureScope: [
      'Conflict-free replicated data type (CRDT) merging for complex concurrent edits.',
      'Extended export formats and offline reconnection buffering.',
    ],
    metrics: [],
    proofPoints: [
      { value: 'Real-Time', label: 'Socket.IO room, cursor & board sync' },
      { value: 'FastAPI', label: 'Async Python ASGI + MongoDB Motor' },
      { value: 'OAuth + JWT', label: 'Google OAuth 2.0 & token security' },
      { value: 'Dockerized', label: 'Docker Compose & Nginx deployment' },
    ],
    github: PROJECT_LINKS.canvasflowAi.github,
    liveUrl: PROJECT_LINKS.canvasflowAi.liveUrl,
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'flow',
  },
  {
    id: 'medszop',
    displayOrder: 5,
    title: 'MedsZop',
    subtitle: "India's Smartest Health Companion",
    tagline: "India's Smartest Health Companion",
    year: 'Jun 2025 - Mar 2026',
    duration: 'Jun 2025 - Mar 2026',
    projectType: 'Intelligent Healthcare Platform',
    status: 'Core Implemented + Planned Modules',
    genre: 'HealthTech • Artificial Intelligence • Full-Stack Development',
    categories: ['HealthTech', 'Artificial Intelligence', 'Full-Stack Development'],
    logline:
      'An intelligent healthcare platform designed to simplify personal health management, medicine-related services, pharmacy interactions, and AI-assisted health guidance through a unified digital experience.',
    overview:
      'MedsZop explores how modern software engineering, artificial intelligence, and digital healthcare technologies can improve access to personal health information and medicine-related services. Its architecture considers multiple user roles, secure health data management, prescription processing, and scalable service workflows.',
    problemStatement: [
      'Fragmented personal medical records across visits and providers.',
      'Difficulty managing prescriptions, refills, and medication schedules.',
      'Limited awareness of medicine suitability, alternatives, and potential interactions.',
      'Inconvenient access to coordinated pharmacy and delivery workflows.',
      'Lack of centralized family health information in one interface.',
    ],
    solution:
      'A centralized multi-role digital healthcare platform uniting customer medicine discovery, prescription OCR extraction, order workflows, and a staged roadmap for personal/family MediVault records and AI-assisted guidance.',
    stack: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Tesseract.js', 'Gemini API', 'Razorpay'],
    implementedTechnologies: [
      'React.js',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB & Mongoose',
      'Tailwind CSS',
      'REST APIs',
      'JWT & Google OAuth',
      'Role-Based Access Control',
      'Tesseract.js OCR',
      'Google Gemini API',
      'Razorpay',
      'Leaflet / Maps',
      'AWS S3 SDK / Cloudinary',
    ],
    proposedTechnologies: [
      'Google Cloud Vision (extended OCR)',
      'Expanded Google Maps / live routing',
      'Clinical safety rule validation',
      'Automated medication adherence reminders',
    ],
    build: [
      'Implemented multi-role portal interfaces and Express REST APIs covering Customer, Pharmacy, Delivery, Doctor, and Admin workflows.',
      'Implemented JWT & Google OAuth authentication, medicine catalog search, cart/order management, Razorpay checkout, and S3/Cloudinary media storage.',
      'Built a prescription preprocessing, Tesseract.js OCR, and Gemini extraction validation pipeline for structured medicine matching.',
      'Structured product roadmapping and functional boundaries separating implemented code from planned MediVault and AI health-guidance modules.',
    ],
    features: [
      'Implemented: Customer, Pharmacy, Delivery, Doctor & Admin portal architecture',
      'Implemented: JWT authentication, RBAC, medicine search, cart & order APIs',
      'Implemented: Prescription image upload, Tesseract.js OCR & Gemini extraction pipeline',
      'Implemented: Razorpay payment integration and S3/Cloudinary storage adapters',
    ],
    plannedCapabilities: [
      'MediVault: Expanded personal & family health profiles, allergies, and chronic-condition records',
      'AI-Assisted Guidance: Medicine suitability, drug-interaction info, alternatives & symptom guidance (unvalidated / planned)',
      'Pharmacy Services: Live pharmacy discovery, delivery tracking & medication adherence reminders',
    ],
    modules: [
      {
        name: 'MediVault (Planned / Evolving)',
        tag: 'Roadmap',
        summary: 'Centralized personal and family health record organization.',
        items: ['Personal health records', 'Medical history management', 'Family health profiles', 'Allergy & chronic condition records', 'Prescription storage'],
      },
      {
        name: 'Prescription Intelligence (Implemented Core)',
        tag: 'Implemented + Evolving',
        summary: 'OCR and structured extraction from uploaded prescriptions.',
        items: ['Prescription image upload', 'OCR-based text extraction (Tesseract.js)', 'Gemini extraction & validation adapter', 'Medicine catalog matching'],
      },
      {
        name: 'AI-Assisted Healthcare (Planned)',
        tag: 'Roadmap',
        summary: 'Informational medication and symptom guidance (not clinical/diagnostic advice).',
        items: ['Medicine information', 'Suitability guidance', 'Drug interaction information', 'Medicine alternatives', 'AI-assisted symptom guidance'],
      },
      {
        name: 'Pharmacy & Service Roles (Implemented Core)',
        tag: 'Multi-Role',
        summary: 'Role-separated web workflows for health commerce operations.',
        items: ['Customer discovery & ordering', 'Pharmacy inventory & order console', 'Delivery partner workflow', 'Admin oversight & verification'],
      },
    ],
    architecture: {
      label: 'Multi-Role Platform Architecture',
      components: [
        'Role-Specific React + Vite Portals (Customer, Pharmacy, Delivery, Admin)',
        'Modular Express 5 REST API Gateway with JWT & RBAC Middleware',
        'MongoDB / Mongoose Domain Models & Redis Adapter',
        'Prescription OCR (Tesseract.js) & Gemini Extraction Pipeline',
        'Razorpay Payment & S3/Cloudinary Media Services',
      ],
    },
    technicalHighlights: [
      'Strict separation between implemented repository features and planned clinical/operational roadmap items.',
      'Modular prescription intelligence pipeline combining image preprocessing, OCR, LLM extraction, and validator tests.',
      'Role-based access boundaries across customer, pharmacy, delivery, and admin views.',
    ],
    demonstratedSkills: [
      'Full-Stack Development',
      'REST API & Database Design',
      'Multi-Role Workflow Planning',
      'AI / OCR Integration',
      'Healthcare Process Modeling',
      'MVP & Product Roadmapping',
    ],
    futureScope: [
      'Complete MediVault family record workflows and secure sharing controls.',
      'Expand pharmacy discovery, live delivery tracking, and medication reminders.',
      'Introduce human-reviewed clinical safety guardrails before enabling AI guidance features.',
    ],
    metrics: [],
    proofPoints: [
      { value: 'Ongoing', label: 'Implemented core + staged roadmap' },
      { value: 'Multi-Role', label: 'Customer, Pharmacy, Delivery & Admin' },
      { value: 'OCR + AI', label: 'Tesseract.js & Gemini extraction pipeline' },
      { value: 'MERN', label: 'Express 5, MongoDB, JWT & Razorpay' },
    ],
    github: PROJECT_LINKS.medszop.github,
    liveUrl: PROJECT_LINKS.medszop.liveUrl,
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
];

export const allProjects: Project[] = [
  ...projects.map((p) => {
    const derivedCategories: ProjectFilterCategory[] = ['Featured'];
    if (p.categories.some((c) => /Software|Full-Stack|Developer Tools|Real-Time|Web Development/i.test(c))) {
      derivedCategories.push('Software Development', 'Web Development');
    }
    if (p.categories.some((c) => /Artificial Intelligence|AI|System Design|Product/i.test(c))) {
      derivedCategories.push('AI / Machine Learning');
    }
    if (p.id === 'medszop' || p.id === 'helpora') {
      derivedCategories.push('Data Analytics');
    }
    return {
      ...p,
      featured: true,
      showInResume: true,
      sourceStatus: p.github ? ('Public Repository' as const) : ('Concept / In Planning' as const),
      filterCategories: Array.from(new Set(derivedCategories)),
    };
  }),
  ...additionalProjects,
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'sap-certified-analyst',
    title: 'SAP Certified — Data Analyst',
    org: 'SAP Analytics Cloud • Credly Verified',
    detail: 'Earned SAP Certified - Data Analyst - SAP Analytics Cloud professional certification for enterprise analytics & BI modeling.',
    laurel: 'Professional Cert',
    link: 'https://www.credly.com/badges/1dd629ae-3aa2-4254-8c67-5379dc77097f',
  },
  {
    id: 'crop-research-milestone',
    title: 'Capstone Research Paper',
    org: 'LPU • First Author',
    detail: 'Smart Crop Advisory System using Clustering & Fuzzy Membership: benchmarked 99.32% Random Forest & 79.77% Top-3 fuzzy accuracy.',
    laurel: 'Academic Research',
  },
  {
    id: 'helpora-milestone',
    title: 'Helpora Architecture',
    org: 'System & Product Design',
    detail: 'Designed an AI-powered human assistance and safety platform concept spanning 6 modules, AI guardrails, and KPI frameworks.',
    laurel: 'Original 01 · Latest',
  },
  {
    id: 'canvasflow-milestone',
    title: 'CanvasFlow AI',
    org: 'Real-Time + AI',
    detail: 'Engineered a synchronized multi-user whiteboard with React 19, Konva.js, FastAPI, Socket.IO, OAuth, and Gemini AI.',
    laurel: 'Original 04',
    link: 'https://github.com/shubhambandhovar/CanvasFlow-AI',
  },
  {
    id: 'medszop-milestone',
    title: 'MedsZop & HealthTech AI',
    org: 'HealthTech • Full-Stack',
    detail: "Designed and built multi-role workflows and OCR/Gemini prescription pipelines for India's Smartest Health Companion.",
    laurel: 'Original 05',
    link: 'https://github.com/shubhambandhovar/MedsZop',
  },
  {
    id: 'btech-training',
    title: 'LPU CSE & 19 Credentials',
    org: 'LPU • IIT KGP • Stanford • CipherSchools',
    detail: 'B.Tech CSE (2026, CGPA 7.39), Cloud Computing (NPTEL), Stanford ML, MERN & DSA trainings, and 40h BRASS SANSTHAAN volunteering.',
    laurel: '2022 – 2026',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming languages',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'Core' },
      { name: 'Python', mono: 'Py', note: 'Core' },
      { name: 'JavaScript', mono: 'Js', note: 'ES6+' },
      { name: 'TypeScript', mono: 'Ts' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Component architecture & responsive UI',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'HTML5 & CSS3', mono: 'Hc' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'Konva.js', mono: 'Kv' },
      { name: 'Vite & Router', mono: 'Vt' },
      { name: 'Shadcn & Bootstrap', mono: 'Ui' },
      { name: 'Context API', mono: 'Cx' },
      { name: 'Redux Toolkit', mono: 'Rx', note: 'Familiar' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Server logic, auth & real-time sync',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'RESTful APIs', mono: 'Ap' },
      { name: 'Socket.IO', mono: 'Ws' },
      { name: 'JWT & OAuth', mono: 'Au' },
      { name: 'RBAC & Middleware', mono: 'Rb' },
      { name: 'Validation & Testing', mono: 'Vt' },
    ],
  },
  {
    id: 'data',
    title: 'Databases & Data',
    subtitle: 'Storage, querying & analytics',
    skills: [
      { name: 'MongoDB & Motor', mono: 'Mg' },
      { name: 'MySQL & SQL', mono: 'Sq' },
      { name: 'Schema & Indexing', mono: 'Sc' },
      { name: 'Pandas & EDA', mono: 'Pd' },
      { name: 'Excel & Reporting', mono: 'Xl' },
      { name: 'Tableau', mono: 'Tb', note: 'Beginner' },
      { name: 'Power BI', mono: 'Pb', note: 'Basics' },
      { name: 'Redis', mono: 'Rd', note: 'Familiar' },
    ],
  },
  {
    id: 'ai',
    title: 'AI, ML & Big Data',
    subtitle: 'Applied GenAI & learning roadmap',
    skills: [
      { name: 'Google Gemini API', mono: 'Gm' },
      { name: 'LLM & Prompt Design', mono: 'Ai' },
      { name: 'OCR & Preprocessing', mono: 'Oc' },
      { name: 'Apache Spark & SQL', mono: 'Sp', note: 'Basics' },
      { name: 'ML Foundations', mono: 'Ml', note: 'Learning' },
      { name: 'NumPy & Scikit-learn', mono: 'Sk', note: 'Learning' },
      { name: 'RAG & Vector DBs', mono: 'Rg', note: 'Exploring' },
      { name: 'Agents & MCP', mono: 'Ag', note: 'Exploring' },
    ],
  },
  {
    id: 'infra',
    title: 'Cloud & DevOps',
    subtitle: 'Containers, deployment & tooling',
    skills: [
      { name: 'Git & GitHub', mono: 'Gt' },
      { name: 'Docker & Compose', mono: 'Dk' },
      { name: 'Linux & Nginx', mono: 'Nx' },
      { name: 'Vercel & Render', mono: 'Vc' },
      { name: 'S3 Integration', mono: 'S3' },
      { name: 'Postman & npm', mono: 'Pm' },
      { name: 'CI/CD Concepts', mono: 'Ci', note: 'Learning' },
      { name: 'Cloud Fundamentals', mono: 'Cl', note: 'Learning' },
    ],
  },
  {
    id: 'cs-product',
    title: 'CS & Product',
    subtitle: 'Systems, product & business analysis',
    skills: [
      { name: 'DSA & OOP', mono: 'Ds' },
      { name: 'DBMS, OS & CN', mono: 'Cs' },
      { name: 'System Design', mono: 'Sd', note: 'Planning' },
      { name: 'Product Thinking', mono: 'Pt' },
      { name: 'Requirement Analysis', mono: 'Ra' },
      { name: 'User Stories & MVP', mono: 'Mv' },
      { name: 'Workflow Mapping', mono: 'Wf' },
      { name: 'KPI & Product Analytics', mono: 'Pa', note: 'Planning' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * clearly separates verified implementation evidence from planning/learning areas.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['B.Tech CSE coursework', 'DSA practice & OOP foundations'],
  Python: ['CanvasFlow AI (FastAPI)', 'Data preprocessing & EDA'],
  JavaScript: ['MedsZop', 'DevBoost AI', 'Bandhovar Tech'],
  TypeScript: ['Portfolio engineering & typed React tooling'],
  'React.js': ['MedsZop', 'CanvasFlow AI', 'DevBoost AI', 'Bandhovar Tech'],
  'HTML5 & CSS3': ['Responsive web applications', 'Cipher Schools MERN Training'],
  'Tailwind CSS': ['MedsZop', 'CanvasFlow AI', 'DevBoost AI', 'Bandhovar Tech'],
  'Konva.js': ['CanvasFlow AI interactive whiteboard'],
  'Vite & Router': ['MedsZop', 'DevBoost AI', 'Bandhovar Tech'],
  'Shadcn & Bootstrap': ['CanvasFlow AI (Shadcn UI)', 'MedsZop UI'],
  'Context API': ['DevBoost AI', 'CanvasFlow AI', 'Bandhovar Tech'],
  'Redux Toolkit': ['Bandhovar Tech frontend state management (Familiar)'],
  'Node.js': ['MedsZop', 'DevBoost AI', 'Bandhovar Tech'],
  'Express.js': ['MedsZop', 'DevBoost AI', 'Bandhovar Tech'],
  FastAPI: ['CanvasFlow AI async Python backend'],
  'RESTful APIs': ['MedsZop', 'CanvasFlow AI', 'DevBoost AI', 'Bandhovar Tech'],
  'Socket.IO': ['CanvasFlow AI real-time board & cursor sync'],
  'JWT & OAuth': ['CanvasFlow AI (Google OAuth + JWT)', 'MedsZop', 'Bandhovar Tech'],
  'RBAC & Middleware': ['MedsZop multi-role APIs', 'Bandhovar Tech portal access'],
  'Validation & Testing': ['MedsZop Zod & extraction tests', 'CanvasFlow AI Pydantic models'],
  'MongoDB & Motor': ['CanvasFlow AI (Motor)', 'MedsZop', 'DevBoost AI', 'Bandhovar Tech'],
  'MySQL & SQL': ['B.Tech DBMS coursework', 'Structured relational querying'],
  'Schema & Indexing': ['MedsZop & CanvasFlow AI schemas', 'Helpora conceptual model (Planning)'],
  'Pandas & EDA': ['Smart Crop Advisory Research Paper (2,200 rows)', 'Python data cleaning & EDA'],
  'Excel & Reporting': ['Excel Skills for Business Specialization (Macquarie University, 4 courses)'],
  Tableau: ['Data Analysis with Tableau (Coursera)', 'Visual analytics exposure'],
  'Power BI': ['Basics of dashboarding & SAP Analytics Cloud BI'],
  Redis: ['MedsZop ioredis dependency & caching concepts (Familiar)'],
  'Google Gemini API': ['CanvasFlow AI', 'DevBoost AI', 'MedsZop OCR extraction'],
  'LLM & Prompt Design': ['DevBoost AI prompts', 'Prompt Engineering (Vanderbilt) & Generative Models (Infosys)'],
  'OCR & Preprocessing': ['MedsZop Tesseract.js + image preprocessing pipeline'],
  'Apache Spark & SQL': ['Spark RDD, DataFrames, SQL & GraphX fundamentals'],
  'ML Foundations': ['Supervised Machine Learning (Stanford & DeepLearning.AI)', 'Smart Crop Advisory Research'],
  'NumPy & Scikit-learn': ['Smart Crop Advisory Research (Random Forest, K-Means, Decision Tree, AdaBoost)'],
  'RAG & Vector DBs': ['Exploring embeddings, retrieval & LLM app patterns'],
  'Agents & MCP': ['Exploring agentic workflows & tool calling'],
  'Git & GitHub': ['Version control across MedsZop, CanvasFlow AI, DevBoost AI & Bandhovar Tech'],
  'Docker & Compose': ['CanvasFlow AI', 'MedsZop staging Compose setup'],
  'Linux & Nginx': ['CanvasFlow AI Nginx & container setup', 'Linux CLI'],
  'Vercel & Render': ['CanvasFlow AI, DevBoost AI & Bandhovar Tech deployment configs'],
  'S3 Integration': ['MedsZop AWS S3 SDK', 'CanvasFlow AI storage integration'],
  'Postman & npm': ['REST API verification & package workflows'],
  'CI/CD Concepts': ['Deployment workflows & automation fundamentals'],
  'Cloud Fundamentals': ['Cloud Computing (IIT Kharagpur, NPTEL 12-week cert)', 'Distributed computing concepts'],
  'DSA & OOP': ['CipherSchools DSA Training (Jan–Feb 2025)', 'LPU & iamneo OOP & DSA (72h each)'],
  'DBMS, OS & CN': ['B.Tech CSE core curriculum at LPU', 'Google Bits & Bytes of Computer Networking'],
  'System Design': ['Helpora modular architecture & safety workflow design (Planning)', 'HLD/LLD (Learning)'],
  'Product Thinking': ['Agile Project Management & PM Foundations (CU Boulder)', 'MedsZop & Helpora product scoping'],
  'Requirement Analysis': ['Helpora 6-module specs', 'Bandhovar Tech digital solution planning'],
  'User Stories & MVP': ['Helpora 4-phase roadmap', 'MedsZop phased scoping'],
  'Workflow Mapping': ['Helpora 17-step booking flow', 'MedsZop multi-role handoffs'],
  'KPI & Product Analytics': ['SAP Certified - Data Analyst (SAC)', 'Helpora KPI definitions (Planning)'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2017 - 2021',
    synopsis: 'Schooling milestones building the foundation toward Computer Science and Engineering.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Matriculation & Class XII',
        description:
          'Completed Class X (CBSE Board, 50.2%, 2017 - 2018) and Class XII (MP Board, Physics, Chemistry and Mathematics (PCM), 65%, 2020 - 2021).',
        tags: ['Class X · CBSE · 2017 - 2018', 'Class XII · MP Board · PCM · 2020 - 2021'],
        runtime: '2017 - 2021',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter Computer Science',
    period: '2022 - 2026',
    synopsis: 'Undergraduate B.Tech CSE studies at Lovely Professional University alongside core Data Structures & Algorithms training.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'B.Tech CSE at LPU',
        description: 'Pursued Bachelor of Technology in Computer Science and Engineering at Lovely Professional University (2022 - 2026, CGPA: 7.39/10).',
        tags: ['B.Tech CSE', 'LPU', 'CGPA: 7.39/10'],
        runtime: '2022 - 2026',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'DSA Training & Cloud Foundations',
        description: 'Completed IIT Kharagpur Cloud Computing (NPTEL) and CipherSchools DSA training alongside LPU/iamneo OOP & DSA coursework.',
        tags: ['CipherSchools DSA', 'IIT KGP Cloud', 'Algorithms'],
        runtime: '2023 – Feb 2025',
        palette: jade,
      },
      {
        code: 'S02 E03',
        title: 'Community Volunteering — BRASS SANSTHAAN',
        description: 'Completed 40 hours in Environmental & Social Awareness community development initiatives.',
        tags: ['Volunteering', '40 Hours', 'Social Impact'],
        runtime: 'Jun – Jul 2023',
        palette: amber,
      },
    ],
  },
  {
    number: 3,
    title: 'Learning to Build',
    period: '2025 – 2026',
    synopsis: 'Intensive full-stack development training and designing responsive web software solution experiences.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'MERN Stack Training',
        description: 'Completed CipherSchools MERN Stack training (CS2025-14273), building responsive frontends, REST APIs, and MongoDB-backed apps.',
        tags: ['CipherSchools', 'MERN', 'Full-Stack'],
        runtime: 'July 2025',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'Bandhovar Tech Platform',
        description: 'Built a software solutions and digital services web platform showcasing web, mobile, custom software, and inquiry workflows.',
        tags: ['Web Platform', 'React', 'UX & Architecture'],
        runtime: 'Oct 2026 - Nov 2026',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'Engineering Intelligent Applications',
    period: 'Jun 2025 - Sep 2026',
    synopsis: 'Building HealthTech, real-time collaborative whiteboarding, and AI-assisted developer productivity applications.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'MedsZop',
        description: "Developed core multi-role portals and OCR/Gemini prescription extraction for India's Smartest Health Companion alongside a staged roadmap.",
        tags: ['HealthTech', 'MERN', 'OCR + AI'],
        runtime: 'Jun 2025 - Mar 2026',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'CanvasFlow AI',
        description: 'Built a real-time collaborative whiteboard with React 19, Konva.js, Python FastAPI, Socket.IO, MongoDB Motor, Google OAuth, and Gemini AI.',
        tags: ['React', 'Konva.js', 'FastAPI', 'Socket.IO'],
        runtime: 'Dec 2025 - Jan 2026',
        palette: violet,
      },
      {
        code: 'S04 E03',
        title: 'DevBoost AI',
        description: 'Built a developer productivity platform combining an interactive landing experience with auth-aware routing and Express/Gemini tool APIs.',
        tags: ['React', 'Node.js', 'Express', 'Gemini API'],
        runtime: 'Aug 2026 - Sep 2026',
        palette: amber,
      },
    ],
  },
  {
    number: 5,
    title: 'Solving Real-World Problems',
    period: 'Dec 2026 - Present',
    synopsis: 'System design, AI product planning, and safety-first marketplace architecture for real-world human assistance.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'Helpora - System & Product Design',
        description: 'Designed Helpora ("Whenever You Need Someone.") - an AI-powered human assistance platform concept spanning modular workflows, AI guardrails, and KPI frameworks.',
        tags: ['In Planning', 'System Design', 'AI & Safety'],
        runtime: 'Dec 2026 - Present',
        palette: jade,
      },
    ],
  },
  {
    number: 6,
    title: 'The Next Chapter',
    period: '2026 Onward',
    synopsis: 'Applying technical engineering, data analytics, and product thinking across impactful software teams.',
    episodes: [
      {
        code: 'S06 E01',
        title: 'Now Streaming',
        description: 'Seeking roles across Software Engineering, Full-Stack/Backend, AI/GenAI, Data Analytics, Business Analysis, and Associate Product Management.',
        tags: ['SDE', 'AI / ML', 'Data & Product'],
        runtime: '2026 Onward',
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Original 01 · Latest', title: 'Helpora', detail: 'On-Demand Human Assistance & Safety Platform', palette: jade },
  { label: 'Original 02', title: 'Bandhovar Tech', detail: 'Software solutions & digital services platform', palette: ocean },
  { label: 'Original 03', title: 'DevBoost AI', detail: 'AI-powered developer productivity platform', palette: amber },
  { label: 'Original 04', title: 'CanvasFlow AI', detail: 'Real-time whiteboard • FastAPI & Socket.IO', palette: violet },
  { label: 'Original 05', title: 'MedsZop', detail: "India's Smartest Health Companion", palette: crimson },
  { label: 'Core Languages', title: 'Java • Python • JS', detail: 'with TypeScript & SQL foundations', palette: amber },
  { label: 'Web Architecture', title: 'MERN Stack', detail: 'MongoDB • Express • React • Node.js', palette: ocean },
  { label: 'Applied AI', title: 'Artificial Intelligence', detail: 'Gemini API, OCR & conversational design', palette: crimson },
  { label: 'Architecture', title: 'System Design', detail: 'APIs, real-time sync & modular modeling', palette: violet },
  { label: 'Analytics', title: 'Data Analytics', detail: 'SQL, Pandas, EDA & KPI frameworks', palette: jade },
  { label: 'Strategy', title: 'Product Development', detail: 'Discovery, MVP scoping & roadmapping', palette: amber },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Prologue',
    title: 'Who is Shubham?',
    lines: [
      'Shubham Shrivastava — B.Tech CSE Graduate (LPU, 2026)',
      'From code to intelligence, data to decisions, and ideas to products.',
    ],
    chips: ['CGPA 7.39 / 10', '2022 – 2026'],
  },
  {
    kicker: 'Core Stack',
    title: 'Languages & MERN',
    lines: ['Java, Python, JavaScript & TypeScript', 'React, Node.js, Express, FastAPI, MongoDB & MySQL'],
    chips: ['Java', 'Python', 'TypeScript', 'React', 'Node.js', 'FastAPI'],
  },
  {
    kicker: 'Original 01 · Latest',
    title: 'HELPORA',
    lines: [
      'On-Demand Human Assistance & Safety Platform',
      'Safety • Intelligence • System Design',
    ],
    chips: ['In Planning & System Design'],
  },
  {
    kicker: 'Original 02',
    title: 'Bandhovar Tech',
    lines: [
      'Software Solutions & Digital Services Platform',
      'Web architecture, service presentation & structured inquiry workflows',
    ],
  },
  {
    kicker: 'Original 03 & 04',
    title: 'DevBoost & CanvasFlow',
    lines: [
      'DevBoost AI — developer productivity workspace & interactive previews',
      'CanvasFlow AI — real-time Konva.js + FastAPI + Socket.IO whiteboard',
    ],
  },
  {
    kicker: 'Original 05',
    title: 'MedsZop',
    lines: [
      "India's Smartest Health Companion",
      'Multi-role healthcare platform with OCR/Gemini prescription extraction & staged roadmap',
    ],
  },
  {
    kicker: 'What Next',
    title: "Let's Connect",
    lines: [
      'Software Engineering • AI/ML • Data Analytics • Product Thinking',
      'Open to full-time engineering, analytical, and associate product roles',
    ],
  },
];

export type ProfileId = 'shubham' | 'recruiter' | 'developer' | 'product';
export type SectionId =
  | 'about'
  | 'journey'
  | 'originals'
  | 'more-projects'
  | 'research'
  | 'picks'
  | 'skills'
  | 'moments'
  | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'shubham',
    name: 'Shubham',
    blurb: 'Complete portfolio, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'more-projects', 'research', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, credentials & research first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'research', 'skills', 'originals', 'more-projects', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, research & stack first',
    color: '#46e3a8',
    order: ['originals', 'more-projects', 'research', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'product',
    name: 'Product & Data',
    blurb: 'Analytics, product thinking & research',
    color: '#ffb547',
    order: ['about', 'originals', 'more-projects', 'research', 'picks', 'skills', 'moments', 'journey', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot · B.Tech CSE & Coursework', palette: violet },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`,
    palette: amber,
  },
  originals: { nav: 'Originals', card: 'Featured Projects', meta: `${projects.length} Originals • Featured Work`, palette: crimson },
  'more-projects': {
    nav: 'More Projects',
    card: 'More Projects',
    meta: `${additionalProjects.length} Additional • ${projects.length + additionalProjects.length} Total Projects`,
    palette: violet,
  },
  research: {
    nav: 'Research',
    card: 'Research & Academic Work',
    meta: `${researchPapers.length} Capstone Paper • First Author`,
    palette: ocean,
  },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top Picks & Core Focus', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: {
    nav: 'Credentials',
    card: 'Certifications & Credentials',
    meta: `${certifications.length} Credentials • ${VOLUNTEERING_HOURS}h Volunteering`,
    palette: crimson,
  },
  story: { nav: 'Resume', card: 'The Full Story', meta: `${resumeVariants.length} Role Resumes • View & download`, palette: violet },
};

export const portfolioStats = {
  projectsCount: projects.length + additionalProjects.length,
  featuredProjectsCount: projects.length,
  additionalProjectsCount: additionalProjects.length,
  credentialsCount: certifications.length,
  researchCount: researchPapers.length,
  coursesCount: coursework.length,
  volunteeringHours: VOLUNTEERING_HOURS,
};
