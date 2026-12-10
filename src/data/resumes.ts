import { getCourseTitlesByCodes } from './coursework';
import { PROJECT_LINKS } from './projectLinks';

export type ResumeRoleId =
  | 'sde'
  | 'fullstack'
  | 'frontend'
  | 'backend'
  | 'aiml'
  | 'genai'
  | 'data'
  | 'business'
  | 'product-analyst'
  | 'apm';

export type ResumeProjectEntry = {
  title: string;
  subtitle: string;
  period: string;
  status?: string;
  stackLabel?: string;
  stack: string;
  liveUrl?: string;
  github?: string;
  bullets: string[];
};

export type ResumeSkillGroup = {
  label: string;
  items: string;
};

export type ResumeEducationEntry = {
  institution: string;
  qualification: string;
  period: string;
};

export type ResumeTrainingCertEntry = {
  title: string;
  issuer: string;
  date: string;
};

export type ResumeResearchEntry = {
  title: string;
  metaLine: string;
  description: string;
  methodsLine: string;
};

export type ResumeVariant = {
  id: ResumeRoleId;
  shortLabel: string;
  roleTitle: string;
  trackDescription: string;
  filename: string;
  pdfPath: string;
  previewImage: string;
  summary: string;
  skills: ResumeSkillGroup[];
  relevantCoursework: string[];
  projects: ResumeProjectEntry[];
  certificationsAndTraining: ResumeTrainingCertEntry[];
  includeResearch: boolean;
  highlights?: string[];
};

/** Normalizes any Unicode en/em dash (U+2013, U+2014) to standard ASCII hyphen. */
export function normalizeAsciiHyphens(text: string): string {
  return text.replace(/[\u2013\u2014]/g, '-');
}

export function formatProjectHeader(title: string, subtitle: string): string {
  return normalizeAsciiHyphens(`${title} - ${subtitle}`);
}

export function formatEducationLine(entry: ResumeEducationEntry): string {
  return normalizeAsciiHyphens(entry.qualification);
}

export function formatResumeCertification(cert: ResumeTrainingCertEntry): string {
  return normalizeAsciiHyphens(`${cert.title} | ${cert.issuer} | ${cert.date}`);
}

/**
 * Dedicated ATS resume contact configuration.
 * Strictly excludes coding profiles (LeetCode, GeeksforGeeks, CodeChef, Codeforces)
 * and fixed professional designations.
 */
export const resumeContact = {
  fullName: 'SHUBHAM SHRIVASTAVA',
  phone: '+91 7354255105',
  phoneHref: 'tel:+917354255105',
  email: 'shubhambandhovar@gmail.com',
  emailHref: 'mailto:shubhambandhovar@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/shubham-shrivastava15/',
  linkedinLabel: 'LinkedIn',
  githubUrl: 'https://github.com/shubhambandhovar',
  githubLabel: 'GitHub',
  location: 'India',
} as const;

export const resumeEducation: ResumeEducationEntry[] = [
  {
    institution: 'Lovely Professional University (LPU)',
    qualification: 'Bachelor of Technology in Computer Science and Engineering | CGPA: 7.39/10',
    period: '2022 - 2026',
  },
  {
    institution: 'Class XII (Senior Secondary)',
    qualification: 'MP Board | Physics, Chemistry and Mathematics (PCM) | 65%',
    period: '2020 - 2021',
  },
  {
    institution: 'Class X (Matriculation)',
    qualification: 'CBSE Board | 50.2%',
    period: '2017 - 2018',
  },
];

export const resumeResearch: ResumeResearchEntry = {
  title:
    'Smart Crop Advisory System for Small and Marginal Farmers Using Clustering and Fuzzy Membership',
  metaLine: 'First Author | Collaborative Academic Research | Lovely Professional University',
  description:
    'Explored a hybrid machine learning approach combining supervised classification, K-Means clustering, and fuzzy membership scoring to generate interpretable crop recommendations using soil nutrient and environmental data.',
  methodsLine:
    'Methods: Logistic Regression, Decision Tree, Random Forest, AdaBoost, K-Means Clustering, Fuzzy Membership Scoring',
};

const DATES = {
  helpora: 'Dec 2026 - Present',
  bandhovar: 'Oct 2026 - Nov 2026',
  devboost: 'Aug 2026 - Sep 2026',
  canvasflow: 'Dec 2025 - Jan 2026',
  medszop: 'Jun 2025 - Mar 2026',
  covid19: 'Oct 2024 - Nov 2024',
  airbnb: 'Oct 2024 - Nov 2024',
  storeData: 'Apr 2024 - May 2024',
} as const;

