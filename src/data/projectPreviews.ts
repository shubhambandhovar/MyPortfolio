export type ProjectPreviewMode =
  | 'live-preview'
  | 'interactive-demo'
  | 'dashboard'
  | 'spreadsheet'
  | 'dataset'
  | 'ml-demo'
  | 'report'
  | 'original-preview'
  | 'source-code';

export type ProjectAssetLink = {
  label: string;
  url: string;
  fileType: string;
};

export type ProjectSourceFile = {
  filename: string;
  language: string;
  url?: string;
  content?: string;
  note?: string;
};

export type ProjectPreviewSpec = {
  projectId: string;
  previewCategory: string;
  primaryMode: ProjectPreviewMode;
  primaryButtonLabel: string;
  tabs: {
    id: ProjectPreviewMode;
    label: string;
    badge?: string;
  }[];
  websiteUrl?: string;
  isLocalStaticSite?: boolean;
  sandboxPermissions?: string;
  reportPdfUrl?: string;
  originalScreenshotUrl?: string;
  originalScreenshotCaption?: string;
  excelWorkbookUrl?: string;
  datasetCsvUrl?: string;
  datasetType?: 'airbnb' | 'covid';
  downloads: ProjectAssetLink[];
  sourceFiles?: ProjectSourceFile[];
  adaptationNote?: string;
};

const DRIVEX_SERVER_SNIPPET = `// backend/server.js (DriveX Peer-to-Peer Vehicle Rental Marketplace)
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const cors = require('cors');
const connectDB = require('./config/db');

connectDB();
const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(xssMiddleware);
app.use(compression());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/vehicles', require('./routes/vehicles'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/owner', require('./routes/owner'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/kyc', require('./routes/kyc'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/wallet', require('./routes/wallet'));
app.use('/api/users', require('./routes/users'));
app.use('/api/cities', require('./routes/cities'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/drivers', require('./routes/drivers'));`;

const DRIVEX_FRONTEND_ROUTER_SNIPPET = `// frontend/src/App.jsx (React 19 + React Router v7 + Role-Protected Routes)
const Home = lazy(() => import('@/pages/Home'));
const Search = lazy(() => import('@/pages/Search'));
const VehicleDetail = lazy(() => import('@/pages/VehicleDetail'));
const BookingCheckout = lazy(() => import('@/pages/BookingCheckout'));
const UserDashboard = lazy(() => import('@/pages/UserDashboard'));
const OwnerDashboard = lazy(() => import('@/pages/OwnerDashboard'));
const AdminDashboard = lazy(() => import('@/pages/AdminDashboard'));

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/search" element={<Search />} />
  <Route path="/vehicles/:id" element={<VehicleDetail />} />
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/booking/:vehicleId" element={<ProtectedRoute><BookingCheckout /></ProtectedRoute>} />
  <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
  <Route path="/owner/dashboard" element={<ProtectedRoute roles={['owner', 'admin']}><OwnerDashboard /></ProtectedRoute>} />
  <Route path="/admin" element={<ProtectedRoute roles={['admin', 'super_admin']}><AdminDashboard /></ProtectedRoute>} />
</Routes>`;

const DRIVEX_MODELS_SNIPPET = `// Verified Mongoose Collections (backend/models/) & Expo Screens (mobile/src/)
// Collections:
//   - User (renter, owner, admin, super_admin roles + JWT auth)
//   - Vehicle (city, fuel, transmission, daily rate, owner ref)
//   - Booking (start/end window, status transitions, cancellation rules)
//   - KYC (license / identity verification status & admin review)
//   - Payment & Wallet (Razorpay integration + owner settlement tracking)
//   - Driver, City, Notification
//
// Companion Mobile Screens (Expo React Native ~54 + Zustand):
//   Login, Register, UserHome, OwnerHome, VehicleDetails,
//   AddVehicle, Bookings, Earnings, Profile`;

