export type CredentialCategory =
  | 'AI & Machine Learning'
  | 'Data Analytics & BI'
  | 'Software Engineering'
  | 'Cloud & Networking'
  | 'Project & Product Management'
  | 'Professional Development'
  | 'Volunteering';

export type CredentialFileType = 'pdf' | 'image';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  platform?: string;
  category: CredentialCategory;
  credentialType: string;
  issueDate?: string;
  completionDate?: string;
  startDate?: string;
  endDate?: string;
  expirationDate?: string;
  durationHours?: number;
  durationWeeks?: number;
  credentialId?: string;
  verificationUrl?: string;
  verificationPortal?: string;
  sourceFile: string;
  thumbnail: string;
  publicDocumentUrl: string;
  fileType: CredentialFileType;
  relevantTopics: string[];
  completedCourses?: string[];
  featured: boolean;
  displayOrder: number;
  year: string;
  issuerBadge: string;
  accent: string;
  note?: string;
}

export interface CredentialValidity {
  hasExpiration: boolean;
  isActive: boolean;
  label: string;
  expirationDateLabel?: string;
}

export const CREDENTIAL_CATEGORIES: readonly CredentialCategory[] = [
  'AI & Machine Learning',
  'Data Analytics & BI',
  'Software Engineering',
  'Cloud & Networking',
  'Project & Product Management',
  'Professional Development',
  'Volunteering',
] as const;

/** Compute dynamic date-based validity without hardcoding active status. */
export function getCredentialValidity(cert: Certification, now = new Date()): CredentialValidity {
  if (!cert.expirationDate) {
    return {
      hasExpiration: false,
      isActive: true,
      label: 'No Expiration',
    };
  }
  const expiry = new Date(`${cert.expirationDate}T23:59:59Z`);
  const isActive = now.getTime() <= expiry.getTime();
  const formatted = expiry.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return {
    hasExpiration: true,
    isActive,
    label: isActive ? `Active · Valid through ${formatted}` : `Expired · ${formatted}`,
    expirationDateLabel: formatted,
  };
}