const CERT = {
  cipherDsa: {
    title: 'Data Structures & Algorithms',
    issuer: 'CipherSchools',
    date: 'Jan - Feb 2025',
  },
  cipherMern: {
    title: 'MERN Stack',
    issuer: 'CipherSchools',
    date: 'Jul 2025',
  },
  iamneoOop: {
    title: 'Object Oriented Programming',
    issuer: 'LPU & iamneo',
    date: 'Jan 2024',
  },
  iamneoDsa: {
    title: 'Data Structures and Algorithm',
    issuer: 'LPU & iamneo',
    date: 'Jan 2024',
  },
  nptelCloud: {
    title: 'Cloud Computing',
    issuer: 'IIT Kharagpur (NPTEL)',
    date: 'Jul - Oct 2024',
  },
  googleNetwork: {
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google (Coursera)',
    date: 'Nov 2023',
  },
  stanfordMl: {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'Stanford University & DeepLearning.AI',
    date: 'Oct 2024',
  },
  infosysGenAi: {
    title: 'Generative models for developers',
    issuer: 'Infosys Springboard',
    date: 'May 2025',
  },
  vanderbiltPrompt: {
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Vanderbilt University (Coursera)',
    date: 'Feb 2024',
  },
  dlaiGenAi: {
    title: 'Generative AI for Everyone',
    issuer: 'DeepLearning.AI (Coursera)',
    date: 'Jan 2024',
  },
  sapAnalyst: {
    title: 'SAP Certified - Data Analyst - SAP Analytics Cloud',
    issuer: 'SAP',
    date: 'Feb 2026 - Feb 2027',
  },
  tableauAnalysis: {
    title: 'Data Analysis with Tableau',
    issuer: 'Tableau Learning Partner (Coursera)',
    date: 'Nov 2024',
  },
  excelSpec: {
    title: 'Excel Skills for Business Specialization',
    issuer: 'Macquarie University (Coursera)',
    date: 'Mar 2024',
  },
  jhuR: {
    title: 'R Programming',
    issuer: 'Johns Hopkins University (Coursera)',
    date: 'Feb 2024',
  },
  cuAgile: {
    title: 'Agile Project Management',
    issuer: 'University of Colorado Boulder (Coursera)',
    date: 'Apr 2026',
  },
  cuPmFoundations: {
    title: 'Project Management: Foundations and Initiation',
    issuer: 'University of Colorado Boulder (Coursera)',
    date: 'Apr 2026',
  },
  lpuMaster26: {
    title: 'MASTER 26: The Art to Decode All Placement Interviews',
    issuer: 'Lovely Professional University',
    date: 'Jun 2024',
  },
} satisfies Record<string, ResumeTrainingCertEntry>;