export const projectPreviews: Record<string, ProjectPreviewSpec> = {
  'bandhovar-tech': {
    projectId: 'bandhovar-tech',
    previewCategory: 'Deployed Full-Stack Web Application',
    primaryMode: 'live-preview',
    primaryButtonLabel: 'Live Preview',
    tabs: [{ id: 'live-preview', label: 'Live Preview', badge: 'Vercel' }],
    websiteUrl: 'https://bandhovar-tech.vercel.app/',
    downloads: [],
    adaptationNote: 'Embedded view loads the deployed Bandhovar Tech web application directly.',
  },
  'devboost-ai': {
    projectId: 'devboost-ai',
    previewCategory: 'Deployed AI Developer Platform',
    primaryMode: 'live-preview',
    primaryButtonLabel: 'Live Preview',
    tabs: [{ id: 'live-preview', label: 'Live Preview', badge: 'Vercel' }],
    websiteUrl: 'https://devboost-ai.vercel.app/',
    downloads: [],
    adaptationNote: 'Embedded view loads the deployed DevBoost AI web application directly.',
  },
  'canvasflow-ai': {
    projectId: 'canvasflow-ai',
    previewCategory: 'Deployed Collaborative Canvas App',
    primaryMode: 'live-preview',
    primaryButtonLabel: 'Live Preview',
    tabs: [{ id: 'live-preview', label: 'Live Preview', badge: 'Vercel' }],
    websiteUrl: 'https://canvas-flow-ai-plum.vercel.app/',
    downloads: [],
    adaptationNote: 'Embedded view loads the deployed CanvasFlow AI web application directly.',
  },
  medszop: {
    projectId: 'medszop',
    previewCategory: 'Deployed HealthTech Web Platform',
    primaryMode: 'live-preview',
    primaryButtonLabel: 'Live Preview',
    tabs: [{ id: 'live-preview', label: 'Live Preview', badge: 'Production' }],
    websiteUrl: 'https://www.medszop.com/',
    downloads: [],
    adaptationNote:
      'Embedded view loads the live MedsZop web application. Ongoing modules remain subject to clinical and operational verification.',
  },
  drivex: {
    projectId: 'drivex',
    previewCategory: 'Full-Stack Architecture & Source Code',
    primaryMode: 'source-code',
    primaryButtonLabel: 'View Source Code',
    tabs: [{ id: 'source-code', label: 'Architecture & Source', badge: 'Express + React 19' }],
    downloads: [],
    sourceFiles: [
      {
        filename: 'backend/server.js',
        language: 'javascript',
        content: DRIVEX_SERVER_SNIPPET,
        note: 'Requires MongoDB, JWT secrets, and Razorpay server environment; displayed read-only rather than running a fake backend.',
      },
      {
        filename: 'frontend/src/App.jsx',
        language: 'jsx',
        content: DRIVEX_FRONTEND_ROUTER_SNIPPET,
        note: 'Role-protected React 19 + React Router v7 storefront, owner fleet dashboard, and admin moderation routes.',
      },
      {
        filename: 'architecture-and-models.txt',
        language: 'text',
        content: DRIVEX_MODELS_SNIPPET,
        note: 'Verified Mongoose schemas and companion Expo React Native screen inventory.',
      },
    ],
    adaptationNote:
      'DriveX requires a live Express 5 REST backend, MongoDB instance, JWT auth, and Razorpay server keys; therefore no simulated authentication backend is fabricated.',
  },
  'covid-19-classification': {
    projectId: 'covid-19-classification',
    previewCategory: 'Predictive Analytics, Dataset & PDF Report',
    primaryMode: 'ml-demo',
    primaryButtonLabel: 'Interactive Demo',
    tabs: [
      { id: 'ml-demo', label: 'Interactive ML & Evaluation', badge: 'KNN + NB' },
      { id: 'dataset', label: 'Explore Dataset', badge: '15,086 Rows' },
      { id: 'report', label: 'View Report', badge: 'Report.pdf' },
      { id: 'source-code', label: 'R Source Code', badge: '2 Scripts' },
    ],
    reportPdfUrl: '/project-assets/covid-classification/Report.pdf',
    datasetCsvUrl: '/project-assets/covid-classification/covid_19_india.csv',
    datasetType: 'covid',
    downloads: [
      { label: 'Download Report.pdf', url: '/project-assets/covid-classification/Report.pdf', fileType: 'PDF' },
      { label: 'Download covid_19_india.csv', url: '/project-assets/covid-classification/covid_19_india.csv', fileType: 'CSV' },
      { label: 'Download knnproj.R', url: '/project-assets/covid-classification/knnproj.R', fileType: 'R' },
      { label: 'Download Naivebayesproj.R', url: '/project-assets/covid-classification/Naivebayesproj.R', fileType: 'R' },
    ],
    sourceFiles: [
      {
        filename: 'knnproj.R',
        language: 'r',
        url: '/project-assets/covid-classification/knnproj.R',
        note: 'Original K-Nearest Neighbors (k = 5), min-max normalization, 70/30 split, confusion matrix, and ROCR AUC evaluation.',
      },
      {
        filename: 'Naivebayesproj.R',
        language: 'r',
        url: '/project-assets/covid-classification/Naivebayesproj.R',
        note: 'Original Gaussian Naive Bayes (e1071) pipeline, median Confirmed binary split, confusion matrix, and pROC curve.',
      },
    ],
    adaptationNote:
      'Educational predictive analytics adaptation executing KNN (k = 5) and Gaussian Naive Bayes in an isolated browser Web Worker on covid_19_india.csv. Not a medical or public-health diagnostic tool.',
  },
  'airbnb-tableau': {
    projectId: 'airbnb-tableau',
    previewCategory: 'Interactive BI Dashboard & Tableau Assets',
    primaryMode: 'dashboard',
    primaryButtonLabel: 'View Dashboard',
    tabs: [
      { id: 'dashboard', label: 'Interactive Dashboard', badge: 'Web Adaptation' },
      { id: 'dataset', label: 'Explore Dataset', badge: '48,895 Rows' },
      { id: 'original-preview', label: 'Original Tableau Asset', badge: 'Screenshot' },
    ],
    datasetCsvUrl: '/project-assets/airbnb/AB_NYC_2019.csv',
    datasetType: 'airbnb',
    originalScreenshotUrl: '/project-assets/airbnb/airpnb image.jpg',
    originalScreenshotCaption: 'Original visual asset (airpnb image.jpg) bundled with Tableau Project.twb',
    downloads: [
      { label: 'Download Tableau Project.twb', url: '/project-assets/airbnb/Tableau Project.twb', fileType: 'TWB' },
      { label: 'Download AB_NYC_2019.csv', url: '/project-assets/airbnb/AB_NYC_2019.csv', fileType: 'CSV' },
    ],
    adaptationNote:
      'Web adaptation built from AB_NYC_2019.csv reproducing the verified sheets and calculated KPIs in Tableau Project.twb without requiring Tableau Public.',
  },
  'store-data-analysis': {
    projectId: 'store-data-analysis',
    previewCategory: 'Excel Workbook & Interactive BI Dashboard',
    primaryMode: 'dashboard',
    primaryButtonLabel: 'View Dashboard',
    tabs: [
      { id: 'dashboard', label: 'Interactive Dashboard', badge: 'Web Adaptation' },
      { id: 'spreadsheet', label: 'Spreadsheet Viewer', badge: '8 Sheets' },
      { id: 'original-preview', label: 'Original Layout Preview', badge: 'Structure' },
    ],
    excelWorkbookUrl: '/project-assets/store-data-analysis/Store Data Analysis.xlsx',
    originalScreenshotUrl: '/projects/store-data-analysis.webp',
    originalScreenshotCaption: 'Verified workbook architecture (8 worksheets, 6 Pivot Tables, Months/Channel/Category slicers)',
    downloads: [
      {
        label: 'Download Store Data Analysis.xlsx',
        url: '/project-assets/store-data-analysis/Store Data Analysis.xlsx',
        fileType: 'XLSX',
      },
    ],
    adaptationNote:
      'Recreated browser dashboard parsed directly from Store Data Analysis.xlsx via SheetJS in a Web Worker. Download the original .xlsx file to inspect native Excel PivotCaches and Slicers.',
  },
  'fitness-management-system': {
    projectId: 'fitness-management-system',
    previewCategory: 'Interactive Console Adaptation & C++ Source',
    primaryMode: 'interactive-demo',
    primaryButtonLabel: 'Interactive Demo',
    tabs: [
      { id: 'interactive-demo', label: 'Terminal Demo', badge: 'Browser Adaptation' },
      { id: 'source-code', label: 'View Source Code', badge: 'C / C++' },
    ],
    downloads: [
      {
        label: 'Download Source (.cpp, redacted)',
        url: '/project-demos/fitness-management/fitness_management_system.cpp',
        fileType: 'CPP',
      },
    ],
    sourceFiles: [
      {
        filename: 'fitness_management_system.cpp',
        language: 'cpp',
        url: '/project-demos/fitness-management/fitness_management_system.cpp',
        note: 'Original Windows console C-style program (FILE* persistence). Hardcoded demo password literal redacted for security.',
      },
    ],
    adaptationNote:
      'Interactive browser terminal simulation adapting the menu-driven C console operations with fictional sample records stored locally in browser storage. Not the compiled Windows executable.',
  },
  'photography-website': {
    projectId: 'photography-website',
    previewCategory: 'Embedded Static Website Preview',
    primaryMode: 'live-preview',
    primaryButtonLabel: 'Live Preview',
    tabs: [
      { id: 'live-preview', label: 'Live Preview', badge: 'Sandboxed HTML' },
      { id: 'source-code', label: 'HTML / JS Source', badge: 'Static Assets' },
    ],
    websiteUrl: '/project-demos/photography/index.html',
    isLocalStaticSite: true,
    sandboxPermissions: 'allow-scripts allow-popups',
    downloads: [],
    sourceFiles: [
      {
        filename: 'index.html',
        language: 'html',
        url: '/project-demos/photography/index.html',
        note: 'Home landing page of Amography photography showcase.',
      },
      {
        filename: 'portfolio.html',
        language: 'html',
        url: '/project-demos/photography/portfolio.html',
        note: 'Filterable photography gallery powered by jQuery, data.js, and simpleLightbox.',
      },
      {
        filename: 'js/gallary.js',
        language: 'javascript',
        url: '/project-demos/photography/js/gallary.js',
        note: 'Category filtering and incremental "See More" gallery pagination script.',
      },
    ],
    adaptationNote:
      'Static HTML/CSS/jQuery website loaded inside a sandboxed iframe. Multi-page navigation (Home, Portfolio, Contact, Login/Signup UI) works offline; form submissions and third-party contact details are sanitized.',
  },
  'number-guessing-game': {
    projectId: 'number-guessing-game',
    previewCategory: 'Interactive Browser Game & Python Source',
    primaryMode: 'interactive-demo',
    primaryButtonLabel: 'Interactive Demo',
    tabs: [
      { id: 'interactive-demo', label: 'Play Game', badge: 'Browser Adaptation' },
      { id: 'source-code', label: 'Python Source', badge: 'Original .py' },
    ],
    downloads: [
      {
        label: 'Download random_number_guessing_game.py',
        url: '/project-demos/number-guessing/random_number_guessing_game.py',
        fileType: 'PY',
      },
      {
        label: 'Download main.py (KivyMD)',
        url: '/project-demos/number-guessing/main.py',
        fileType: 'PY',
      },
    ],
    sourceFiles: [
      {
        filename: 'random_number_guessing_game.py',
        language: 'python',
        url: '/project-demos/number-guessing/random_number_guessing_game.py',
        note: 'Original CLI game: player name, lower/upper bounds, 3 attempts, +5 scoring, replay loop.',
      },
      {
        filename: 'main.py',
        language: 'python',
        url: '/project-demos/number-guessing/main.py',
        note: 'Companion KivyMD MDLabel welcome screen stub from the repository.',
      },
    ],
    adaptationNote:
      'Client-side TypeScript browser adaptation preserving exact original game rules (custom bounds, 3 attempts, hints, +5 points per win, replay/reset).',
  },
};

export function getProjectPreviewSpec(projectId: string): ProjectPreviewSpec | undefined {
  return projectPreviews[projectId];
}