export const certifications: Certification[] = [
  // CATEGORY 2 featured #1 overall: SAP Professional Certification
  {
    id: 'sap-data-analyst',
    title: 'SAP Certified - Data Analyst - SAP Analytics Cloud',
    issuer: 'SAP',
    platform: 'SAP / Credly',
    category: 'Data Analytics & BI',
    credentialType: 'Professional Certification',
    issueDate: 'February 7, 2026',
    expirationDate: '2027-02-08',
    verificationUrl: 'https://www.credly.com/badges/1dd629ae-3aa2-4254-8c67-5379dc77097f',
    sourceFile: 'SAP Certified - Data Analyst - SAP Analytics Cloud.pdf',
    thumbnail: '/thumbnails/sap-data-analyst.webp',
    publicDocumentUrl: '/certificates/data-analytics/sap-analytics-cloud-data-analyst.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'SAP Analytics Cloud',
      'Business Intelligence',
      'Data Analytics',
      'Enterprise Analytics',
    ],
    featured: true,
    displayOrder: 1,
    year: '2026',
    issuerBadge: 'SAP',
    accent: '#0ea5e9',
    note: 'Industry professional certification with credential-specific Credly verification and date-based validity.',
  },
  // CATEGORY 1 — ARTIFICIAL INTELLIGENCE & MACHINE LEARNING
  {
    id: 'supervised-ml',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'Stanford University & DeepLearning.AI',
    platform: 'Coursera',
    category: 'AI & Machine Learning',
    credentialType: 'Course Certificate',
    completionDate: 'October 18, 2024',
    credentialId: 'W44WY9FK7Y9O',
    verificationUrl: 'https://coursera.org/verify/W44WY9FK7Y9O',
    sourceFile: 'Coursera W44WY9FK7Y9O.pdf',
    thumbnail: '/thumbnails/supervised-ml.webp',
    publicDocumentUrl: '/certificates/ai-ml/supervised-machine-learning-stanford.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Machine Learning',
      'Supervised Learning',
      'Regression',
      'Classification',
    ],
    featured: true,
    displayOrder: 2,
    year: '2024',
    issuerBadge: 'SU',
    accent: '#e5132b',
  },
  {
    id: 'mern-cipherschools',
    title: 'MERN Stack',
    issuer: 'CipherSchools',
    platform: 'CipherSchools',
    category: 'Software Engineering',
    credentialType: 'Training Completion Certificate',
    startDate: 'July 2025',
    endDate: 'July 2025',
    completionDate: 'July 2025',
    credentialId: 'CS2025-14273',
    sourceFile: 'MERN.webp',
    thumbnail: '/thumbnails/mern-cipherschools.webp',
    publicDocumentUrl: '/certificates/software-engineering/mern-stack-cipherschools.webp',
    fileType: 'image',
    relevantTopics: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Full-Stack Development',
      'Web Application Development',
    ],
    featured: true,
    displayOrder: 3,
    year: '2025',
    issuerBadge: 'CS',
    accent: '#10b981',
    note: 'Includes original on-certificate verification QR code.',
  },
  {
    id: 'generative-models-infosys',
    title: 'Generative models for developers',
    issuer: 'Infosys',
    platform: 'Infosys Springboard',
    category: 'AI & Machine Learning',
    credentialType: 'Course Completion Certificate',
    completionDate: 'May 13, 2025',
    verificationPortal: 'https://verify.onwingspan.com',
    sourceFile: 'Generative models for developers.pdf',
    thumbnail: '/thumbnails/generative-models-infosys.webp',
    publicDocumentUrl: '/certificates/ai-ml/generative-models-infosys.pdf',
    fileType: 'pdf',
    relevantTopics: ['Generative AI', 'Generative Models', 'AI Development'],
    featured: true,
    displayOrder: 4,
    year: '2025',
    issuerBadge: 'IN',
    accent: '#0284c7',
    note: 'Scan the QR code printed on the original certificate via the Infosys Springboard portal to verify.',
  },
  {
    id: 'agile-pm-cu',
    title: 'Agile Project Management',
    issuer: 'University of Colorado Boulder',
    platform: 'Coursera',
    category: 'Project & Product Management',
    credentialType: 'Course Certificate',
    completionDate: 'April 18, 2026',
    credentialId: '1KBLTRXKQKAF',
    verificationUrl: 'https://coursera.org/verify/1KBLTRXKQKAF',
    sourceFile: 'Coursera 1KBLTRXKQKAF.pdf',
    thumbnail: '/thumbnails/agile-pm-cu.webp',
    publicDocumentUrl: '/certificates/project-management/agile-project-management.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Agile Methodologies',
      'Project Management',
      'Iterative Development',
      'Project Planning',
      'Team Collaboration',
    ],
    featured: true,
    displayOrder: 5,
    year: '2026',
    issuerBadge: 'CU',
    accent: '#f59e0b',
  },
  {
    id: 'tableau-analysis',
    title: 'Data Analysis with Tableau',
    issuer: 'Tableau Learning Partner',
    platform: 'Coursera',
    category: 'Data Analytics & BI',
    credentialType: 'Course Certificate',
    completionDate: 'November 8, 2024',
    credentialId: '56ZP60YPUJBY',
    verificationUrl: 'https://coursera.org/verify/56ZP60YPUJBY',
    sourceFile: 'Coursera 56ZP60YPUJBY.pdf',
    thumbnail: '/thumbnails/tableau-analysis.webp',
    publicDocumentUrl: '/certificates/data-analytics/data-analysis-with-tableau.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Tableau',
      'Data Visualization',
      'Data Analysis',
      'Business Intelligence',
    ],
    featured: true,
    displayOrder: 6,
    year: '2024',
    issuerBadge: 'TB',
    accent: '#f97316',
  },
  {
    id: 'cloud-computing-nptel',
    title: 'Cloud Computing',
    issuer: 'Indian Institute of Technology Kharagpur',
    platform: 'NPTEL / SWAYAM',
    category: 'Cloud & Networking',
    credentialType: 'NPTEL Online Certification',
    startDate: 'July 2024',
    endDate: 'October 2024',
    completionDate: 'Jul – Oct 2024',
    durationWeeks: 12,
    sourceFile: 'Cloud Computing.pdf',
    thumbnail: '/thumbnails/cloud-computing-nptel.webp',
    publicDocumentUrl: '/certificates/cloud-networking/cloud-computing-nptel.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Cloud Computing',
      'Cloud Infrastructure',
      'Distributed Computing',
      'Cloud Services',
    ],
    featured: true,
    displayOrder: 7,
    year: '2024',
    issuerBadge: 'IIT',
    accent: '#22d3ee',
    note: '12-week NPTEL programme with on-certificate verification QR code.',
  },
  {
    id: 'prompt-engineering-vanderbilt',
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Vanderbilt University',
    platform: 'Coursera',
    category: 'AI & Machine Learning',
    credentialType: 'Course Certificate',
    completionDate: 'February 23, 2024',
    credentialId: 'X7S8A438V4XT',
    verificationUrl: 'https://coursera.org/verify/X7S8A438V4XT',
    sourceFile: 'Week3(ii) - Week6 Coursera X7S8A438V4XT.pdf',
    thumbnail: '/thumbnails/prompt-engineering-vanderbilt.webp',
    publicDocumentUrl: '/certificates/ai-ml/prompt-engineering-vanderbilt.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Prompt Engineering',
      'Generative AI',
      'ChatGPT',
      'LLM Applications',
    ],
    featured: true,
    displayOrder: 8,
    year: '2024',
    issuerBadge: 'VU',
    accent: '#a855f7',
  },
  {
    id: 'excel-business-spec',
    title: 'Excel Skills for Business',
    issuer: 'Macquarie University',
    platform: 'Coursera',
    category: 'Data Analytics & BI',
    credentialType: 'Specialization Certificate (4 Courses)',
    completionDate: 'March 27, 2024',
    credentialId: 'SBVFDWHMTC7H',
    verificationUrl: 'https://coursera.org/verify/specialization/SBVFDWHMTC7H',
    sourceFile: 'Coursera SBVFDWHMTC7H.pdf',
    thumbnail: '/thumbnails/excel-business-spec.webp',
    publicDocumentUrl: '/certificates/data-analytics/excel-skills-for-business-specialization.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Microsoft Excel',
      'Advanced Formulas',
      'Data Validation',
      'Spreadsheet Automation',
      'Business Dashboards',
      'Data Modeling',
      'Forecasting',
      'Business Analytics',
    ],
    completedCourses: [
      'Excel Skills for Business: Essentials',
      'Excel Skills for Business: Intermediate I',
      'Excel Skills for Business: Intermediate II',
      'Excel Skills for Business: Advanced',
    ],
    featured: true,
    displayOrder: 9,
    year: '2024',
    issuerBadge: 'MQ',
    accent: '#22c55e',
    note: 'Awarded as a single 4-course Specialization Certificate.',
  },
  {
    id: 'dsa-cipherschools',
    title: 'Data Structures & Algorithms',
    issuer: 'CipherSchools',
    platform: 'CipherSchools',
    category: 'Software Engineering',
    credentialType: 'Training Completion Certificate',
    startDate: 'January 2025',
    endDate: 'February 2025',
    completionDate: 'Jan – Feb 2025',
    credentialId: 'CS2024-10759',
    sourceFile: 'DSA.webp',
    thumbnail: '/thumbnails/dsa-cipherschools.webp',
    publicDocumentUrl: '/certificates/software-engineering/dsa-cipherschools.webp',
    fileType: 'image',
    relevantTopics: [
      'Data Structures',
      'Algorithms',
      'Problem Solving',
      'Programming Fundamentals',
    ],
    featured: true,
    displayOrder: 10,
    year: '2025',
    issuerBadge: 'CS',
    accent: '#38bdf8',
    note: 'Includes original on-certificate verification QR code.',
  },
  {
    id: 'pm-foundations-cu',
    title: 'Project Management: Foundations and Initiation',
    issuer: 'University of Colorado Boulder',
    platform: 'Coursera',
    category: 'Project & Product Management',
    credentialType: 'Course Certificate',
    completionDate: 'April 18, 2026',
    credentialId: 'LJZLV0GORQ8B',
    verificationUrl: 'https://coursera.org/verify/LJZLV0GORQ8B',
    sourceFile: 'Coursera LJZLV0GORQ8B.pdf',
    thumbnail: '/thumbnails/pm-foundations-cu.webp',
    publicDocumentUrl: '/certificates/project-management/project-management-foundations.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Project Initiation',
      'Project Planning',
      'Project Management Fundamentals',
      'Stakeholder Management',
      'Project Scope',
    ],
    featured: true,
    displayOrder: 11,
    year: '2026',
    issuerBadge: 'CU',
    accent: '#eab308',
  },
  // Non-featured credentials (12–19)
  {
    id: 'genai-for-everyone',
    title: 'Generative AI for Everyone',
    issuer: 'DeepLearning.AI',
    platform: 'Coursera',
    category: 'AI & Machine Learning',
    credentialType: 'Course Certificate',
    completionDate: 'January 30, 2024',
    credentialId: 'M3DZCP6FMC4X',
    verificationUrl: 'https://coursera.org/verify/M3DZCP6FMC4X',
    sourceFile: 'Week1(ii) Coursera M3DZCP6FMC4X.pdf',
    thumbnail: '/thumbnails/genai-for-everyone.webp',
    publicDocumentUrl: '/certificates/ai-ml/generative-ai-for-everyone-deeplearningai.pdf',
    fileType: 'pdf',
    relevantTopics: ['Generative AI', 'AI Fundamentals', 'AI Applications'],
    featured: false,
    displayOrder: 12,
    year: '2024',
    issuerBadge: 'DL',
    accent: '#ec4899',
  },
  {
    id: 'r-programming-jhu',
    title: 'R Programming',
    issuer: 'Johns Hopkins University',
    platform: 'Coursera',
    category: 'Data Analytics & BI',
    credentialType: 'Course Certificate',
    completionDate: 'February 23, 2024',
    credentialId: 'LKDBXZ4ZG955',
    verificationUrl: 'https://coursera.org/verify/LKDBXZ4ZG955',
    sourceFile: 'R Programming Coursera LKDBXZ4ZG955.pdf',
    thumbnail: '/thumbnails/r-programming-jhu.webp',
    publicDocumentUrl: '/certificates/data-analytics/r-programming-johns-hopkins.pdf',
    fileType: 'pdf',
    relevantTopics: ['R Programming', 'Statistical Computing', 'Data Analysis'],
    featured: false,
    displayOrder: 13,
    year: '2024',
    issuerBadge: 'JHU',
    accent: '#3b82f6',
  },
  {
    id: 'oop-iamneo',
    title: 'Object Oriented Programming',
    issuer: 'Lovely Professional University & iamneo',
    platform: 'iamneo',
    category: 'Software Engineering',
    credentialType: 'Course Completion Certificate',
    startDate: 'July 28, 2023',
    endDate: 'November 21, 2023',
    issueDate: 'January 15, 2024',
    durationHours: 72,
    sourceFile: 'CSE202 IAMNEO_CERTIFICATE.pdf',
    thumbnail: '/thumbnails/oop-iamneo.webp',
    publicDocumentUrl: '/certificates/software-engineering/oop-lpu-iamneo.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Object-Oriented Programming',
      'Programming Fundamentals',
      'Software Development',
    ],
    featured: false,
    displayOrder: 14,
    year: '2024',
    issuerBadge: 'LPU',
    accent: '#6366f1',
  },
  {
    id: 'dsa-iamneo',
    title: 'Data Structures and Algorithm',
    issuer: 'Lovely Professional University & iamneo',
    platform: 'iamneo',
    category: 'Software Engineering',
    credentialType: 'Course Completion Certificate',
    startDate: 'July 28, 2023',
    endDate: 'November 21, 2023',
    issueDate: 'January 15, 2024',
    durationHours: 72,
    sourceFile: 'CSE205 IAMNEO_CERTIFICATE.pdf',
    thumbnail: '/thumbnails/dsa-iamneo.webp',
    publicDocumentUrl: '/certificates/software-engineering/dsa-lpu-iamneo.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Data Structures',
      'Algorithms',
      'Computational Problem Solving',
    ],
    featured: false,
    displayOrder: 15,
    year: '2024',
    issuerBadge: 'LPU',
    accent: '#8b5cf6',
  },
  {
    id: 'networking-google',
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google',
    platform: 'Coursera',
    category: 'Cloud & Networking',
    credentialType: 'Course Certificate',
    completionDate: 'November 30, 2023',
    credentialId: '5URM3N57RMYN',
    verificationUrl: 'https://coursera.org/verify/5URM3N57RMYN',
    sourceFile: 'shubham Coursera 5URM3N57RMYN.pdf',
    thumbnail: '/thumbnails/networking-google.webp',
    publicDocumentUrl: '/certificates/cloud-networking/bits-and-bytes-networking-google.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Computer Networking',
      'Network Protocols',
      'TCP/IP',
      'Network Infrastructure',
    ],
    featured: false,
    displayOrder: 16,
    year: '2023',
    issuerBadge: 'GG',
    accent: '#06b6d4',
  },
  {
    id: 'master-26-lpu',
    title: 'MASTER 26: The Art to Decode All Placement Interviews',
    issuer: 'Lovely Professional University — Centre for Professional Enhancement',
    platform: 'Lovely Professional University',
    category: 'Professional Development',
    credentialType: 'Certificate of Merit',
    startDate: 'February 5, 2024',
    endDate: 'March 13, 2024',
    issueDate: 'June 7, 2024',
    credentialId: '335122',
    sourceFile: 'master-26-placement-interviews-redacted.pdf',
    thumbnail: '/thumbnails/master-26-lpu.webp',
    publicDocumentUrl: '/certificates/professional-development/master-26-placement-interviews-redacted.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Professional Development',
      'Interview Preparation',
      'Communication',
      'Employability Skills',
    ],
    featured: false,
    displayOrder: 17,
    year: '2024',
    issuerBadge: 'LPU',
    accent: '#f97316',
    note: 'Privacy-redacted public copy (personal university registration number and family fields masked).',
  },
  {
    id: 'spanish-uc-davis',
    title: 'Spanish Vocabulary: Meeting People',
    issuer: 'University of California, Davis',
    platform: 'Coursera',
    category: 'Professional Development',
    credentialType: 'Course Certificate',
    completionDate: 'February 5, 2026',
    credentialId: 'F1FP3TK99LSZ',
    verificationUrl: 'https://coursera.org/verify/F1FP3TK99LSZ',
    sourceFile: 'Coursera F1FP3TK99LSZ.pdf',
    thumbnail: '/thumbnails/spanish-uc-davis.webp',
    publicDocumentUrl: '/certificates/professional-development/spanish-vocabulary-uc-davis.pdf',
    fileType: 'pdf',
    relevantTopics: [
      'Spanish Vocabulary',
      'Language Learning',
      'Interpersonal Communication',
    ],
    featured: false,
    displayOrder: 18,
    year: '2026',
    issuerBadge: 'UCD',
    accent: '#14b8a6',
  },
  {
    id: 'brass-ngo-volunteering',
    title: 'Community Development Programme — Environmental and Social Awareness',
    issuer: 'BRASS SANSTHAAN',
    platform: 'Community Initiative',
    category: 'Volunteering',
    credentialType: 'Certificate of Completion (Volunteer)',
    startDate: 'June 20, 2023',
    endDate: 'July 20, 2023',
    issueDate: 'July 21, 2023',
    durationHours: 40,
    sourceFile: 'shubham_ngo_certificate.webp',
    thumbnail: '/thumbnails/brass-ngo-volunteering.webp',
    publicDocumentUrl: '/certificates/volunteering/community-development-brass-sansthaan.webp',
    fileType: 'image',
    relevantTopics: [
      'Community Development',
      'Environmental Awareness',
      'Social Awareness',
      'Volunteering',
      'Social Responsibility',
    ],
    featured: false,
    displayOrder: 19,
    year: '2023',
    issuerBadge: 'NGO',
    accent: '#22c55e',
    note: '40-hour volunteering contribution under Community Development & Environmental Awareness.',
  },
];