export const resumeVariants: ResumeVariant[] = [
  // RESUME 01 - Software Development Engineer
  {
    id: 'sde',
    shortLabel: 'SDE',
    roleTitle: 'Software Development Engineer',
    trackDescription:
      'A tailored resume highlighting software engineering, algorithms, system design fundamentals, and full-stack project execution.',
    filename: 'Shubham_Shrivastava_Software_Development_Engineer.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_Software_Development_Engineer.pdf',
    previewImage: '/assets/resumes-preview/sde.png',
    summary:
      'Computer Science and Engineering graduate with foundations in Java, Python, JavaScript, DSA, OOP, and system design. Experienced through projects in full-stack development, real-time systems, REST APIs, and AI-integrated workflows focused on reliable software.',
    skills: [
      { label: 'Programming Languages', items: 'Java, Python, JavaScript (ES6+), TypeScript, SQL' },
      { label: 'Frontend Development', items: 'React.js, HTML5, CSS3, Tailwind CSS, Bootstrap, React Router, Redux Toolkit (Familiar)' },
      { label: 'Backend Development', items: 'Node.js, Express.js, FastAPI, REST APIs, Socket.IO, WebSockets, JWT, OAuth 2.0' },
      { label: 'Databases', items: 'MongoDB, MySQL, Database Design, Data Modeling, Indexing Fundamentals' },
      { label: 'CS & System Design', items: 'DSA, OOP, DBMS, OS, Computer Networks, HLD/LLD (Fundamentals), Client-Server Architecture' },
      { label: 'Developer Tools & DevOps', items: 'Git, GitHub, Docker, Nginx, Linux, Testing, Debugging' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['CSE205', 'CSE202', 'CSE408', 'CSE316', 'INT306', 'CSE306', 'CSE320']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed Architecture',
        stack: 'Modular Architecture, Geolocation Matching, REST APIs, WebSockets',
        bullets: [
          'Defined proposed multi-role workflows, booking states, location matching, and verification safeguards.',
        ],
      },
      {
        title: 'Bandhovar Tech',
        subtitle: 'Software Solutions & Digital Services Platform',
        period: DATES.bandhovar,
        stack: 'React.js, Vite, Tailwind CSS, React Router, Redux, Node.js, Express.js, MongoDB, JWT',
        github: PROJECT_LINKS.bandhovarTech.github,
        liveUrl: PROJECT_LINKS.bandhovarTech.liveUrl,
        bullets: [
          'Built a responsive software solutions platform with service catalogs, inquiry routing, and role-aware REST APIs.',
        ],
      },
      {
        title: 'DevBoost AI',
        subtitle: 'AI-Powered Developer Productivity Platform',
        period: DATES.devboost,
        stack: 'React 19, Vite, Tailwind CSS, React Router, Node.js, Express.js, Gemini API',
        github: PROJECT_LINKS.devboostAi.github,
        liveUrl: PROJECT_LINKS.devboostAi.liveUrl,
        bullets: [
          'Engineered modular React interfaces with interactive previews, auth-aware routing, and Express endpoints.',
        ],
      },
      {
        title: 'CanvasFlow AI',
        subtitle: 'AI-Powered Real-Time Collaborative Whiteboard',
        period: DATES.canvasflow,
        stack: 'React 19, Konva.js, FastAPI, Python, Socket.IO, MongoDB, JWT, Google OAuth, Gemini API, Docker, Nginx',
        github: PROJECT_LINKS.canvasflowAi.github,
        liveUrl: PROJECT_LINKS.canvasflowAi.liveUrl,
        bullets: [
          'Built a multi-user whiteboard combining React/Konva.js with async FastAPI + Socket.IO, OAuth/JWT, MongoDB, and Docker/Nginx.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'React.js, JavaScript, Node.js, Express.js, MongoDB, REST APIs, Tailwind CSS, JWT',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Developed MERN healthcare REST APIs and RBAC views across customer, pharmacy, delivery, and admin workflows while scoping MediVault.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.cipherDsa, CERT.cipherMern, CERT.nptelCloud, CERT.iamneoOop],
    includeResearch: true,
  },

  // RESUME 02 - Full-Stack Developer
  {
    id: 'fullstack',
    shortLabel: 'Full-Stack',
    roleTitle: 'Full-Stack Developer',
    trackDescription:
      'A tailored resume emphasizing end-to-end MERN stack development, TypeScript, real-time APIs, authentication, and deployment.',
    filename: 'Shubham_Shrivastava_Full_Stack_Developer.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_Full_Stack_Developer.pdf',
    previewImage: '/assets/resumes-preview/fullstack.png',
    summary:
      'Computer Science and Engineering graduate with project experience in MERN stack development, TypeScript, REST APIs, database modeling, authentication, and responsive UI engineering. Experienced in building interactive frontend interfaces, backend services, and real-time collaboration workflows.',
    skills: [
      { label: 'Frontend Development', items: 'React.js, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Shadcn UI, React Router, Context API, Konva.js' },
      { label: 'Backend & Real-Time', items: 'Node.js, Express.js, FastAPI, REST APIs, Socket.IO, WebSockets, JWT Authentication, OAuth 2.0, RBAC' },
      { label: 'Databases', items: 'MongoDB, MySQL, SQL, Schema Design, Data Modeling, Indexing Fundamentals' },
      { label: 'DevOps & Tooling', items: 'Git, GitHub, Docker, Docker Compose, Nginx, Vercel, Postman, Linux, Responsive Design' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['CSEB408', 'CSE326', 'CSE320', 'INT306', 'CSE202', 'CSE306']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed Stack',
        stack: 'React / Next.js Web & Mobile Clients, Modular API Services, Geolocation & Real-Time Workflows',
        bullets: [
          'Defined end-to-end full-stack architecture, customer/partner/admin role workflows, and booking state transitions for an on-demand assistance marketplace concept.',
        ],
      },
      {
        title: 'Bandhovar Tech',
        subtitle: 'Software Solutions & Digital Services Platform',
        period: DATES.bandhovar,
        stack: 'React.js, Vite, Tailwind CSS, React Router, Redux, Node.js, Express.js, MongoDB, JWT',
        github: PROJECT_LINKS.bandhovarTech.github,
        liveUrl: PROJECT_LINKS.bandhovarTech.liveUrl,
        bullets: [
          'Built responsive frontend views and structured requirement-inquiry flows backed by Express.js REST endpoints, MongoDB persistence, and JWT validation.',
        ],
      },
      {
        title: 'DevBoost AI',
        subtitle: 'AI-Powered Developer Productivity Platform',
        period: DATES.devboost,
        stack: 'React 19, Vite, JavaScript, Tailwind CSS, React Router, Node.js, Express.js, Gemini API',
        github: PROJECT_LINKS.devboostAi.github,
        liveUrl: PROJECT_LINKS.devboostAi.liveUrl,
        bullets: [
          'Developed a responsive multi-route React UI with interactive previews integrated with modular Node.js and Express REST controllers.',
        ],
      },
      {
        title: 'CanvasFlow AI',
        subtitle: 'AI-Powered Real-Time Collaborative Whiteboard',
        period: DATES.canvasflow,
        stack: 'React 19, Konva.js, Tailwind CSS, Shadcn UI, FastAPI, Socket.IO, MongoDB, JWT, OAuth, Docker, Nginx',
        github: PROJECT_LINKS.canvasflowAi.github,
        liveUrl: PROJECT_LINKS.canvasflowAi.liveUrl,
        bullets: [
          'Built interactive Konva.js canvas editing synced over Socket.IO with FastAPI + MongoDB Motor, JWT/Google OAuth, Gemini API, and Docker + Nginx.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'MongoDB, Express.js, React.js, Node.js, Tailwind CSS, REST APIs, JWT, Razorpay',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Built MERN medicine search, cart/checkout APIs, JWT RBAC multi-role dashboards, and OCR pipelines while scoping planned MediVault extensions.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.cipherMern, CERT.cipherDsa, CERT.nptelCloud, CERT.iamneoDsa],
    includeResearch: false,
    highlights: [
      'Completed LPU & iamneo 72-hour OOP & DSA certifications plus 40h BRASS SANSTHAAN Community Volunteering.',
    ],
  },

  // RESUME 03 - Frontend Developer
  {
    id: 'frontend',
    shortLabel: 'Frontend',
    roleTitle: 'Frontend Developer',
    trackDescription:
      'A tailored resume highlighting React.js component architecture, TypeScript, Tailwind CSS, responsive design, and interactive UI state.',
    filename: 'Shubham_Shrivastava_Frontend_Developer.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_Frontend_Developer.pdf',
    previewImage: '/assets/resumes-preview/frontend.png',
    summary:
      'Computer Science and Engineering graduate with practical experience in React.js, JavaScript, TypeScript, HTML5, CSS3, and responsive UI engineering. Focused on reusable component architecture, intuitive interactive web applications, accessibility, and clean frontend integration.',
    skills: [
      { label: 'Core Languages', items: 'JavaScript (ES6+), TypeScript, HTML5, CSS3' },
      { label: 'Frameworks & UI Libraries', items: 'React.js, React Router, Tailwind CSS, Bootstrap, Shadcn UI, Konva.js' },
      { label: 'State & UI Architecture', items: 'Component-Based Architecture, React Hooks, Context API, Redux Toolkit (Familiar), Responsive Web Design, Accessibility' },
      { label: 'Integration & Tooling', items: 'REST API Integration, Socket.IO Client, Vite, Git, GitHub, Chrome DevTools' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['CSEB408', 'CSE326', 'CSE101', 'CSE320', 'CSE202']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed UI Scope',
        stack: 'Responsive Web & Mobile Interfaces, Customer Booking Flows, Tracking & Safety UX',
        bullets: [
          'Planned customer booking journeys, real-time tracking interface states, and accessible safety confirmation flows for urgent mobile assistance.',
        ],
      },
      {
        title: 'Bandhovar Tech',
        subtitle: 'Software Solutions & Digital Services Platform',
        period: DATES.bandhovar,
        stack: 'React.js, Vite, Tailwind CSS, React Router, Redux, Responsive Design',
        github: PROJECT_LINKS.bandhovarTech.github,
        liveUrl: PROJECT_LINKS.bandhovarTech.liveUrl,
        bullets: [
          'Designed responsive multi-breakpoint layouts, structured service catalogs, and accessible inquiry workflows with client-side validation.',
        ],
      },
      {
        title: 'DevBoost AI',
        subtitle: 'AI-Powered Developer Productivity Platform',
        period: DATES.devboost,
        stack: 'React 19, JavaScript, Vite, Tailwind CSS, React Router',
        github: PROJECT_LINKS.devboostAi.github,
        liveUrl: PROJECT_LINKS.devboostAi.liveUrl,
        bullets: [
          'Built a component-driven landing experience, interactive product previews, and authentication-aware React Router navigation.',
        ],
      },
      {
        title: 'CanvasFlow AI',
        subtitle: 'AI-Powered Real-Time Collaborative Whiteboard',
        period: DATES.canvasflow,
        stack: 'React 19, Konva.js, Tailwind CSS, Shadcn UI, Socket.IO Client',
        github: PROJECT_LINKS.canvasflowAi.github,
        liveUrl: PROJECT_LINKS.canvasflowAi.liveUrl,
        bullets: [
          'Developed an interactive Konva.js drawing canvas supporting shapes, text annotations, and live state updates via Socket.IO client listeners.',
          'Built modular toolbar controls using Tailwind CSS and Shadcn UI with OAuth sign-in state and shareable workspace modals.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'React.js, JavaScript, Tailwind CSS, REST API Integration, Role-Separated UI Views',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Built responsive views for medicine discovery, cart flows, prescription upload, and multi-role customer, pharmacy, delivery, and admin portals.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.cipherMern, CERT.cipherDsa, CERT.iamneoOop, CERT.lpuMaster26],
    includeResearch: false,
    highlights: [
      'Applied responsive cross-viewport verification, keyboard navigation, and modular component reuse across five web applications.',
    ],
  },

  // RESUME 04 - Backend Developer
  {
    id: 'backend',
    shortLabel: 'Backend',
    roleTitle: 'Backend Developer',
    trackDescription:
      'A tailored resume focusing on Node.js, Express.js, Python FastAPI, REST APIs, WebSockets, database design, auth, and Docker.',
    filename: 'Shubham_Shrivastava_Backend_Developer.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_Backend_Developer.pdf',
    previewImage: '/assets/resumes-preview/backend.png',
    summary:
      'Computer Science and Engineering graduate with project experience in Node.js, Express.js, Python, FastAPI, REST APIs, database management, authentication, and real-time communication. Strong foundation in client-server architecture, backend system design fundamentals, and containerized services.',
    skills: [
      { label: 'Backend Runtimes & Frameworks', items: 'Node.js, Express.js, Python, FastAPI, Java, REST APIs' },
      { label: 'Real-Time, Auth & Security', items: 'WebSockets, Socket.IO, JWT Authentication, OAuth 2.0, Role-Based Access Control, Input Validation & Error Handling' },
      { label: 'Databases & System Design', items: 'MongoDB, MySQL, SQL, Database Design, Indexing Fundamentals, Client-Server Architecture, HLD/LLD (Fundamentals)' },
      { label: 'Infrastructure & Networking', items: 'Docker, Docker Compose, Nginx, Linux, Computer Networks (TCP/IP), Cloud Fundamentals, Git, Postman' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['INT306', 'CSE316', 'CSE306', 'CSE205', 'CSE310', 'INT315', 'CSE320']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed Backend Design',
        stack: 'Modular API Gateway, Geospatial Matching, Async Queues, Audit Logging',
        bullets: [
          'Architected a proposed modular monolith backend, booking state machine, OTP verification workflows, and partner verification schema.',
        ],
      },
      {
        title: 'Bandhovar Tech',
        subtitle: 'Software Solutions & Digital Services Platform',
        period: DATES.bandhovar,
        stack: 'Node.js, Express.js, MongoDB, Mongoose, JWT Authentication, RBAC Middleware',
        github: PROJECT_LINKS.bandhovarTech.github,
        liveUrl: PROJECT_LINKS.bandhovarTech.liveUrl,
        bullets: [
          'Built structured REST endpoints, inquiry validation controllers, and role-governed API routes persisted in MongoDB.',
        ],
      },
      {
        title: 'DevBoost AI',
        subtitle: 'AI-Powered Developer Productivity Platform',
        period: DATES.devboost,
        stack: 'Node.js, Express.js, REST APIs, Auth Middleware, Gemini API Integration',
        github: PROJECT_LINKS.devboostAi.github,
        liveUrl: PROJECT_LINKS.devboostAi.liveUrl,
        bullets: [
          'Implemented modular Express REST controllers managing request validation and AI provider integration endpoints.',
        ],
      },
      {
        title: 'CanvasFlow AI',
        subtitle: 'AI-Powered Real-Time Collaborative Whiteboard',
        period: DATES.canvasflow,
        stack: 'Python, FastAPI, Python-SocketIO, MongoDB Motor, JWT, Google OAuth, Gemini API, Docker, Nginx',
        github: PROJECT_LINKS.canvasflowAi.github,
        liveUrl: PROJECT_LINKS.canvasflowAi.liveUrl,
        bullets: [
          'Engineered an async ASGI backend pairing FastAPI REST routes with Socket.IO rooms for board joining, object locking, and state sync.',
          'Integrated async MongoDB Motor persistence, JWT and Google OAuth verification, Gemini endpoints, and Docker + Nginx reverse proxy configuration.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'Node.js, Express.js, MongoDB, JWT, RBAC, REST APIs, Tesseract.js, Razorpay',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Designed multi-role Express APIs and MongoDB collections separating Customer, Pharmacy, Delivery, and Admin permissions with JWT authentication.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.cipherMern, CERT.nptelCloud, CERT.cipherDsa, CERT.googleNetwork],
    includeResearch: false,
    highlights: [
      'Grounded in Distributed Systems concepts, DBMS, Operating Systems, TCP/IP networking (Google Coursera), and containerized API setup.',
    ],
  },

  // RESUME 05 - AI/ML Engineer
  {
    id: 'aiml',
    shortLabel: 'AI / ML',
    roleTitle: 'AI/ML Engineer',
    trackDescription:
      'A tailored resume highlighting Python, supervised machine learning, K-Means clustering, fuzzy logic research, and applied AI APIs.',
    filename: 'Shubham_Shrivastava_AI_ML_Engineer.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_AI_ML_Engineer.pdf',
    previewImage: '/assets/resumes-preview/aiml.png',
    summary:
      'Computer Science and Engineering graduate with a foundation in Python, machine learning, data preprocessing, predictive modeling, and model evaluation. Academic research and project experience spanning classification, clustering, fuzzy logic, and AI API integration with continued study in deep learning.',
    skills: [
      { label: 'Machine Learning & Data', items: 'Python, NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn, Preprocessing, Feature Engineering' },
      { label: 'Modeling & Evaluation', items: 'Supervised/Unsupervised ML, Regression, Classification, K-Means Clustering, Fuzzy Logic, Precision/Recall/F1' },
      { label: 'Applied AI & Integration', items: 'LLM API Integration, Google Gemini API, OCR Pipelines, Prompt Engineering, Structured Outputs' },
      { label: 'Engineering & Big Data', items: 'FastAPI, Node.js, MongoDB, SQL, Apache Spark Fundamentals, Git, Docker' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['INT108', 'INT426', 'INT234', 'MTH302', 'INT232', 'INT312']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed AI Scope',
        stack: 'NLP Intent Parsing, Multi-Factor Matching Logic, Responsible AI Guardrails',
        bullets: [
          'Designed proposed NLP request parsing workflows, multi-factor partner scoring criteria, and guardrails requiring human confirmation.',
        ],
      },
      {
        title: 'DevBoost AI',
        subtitle: 'AI-Powered Developer Productivity Platform',
        period: DATES.devboost,
        stack: 'React 19, Node.js, Express.js, Gemini API, Prompt Integration',
        github: PROJECT_LINKS.devboostAi.github,
        liveUrl: PROJECT_LINKS.devboostAi.liveUrl,
        bullets: [
          'Developed an AI-enabled application architecture integrating backend API controllers with interactive developer workflows.',
        ],
      },
      {
        title: 'CanvasFlow AI',
        subtitle: 'AI-Powered Real-Time Collaborative Whiteboard',
        period: DATES.canvasflow,
        stack: 'Python, FastAPI, Gemini API, React 19, Socket.IO, MongoDB',
        github: PROJECT_LINKS.canvasflowAi.github,
        liveUrl: PROJECT_LINKS.canvasflowAi.liveUrl,
        bullets: [
          'Integrated Gemini API capabilities within a Python FastAPI service alongside real-time multi-user canvas synchronization.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'Tesseract.js OCR, Gemini API, Node.js, Express.js, React.js, MongoDB',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Implemented prescription OCR text extraction paired with Gemini-assisted structured parsing while scoping planned health-guidance modules.',
        ],
      },
      {
        title: 'COVID-19 Case Classification',
        subtitle: 'Predictive Analytics Using KNN and Naive Bayes',
        period: DATES.covid19,
        stack: 'R, caret, class (k=5), e1071, pROC, ROCR',
        github: PROJECT_LINKS.covid19.github,
        bullets: [
          'Built binary High/Low classification pipelines on Indian COVID-19 records using median thresholding, 70/30 split, confusion matrices, and ROC/AUC evaluation.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.stanfordMl, CERT.infosysGenAi, CERT.vanderbiltPrompt, CERT.dlaiGenAi],
    includeResearch: true,
  },

  // RESUME 06 - Generative AI Engineer
  {
    id: 'genai',
    shortLabel: 'GenAI',
    roleTitle: 'Generative AI Engineer',
    trackDescription:
      'A tailored resume emphasizing large language models, prompt engineering, Gemini API integration, and structured AI applications.',
    filename: 'Shubham_Shrivastava_Generative_AI_Engineer.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_Generative_AI_Engineer.pdf',
    previewImage: '/assets/resumes-preview/genai.png',
    summary:
      'Computer Science and Engineering graduate with knowledge of generative AI, large language models, prompt engineering, and AI API integration. Project experience in developing AI-enabled web applications, while expanding practical skills in retrieval-augmented generation, tool calling, and agentic workflows.',
    skills: [
      { label: 'Generative AI & LLMs', items: 'Generative AI, LLMs, Prompt Engineering, Few-Shot Prompting, Structured Outputs, Google Gemini API' },
      { label: 'AI App Architecture', items: 'AI API Integration, FastAPI, Express.js, REST APIs, Input/Output Validation, OCR + LLM Pipelines' },
      { label: 'Expanding GenAI Stack (Learning)', items: 'RAG Fundamentals, Embeddings, Vector Databases, Tool Calling, MCP, Agentic Workflows, Guardrails' },
      { label: 'Core Engineering', items: 'Python, JavaScript, TypeScript, React.js, MongoDB, SQL, Docker, Git' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['INT426', 'INT108', 'INT234', 'CSE205', 'MTH302', 'INT315']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed GenAI Scope',
        stack: 'Conversational AI Concierge, Structured Task Extraction, AI Guardrails',
        bullets: [
          'Defined proposed conversational booking flows extracting structured task entities with strict safety guardrails preventing unconfirmed actions.',
        ],
      },
      {
        title: 'Bandhovar Tech',
        subtitle: 'Software Solutions & Digital Services Platform',
        period: DATES.bandhovar,
        stack: 'React.js, Vite, Tailwind CSS, Node.js, Express.js, MongoDB',
        github: PROJECT_LINKS.bandhovarTech.github,
        liveUrl: PROJECT_LINKS.bandhovarTech.liveUrl,
        bullets: [
          'Structured digital solution service views and interactive client requirement discovery flows.',
        ],
      },
      {
        title: 'DevBoost AI',
        subtitle: 'AI-Powered Developer Productivity Platform',
        period: DATES.devboost,
        stack: 'React 19, Node.js, Express.js, REST APIs, Google Gemini API',
        github: PROJECT_LINKS.devboostAi.github,
        liveUrl: PROJECT_LINKS.devboostAi.liveUrl,
        bullets: [
          'Built a developer productivity application pairing an interactive preview UI with extensible Express routes for LLM-assisted tools.',
        ],
      },
      {
        title: 'CanvasFlow AI',
        subtitle: 'AI-Powered Real-Time Collaborative Whiteboard',
        period: DATES.canvasflow,
        stack: 'FastAPI, Python, Gemini API, React 19, Konva.js, Socket.IO, MongoDB',
        github: PROJECT_LINKS.canvasflowAi.github,
        liveUrl: PROJECT_LINKS.canvasflowAi.liveUrl,
        bullets: [
          'Integrated Gemini API generation endpoints directly inside a Python FastAPI backend powering collaborative board ideation.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'Google Gemini API, Tesseract.js OCR, Node.js, Express.js, React.js, MongoDB',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Built an OCR-to-Gemini structured extraction pipeline converting uploaded prescription images into validated medication entities.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.infosysGenAi, CERT.vanderbiltPrompt, CERT.dlaiGenAi, CERT.stanfordMl],
    includeResearch: true,
  },

  // RESUME 07 - Data Analyst
  {
    id: 'data',
    shortLabel: 'Data Analyst',
    roleTitle: 'Data Analyst',
    trackDescription:
      'A tailored resume highlighting SQL, Python, SAP Analytics Cloud, Tableau, Excel modeling, EDA, and research data analysis.',
    filename: 'Shubham_Shrivastava_Data_Analyst.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_Data_Analyst.pdf',
    previewImage: '/assets/resumes-preview/data.png',
    summary:
      'Computer Science and Engineering graduate with knowledge of SQL, Python, Excel, Tableau, SAP Analytics Cloud, and data visualization. Experienced through academic research and technical projects in data preprocessing, exploratory analysis, predictive modeling, and structured reporting.',
    skills: [
      { label: 'Analytics & Querying', items: 'SQL, Python, Pandas, NumPy, R Programming, Microsoft Excel (Formulas, Validation, Forecasting, Dashboards)' },
      { label: 'BI & Visualization', items: 'SAP Analytics Cloud, Tableau, Matplotlib, Seaborn, Power BI (Basics), Data Storytelling, KPI Analysis' },
      { label: 'Data Methods & Statistics', items: 'Data Cleaning, Exploratory Data Analysis (EDA), Statistical Fundamentals, Data Modeling, Predictive Analytics' },
      { label: 'Databases & Big Data Exposure', items: 'MySQL, MongoDB, Apache Spark & Spark SQL (Fundamentals)' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['INT233', 'INT234', 'MTH302', 'INT306', 'INT217', 'INT232']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed Analytics Framework',
        stack: 'Conversion, Utilization, Response Time & Geographic Demand KPIs',
        bullets: [
          'Defined proposed booking conversion, arrival time, partner utilization, and demand heatmap KPIs.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'MongoDB Schema Modeling, Structured Prescription Extraction, Multi-Role Operations',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Structured multi-role catalog, order, and parsed prescription schemas separating verified and planned features.',
        ],
      },
      {
        title: 'COVID-19 Case Classification',
        subtitle: 'Predictive Analytics Using KNN and Naive Bayes',
        period: DATES.covid19,
        stack: 'R, KNN (k=5), Naive Bayes, Feature Normalization, ROC/AUC Evaluation',
        github: PROJECT_LINKS.covid19.github,
        bullets: [
          'Built KNN (k=5) and Naive Bayes classifiers on Indian COVID-19 CSV data using 70/30 split and ROC/AUC evaluation.',
        ],
      },
      {
        title: 'Airbnb - Tableau Project',
        subtitle: 'Airbnb Data Visualization & Exploratory Analytics',
        period: DATES.airbnb,
        stack: 'Tableau, AB_NYC_2019.csv, Calculated KPIs, Geographic & Heatmap Views',
        github: PROJECT_LINKS.airbnb.github,
        bullets: [
          'Built a 13-sheet Tableau workbook and dashboard exploring NYC listings by borough, room type, price, and reviews.',
        ],
      },
      {
        title: 'Store Data Analysis',
        subtitle: 'Retail Data Analysis Using Microsoft Excel',
        period: DATES.storeData,
        stack: 'Microsoft Excel, 6 Pivot Tables, Interactive Slicers, Multi-Sheet Dashboard',
        github: PROJECT_LINKS.storeData.github,
        bullets: [
          'Analyzed retail orders across 8 Excel tabs using 6 Pivot Tables and Month, Channel, and Category slicers.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.sapAnalyst, CERT.tableauAnalysis, CERT.excelSpec, CERT.jhuR],
    includeResearch: true,
  },

  // RESUME 08 - Business Analyst
  {
    id: 'business',
    shortLabel: 'Business Analyst',
    roleTitle: 'Business Analyst',
    trackDescription:
      'A tailored resume emphasizing requirements gathering, process modeling, functional documentation, SAP Analytics Cloud, and Excel analysis.',
    filename: 'Shubham_Shrivastava_Business_Analyst.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_Business_Analyst.pdf',
    previewImage: '/assets/resumes-preview/business.png',
    summary:
      'Computer Science and Engineering graduate with an understanding of requirement analysis, business workflows, data analytics, functional documentation, and software development. Experienced through projects in analyzing problems, defining solution requirements, and translating business needs into structured digital workflows.',
    skills: [
      { label: 'Business Analysis & Docs', items: 'Requirement Gathering & Analysis, Functional/Non-Functional Specs, BRD/FRD Concepts, Gap & Risk Analysis' },
      { label: 'Process & Agile Delivery', items: 'Business Process Modeling, Workflow & Stakeholder Analysis, Agile, SDLC, Acceptance Criteria, UAT Concepts' },
      { label: 'Data & BI Tooling', items: 'Microsoft Excel (Modeling & Forecasting), SQL, SAP Analytics Cloud, Tableau, Power BI (Basics), KPI Analysis' },
      { label: 'Technical Fluency', items: 'REST APIs, Databases (MySQL, MongoDB), MERN Web Architecture, System Design Fundamentals' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['CSEB422', 'PEA305', 'PEA306', 'INT234', 'INT233', 'MTH302', 'CSE320']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed BA Deliverables',
        stack: 'Functional Requirements, Workflow Mapping, Stakeholder Matrix, Operational KPIs',
        bullets: [
          'Authored problem definitions, functional/safety requirements, and multi-actor workflow maps spanning Customer, Partner, and Admin portals with risk controls.',
        ],
      },
      {
        title: 'Bandhovar Tech',
        subtitle: 'Software Solutions & Digital Services Platform',
        period: DATES.bandhovar,
        stack: 'Solution Planning, Service Information Architecture, Inquiry Workflows',
        github: PROJECT_LINKS.bandhovarTech.github,
        liveUrl: PROJECT_LINKS.bandhovarTech.liveUrl,
        bullets: [
          'Analyzed service-discovery friction and structured business inquiry journeys translating stakeholder requirements into clear digital categories.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'Multi-Role Process Modeling, RBAC Workflows, Pharmacy & Order Operations',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Mapped multi-party operational handoffs across customers, pharmacies, administrators, and delivery partners alongside functional scopes for MediVault.',
        ],
      },
      {
        title: 'Airbnb - Tableau Project',
        subtitle: 'Airbnb Data Visualization & Exploratory Analytics',
        period: DATES.airbnb,
        stack: 'Tableau, Exploratory Visual Analytics, Listing & Neighbourhood KPIs',
        github: PROJECT_LINKS.airbnb.github,
        bullets: [
          'Synthesized public NYC listing dimensions across 13 Tableau views and a unified dashboard to surface host, room-type, and pricing breakdowns.',
        ],
      },
      {
        title: 'Store Data Analysis',
        subtitle: 'Retail Data Analysis Using Microsoft Excel',
        period: DATES.storeData,
        stack: 'Microsoft Excel, Pivot Tables, Channel/Demographic Reporting, Slicers',
        github: PROJECT_LINKS.storeData.github,
        bullets: [
          'Built a multi-tab retail reporting workbook with 6 Pivot Tables and Month/Channel/Category slicers supporting structured business reporting.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.sapAnalyst, CERT.excelSpec, CERT.cuAgile, CERT.cuPmFoundations, CERT.tableauAnalysis],
    includeResearch: false,
    highlights: [
      'Completed MASTER 26 Professional Communication Certificate of Merit (LPU) and 40h BRASS SANSTHAAN Community Volunteering.',
    ],
  },

  // RESUME 09 - Product Analyst
  {
    id: 'product-analyst',
    shortLabel: 'Product Analyst',
    roleTitle: 'Product Analyst',
    trackDescription:
      'A tailored resume focusing on product metrics, KPI definition, funnel thinking, SQL/Tableau/SAP analytics, and user journeys.',
    filename: 'Shubham_Shrivastava_Product_Analyst.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_Product_Analyst.pdf',
    previewImage: '/assets/resumes-preview/product-analyst.png',
    summary:
      'Computer Science and Engineering graduate with foundations in SQL, Python, data analytics, business intelligence, and product development. Experienced in evaluating product metrics, user journeys, requirements, and marketplace KPIs to support data-informed product decisions.',
    skills: [
      { label: 'Product Analytics & Metrics', items: 'KPI Definition, Performance Analysis, Funnel & Retention Analysis, Segmentation, A/B Testing Fundamentals' },
      { label: 'Data & BI Stack', items: 'SQL, Python, Pandas, Microsoft Excel (Dashboards), SAP Analytics Cloud, Tableau, BI Reporting' },
      { label: 'Product & User Flows', items: 'User Journey Mapping, Feature Evaluation, Requirement Analysis, MVP Scoping, Agile' },
      { label: 'Technical Context', items: 'REST APIs, Databases (MySQL, MongoDB), Web Application Architecture' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['INT234', 'INT233', 'MTH302', 'INT306', 'CSEB422', 'PEA305']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed Product Metrics',
        stack: 'Marketplace KPIs, Conversion Funnel Planning, Supply-Demand Metrics',
        bullets: [
          'Defined proposed product, operational, and safety KPIs covering booking conversion, repeat usage, response SLA, and partner utilization.',
        ],
      },
      {
        title: 'DevBoost AI',
        subtitle: 'AI-Powered Developer Productivity Platform',
        period: DATES.devboost,
        stack: 'Interactive Preview Funnel, Auth-Aware CTAs, React & Express',
        github: PROJECT_LINKS.devboostAi.github,
        liveUrl: PROJECT_LINKS.devboostAi.liveUrl,
        bullets: [
          'Built interactive public previews allowing visitors to evaluate product workflows prior to account authentication.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'Healthcare Funnel Analysis, Multi-Role Product Workflows, MERN Stack',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Evaluated end-to-end patient discovery, prescription upload, pharmacy verification, and order tracking journeys across four platform roles.',
        ],
      },
      {
        title: 'Airbnb - Tableau Project',
        subtitle: 'Airbnb Data Visualization & Exploratory Analytics',
        period: DATES.airbnb,
        stack: 'Tableau, Marketplace Supply Analysis, Pricing & Host KPIs',
        github: PROJECT_LINKS.airbnb.github,
        bullets: [
          'Explored marketplace listing concentration, room-type distribution, and pricing bands across 13 Tableau sheets and an interactive dashboard.',
        ],
      },
      {
        title: 'Store Data Analysis',
        subtitle: 'Retail Data Analysis Using Microsoft Excel',
        period: DATES.storeData,
        stack: 'Microsoft Excel, Pivot Tables, Order-Channel & Cohort Slicers',
        github: PROJECT_LINKS.storeData.github,
        bullets: [
          'Analyzed retail order channels, fulfillment status, state ranking, and demographic dimensions using dynamic Excel slicers and 6 Pivot Tables.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.sapAnalyst, CERT.tableauAnalysis, CERT.excelSpec, CERT.cuAgile],
    includeResearch: true,
  },

  // RESUME 10 - Associate Product Manager
  {
    id: 'apm',
    shortLabel: 'APM',
    roleTitle: 'Associate Product Manager',
    trackDescription:
      'A tailored resume highlighting product discovery, MVP planning, feature prioritization, user journeys, agile delivery, and technical fluency.',
    filename: 'Shubham_Shrivastava_Associate_Product_Manager.pdf',
    pdfPath: '/assets/Shubham_Shrivastava_Associate_Product_Manager.pdf',
    previewImage: '/assets/resumes-preview/apm.png',
    summary:
      'Computer Science and Engineering graduate with a technical foundation and project exposure to product discovery, MVP planning, feature prioritization, user journeys, and software delivery. Focused on uniting technology, user needs, business goals, and analytical insights to build digital products.',
    skills: [
      { label: 'Product Management', items: 'Product Discovery, Strategy, Roadmapping, MVP Planning, Prioritization (RICE / MoSCoW), PRD & User Stories' },
      { label: 'UX, Delivery & Agile', items: 'Customer Journey Mapping, Problem Identification, Market Research, Agile, Scrum, Collaboration' },
      { label: 'Product Analytics & AI', items: 'KPI Definition, SAP Analytics Cloud, Excel Modeling, SQL, Generative AI Concepts, AI Product Design' },
      { label: 'Engineering Literacy', items: 'MERN Stack, REST APIs, Python FastAPI, System Design Fundamentals' },
    ],
    relevantCoursework: getCourseTitlesByCodes(['CSEB422', 'CSE320', 'INT234', 'INT233', 'CSE332', 'PEA305', 'PEA306']),
    projects: [
      {
        title: 'Helpora',
        subtitle: 'On-Demand Human Assistance & Safety Platform',
        period: DATES.helpora,
        status: 'In Planning & System Design',
        stackLabel: 'Proposed Product Scope',
        stack: 'Product Discovery, 6-Module MVP Scoping, 4-Phase Roadmap, Responsible AI Guardrails',
        bullets: [
          'Defined a 6-module assistance marketplace concept, 17-step customer/partner booking journeys, human-confirmed AI guardrails, 4-phase roadmap, and operational KPIs.',
        ],
      },
      {
        title: 'Bandhovar Tech',
        subtitle: 'Software Solutions & Digital Services Platform',
        period: DATES.bandhovar,
        stack: 'Digital Product Positioning, Service UX, Requirement Discovery Flows',
        github: PROJECT_LINKS.bandhovarTech.github,
        liveUrl: PROJECT_LINKS.bandhovarTech.liveUrl,
        bullets: [
          'Planned service information architecture and client-facing requirement capture journeys aligning business needs with technical solution options.',
        ],
      },
      {
        title: 'DevBoost AI',
        subtitle: 'AI-Powered Developer Productivity Platform',
        period: DATES.devboost,
        stack: 'Product-Led Onboarding, Feature Prioritization, Interactive Previews',
        github: PROJECT_LINKS.devboostAi.github,
        liveUrl: PROJECT_LINKS.devboostAi.liveUrl,
        bullets: [
          'Prioritized frictionless onboarding via interactive DOM previews on the public landing page connected to modular developer utilities.',
        ],
      },
      {
        title: 'CanvasFlow AI',
        subtitle: 'AI-Powered Real-Time Collaborative Whiteboard',
        period: DATES.canvasflow,
        stack: 'Collaboration Experience, Shareable Workspace Flows, Gemini AI Ideation',
        github: PROJECT_LINKS.canvasflowAi.github,
        liveUrl: PROJECT_LINKS.canvasflowAi.liveUrl,
        bullets: [
          'Designed multi-user board sharing, object-locking conflict prevention, and AI-assisted diagramming flows for distributed teams.',
        ],
      },
      {
        title: 'MedsZop',
        subtitle: "India's Smartest Health Companion",
        period: DATES.medszop,
        status: 'Core Implemented + Planned Modules',
        stack: 'Product Scoping, Multi-Persona Healthcare Journeys, Phased Execution Plan',
        github: PROJECT_LINKS.medszop.github,
        liveUrl: PROJECT_LINKS.medszop.liveUrl,
        bullets: [
          'Scoped phased healthcare delivery separating implemented e-pharmacy/OCR foundations from planned MediVault personal health records and AI guidance.',
        ],
      },
    ],
    certificationsAndTraining: [CERT.cuAgile, CERT.cuPmFoundations, CERT.sapAnalyst, CERT.excelSpec, CERT.dlaiGenAi],
    includeResearch: false,
    highlights: [
      'Authored First-Author Capstone Research Paper (Smart Crop Advisory System, LPU) and completed 40h community volunteering with BRASS SANSTHAAN.',
    ],
  },
];

export const defaultResumeRole: ResumeRoleId = 'sde';

export function getResumeVariant(role: ResumeRoleId): ResumeVariant {
  return resumeVariants.find((r) => r.id === role) ?? resumeVariants[0];
}