export interface ResearchResultRow {
  model: string;
  metric: string;
  value: string;
  scope: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  shortTitle: string;
  institution: string;
  contribution: string;
  domain: string;
  documentType: string;
  statusNote: string;
  authorsLabel: string;
  sourceFile: string;
  publicDocumentUrl: string;
  thumbnail: string;
  shortDescription: string;
  objective: string;
  problemStatement: string;
  datasetSummary: string;
  methodology: string[];
  evaluationMetrics: string[];
  verifiedResults: ResearchResultRow[];
  highlights: string[];
  skillsDemonstrated: string[];
}

export const researchPapers: ResearchPaper[] = [
  {
    id: 'crop-advisory-research',
    title:
      'Smart Crop Advisory System for Small and Marginal Farmers Using Clustering and Fuzzy Membership',
    shortTitle: 'Smart Crop Advisory System (Clustering & Fuzzy Membership)',
    institution: 'Lovely Professional University',
    contribution: 'First Author — Collaborative Academic Research',
    domain: 'Artificial Intelligence · Machine Learning · Agricultural Technology · Data Science',
    documentType: 'Academic Capstone Research Paper',
    statusNote: 'Capstone Research Paper (Unpublished Academic Manuscript — public copy has co-author emails redacted)',
    authorsLabel: 'Shubham Shrivastava (First Author) & 5 Co-Authors · School of Computer Science & Engineering, LPU',
    sourceFile: 'Research Paper - Capstone Project.pdf',
    publicDocumentUrl: '/research/crop-advisory-research-paper.pdf',
    thumbnail: '/thumbnails/crop-advisory-research.webp',
    shortDescription:
      'An academic research study exploring hybrid machine learning techniques for interpretable crop recommendations using soil nutrient data, environmental conditions, clustering, and fuzzy membership scoring.',
    objective:
      'Investigate how supervised machine learning, K-Means clustering, and fuzzy membership scoring can support interpretable crop selection for small and marginal farmers.',
    problemStatement:
      'Crop selection depends on interdependent soil nutrients and climate factors—nitrogen, phosphorus, potassium, temperature, humidity, soil pH, and rainfall. Traditional rule-based heuristics struggle with non-linear relationships, while purely single-label black-box classifiers offer limited fallback interpretability.',
    datasetSummary:
      'Crop Recommendation Dataset comprising 2,200 labeled entries across 22 crop classes and 7 soil/environmental features (N, P, K, Temperature, Humidity, pH, Rainfall), evaluated with an 80/20 stratified train-test split.',
    methodology: [
      'Dataset Analysis & Preprocessing (7 soil/climate features, 2,200 rows, 22 crop classes)',
      'Logistic Regression',
      'Decision Tree',
      'Random Forest',
      'AdaBoost',
      'Gradient Boosting / SVM Comparison',
      'K-Means Clustering (K = 12 operating clusters; Elbow method analysis at K = 8)',
      'Fuzzy Membership & Inverse-Distance Scoring',
      'Cluster Label Proportion Ranking',
      'Stratified 80/20 Evaluation & Silhouette Validation',
    ],
    evaluationMetrics: ['Accuracy', 'Precision', 'Recall', 'F1 Score', 'Silhouette Score'],
    verifiedResults: [
      {
        model: 'Random Forest',
        metric: 'Test Accuracy / Macro F1',
        value: '99.32% (F1: 0.99)',
        scope: 'Supervised Baseline (Paper Table / Section IV)',
      },
      {
        model: 'Decision Tree',
        metric: 'Test Accuracy',
        value: '98.64%',
        scope: 'Supervised Classifier (98.6364% reported)',
      },
      {
        model: 'AdaBoost',
        metric: 'Test Accuracy',
        value: '98.64%',
        scope: 'Supervised Ensemble (98.6364% reported)',
      },
      {
        model: 'Support Vector Machine (SVM)',
        metric: 'Test Accuracy',
        value: '98.18%',
        scope: 'Supervised Classifier (98.1818% reported)',
      },
      {
        model: 'Logistic Regression',
        metric: 'Test Accuracy',
        value: '97.05%',
        scope: 'Supervised Linear Baseline (97.045% reported)',
      },
      {
        model: 'K-Means + Fuzzy Membership',
        metric: 'Top-3 / Top-1 Crop Match',
        value: '79.77% Top-3 · 43.64% Top-1',
        scope: 'Interpretable Unsupervised Hybrid (K = 12, Silhouette 0.3183)',
      },
    ],
    highlights: [
      'Benchmarked supervised classifiers (Random Forest, Decision Tree, AdaBoost, SVM, Logistic Regression) on 2,200 soil and climate records across 22 crop labels.',
      'Constructed an interpretable K-Means clustering + inverse-distance fuzzy membership scoring pipeline delivering Top-3 crop alternatives (79.77% Top-3 match).',
      'Analyzed cluster cohesion using Elbow and Silhouette metrics (0.3361 at K = 8; 0.3183 at K = 12) to balance interpretability and crop separation.',
      'Explored decision-support framing tailored for small and marginal farmers evaluating ranked crop suitability.',
    ],
    skillsDemonstrated: [
      'Machine Learning',
      'Data Analysis',
      'Data Preprocessing',
      'Predictive Modeling',
      'Classification',
      'Clustering',
      'Fuzzy Logic',
      'Model Evaluation',
      'Academic Research',
      'Technical Documentation',
      'Collaborative Research',
    ],
  },
];

export const VOLUNTEERING_HOURS = 40;
