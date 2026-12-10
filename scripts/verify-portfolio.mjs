import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

const forbiddenIdentityAndPrivacy = [
  /sushmita/i,
  /dasari/i,
  /aditya engineering/i,
  /sri chaitanya/i,
  /technical hub/i,
  /policyguard/i,
  /payment-gateway-system/i,
  /multi-tenant-saas/i,
  /jobhunt/i,
  /airline graphx/i,
  /b\.tech ai & ml/i,
  /ai·ml/i,
  /\bfounder\b/i,
  /co-founder/i,
  /\bceo\b/i,
  /chief executive officer/i,
  /managing director/i,
  /business owner/i,
  /company owner/i,
  /startup founder/i,
  /entrepreneur/i,
  /founding member/i,
  /startup leadership/i,
  /my company/i,
  /my startup/i,
  /shreya shrivastava/i,
  /school\s*erp/i,
  /12213077/i,
  /rohit shrivastava/i,
  /NPTEL24CS118S1670202553/i,
  /M5395BCIMP0L/i,
  /ABAP Dictionary/i,
  /OpenAI GPT-3 for Developers/i,
  /\btgpa\b/i,
];

const filesToScan = [
  'index.html',
  'package.json',
  'README.md',
  'src/App.tsx',
  'src/data/portfolio.ts',
  'src/data/additionalProjects.ts',
  'src/data/credentials.ts',
  'src/data/coursework.ts',
  'src/data/projectLinks.ts',
  'src/data/projectPreviews.ts',
  'src/data/resumes.ts',
  'src/workers/dataAnalytics.worker.ts',
  'src/workers/useAnalyticsWorker.ts',
  'src/components/project-viewer/ProjectViewer.tsx',
  'src/components/project-viewer/WebsitePreview.tsx',
  'src/components/project-viewer/SpreadsheetViewer.tsx',
  'src/components/project-viewer/AnalyticsDashboard.tsx',
  'src/components/project-viewer/DatasetExplorer.tsx',
  'src/components/project-viewer/PDFViewer.tsx',
  'src/components/project-viewer/SourceCodeViewer.tsx',
  'src/components/project-viewer/TerminalDemo.tsx',
  'src/components/project-viewer/NumberGuessingDemo.tsx',
  'src/components/project-viewer/MachineLearningDemo.tsx',
  'src/components/OpeningSequence.tsx',
  'src/components/ProfileSelector.tsx',
  'src/components/Hero.tsx',
  'src/components/About.tsx',
  'src/components/AcademicCoursework.tsx',
  'src/components/Seasons.tsx',
  'src/components/Originals.tsx',
  'src/components/MoreProjects.tsx',
  'src/components/ProjectCard.tsx',
  'src/components/ProjectModal.tsx',
  'src/components/Research.tsx',
  'src/components/ResearchModal.tsx',
  'src/components/TopPicks.tsx',
  'src/components/Skills.tsx',
  'src/components/Achievements.tsx',
  'src/components/CertificateModal.tsx',
  'src/components/ResumeViewer.tsx',
  'src/components/ResumeModal.tsx',
  'src/components/FinalCTA.tsx',
  'src/components/PlayIntro.tsx',
  'src/components/Navbar.tsx',
];

let failures = 0;
const fail = (msg) => {
  console.error('FAIL:', msg);
  failures += 1;
};

for (const file of filesToScan) {
  let content = readFileSync(resolve(file), 'utf8');
  if (file === 'README.md') {
    content = content.replace(/Original design foundation adapted from `Sushmitadasari\/Portfolio_series`\./i, '');
  }
  for (const rx of forbiddenIdentityAndPrivacy) {
    if (rx.test(content)) {
      fail(`Forbidden pattern ${rx} found in ${file}`);
    }
  }
}

const workDir = join(tmpdir(), `verify-portfolio-${Date.now()}`);
mkdirSync(workDir, { recursive: true });

try {
  const out = join(workDir, 'portfolio.mjs');
  await esbuild.build({
    entryPoints: [resolve('src/data/portfolio.ts')],
    outfile: out,
    bundle: true,
    format: 'esm',
    platform: 'node',
  });
  const mod = await import(pathToFileURL(out).href);
  const {
    profile,
    projects,
    additionalProjects,
    allProjects,
    portfolioStats,
    resumeVariants,
    viewerProfiles,
    certifications,
    CREDENTIAL_CATEGORIES,
    getCredentialValidity,
    researchPapers,
    VOLUNTEERING_HOURS,
  } = mod;

  // Verify exact 5 featured projects + 7 additional projects = 12 total in reverse-chronological sequence
  if (projects.length !== 5 || additionalProjects.length !== 7 || allProjects.length !== 12) {
    fail(`Project counts mismatch: featured=${projects.length}, additional=${additionalProjects.length}, total=${allProjects.length}`);
  }
  if (portfolioStats.projectsCount !== 12 || portfolioStats.featuredProjectsCount !== 5 || portfolioStats.additionalProjectsCount !== 7) {
    fail('portfolioStats project breakdown mismatch');
  }
  const expectedAdditionalOrder = [
    ['drivex', 'DriveX', 'Dec 2025 - Feb 2026', false],
    ['covid-19-classification', 'COVID-19 Case Classification in India Using KNN and Naive Bayes', 'Oct 2024 - Nov 2024', true],
    ['airbnb-tableau', 'Airbnb - Tableau Project', 'Oct 2024 - Nov 2024', true],
    ['store-data-analysis', 'Store Data Analysis', 'Apr 2024 - May 2024', true],
    ['fitness-management-system', 'Fitness Management System', 'Mar 2023 - Apr 2023', false],
    ['photography-website', 'Photography Website', 'Nov 2022 - Dec 2022', false],
    ['number-guessing-game', 'Random Number Guessing Game', 'Oct 2022 - Nov 2022', false],
  ];
  for (const [i, [id, title, period, showInResume]] of expectedAdditionalOrder.entries()) {
    const p = additionalProjects[i];
    if (!p || p.id !== id || p.title !== title || p.duration !== period || Boolean(p.showInResume) !== showInResume) {
      fail(`Additional project [${i}] mismatch: id=${p?.id}, title=${p?.title}, duration=${p?.duration}, showInResume=${p?.showInResume}`);
    }
  }
  if (additionalProjects[0].github !== 'https://github.com/shubhambandhovar/DriveX' || additionalProjects[0].sourceStatus !== 'Public Repository') {
    fail('DriveX public GitHub repository URL or sourceStatus mismatch');
  }
  for (const imgRel of ['projects/airbnb-tableau.jpg', 'projects/store-data-analysis.webp']) {
    const p = resolve('public', imgRel);
    if (!existsSync(p) || statSync(p).size < 1000) {
      fail(`Missing or empty project preview asset: ${p}`);
    }
  }

  // Verify integrated project preview assets & sanitization
  const requiredPreviewAssets = [
    'project-demos/photography/index.html',
    'project-demos/photography/portfolio.html',
    'project-demos/photography/contact.html',
    'project-demos/photography/login.html',
    'project-demos/photography/signup.html',
    'project-demos/number-guessing/random_number_guessing_game.py',
    'project-demos/number-guessing/main.py',
    'project-demos/fitness-management/fitness_management_system.cpp',
    'project-assets/store-data-analysis/Store Data Analysis.xlsx',
    'project-assets/airbnb/AB_NYC_2019.csv',
    'project-assets/airbnb/Tableau Project.twb',
    'project-assets/airbnb/airpnb image.jpg',
    'project-assets/covid-classification/knnproj.R',
    'project-assets/covid-classification/Naivebayesproj.R',
    'project-assets/covid-classification/covid_19_india.csv',
    'project-assets/covid-classification/Report.pdf',
  ];
  for (const rel of requiredPreviewAssets) {
    const p = resolve('public', rel);
    if (!existsSync(p) || statSync(p).size < 100) {
      fail(`Missing or empty integrated preview asset: ${p}`);
    }
  }
  const cppSrc = readFileSync(resolve('public/project-demos/fitness-management/fitness_management_system.cpp'), 'utf8');
  if (/password\[10\]=\{"pass"\}/i.test(cppSrc)) {
    fail('Hardcoded password literal must remain redacted in fitness_management_system.cpp');
  }
  const photoContactHtml = readFileSync(resolve('public/project-demos/photography/contact.html'), 'utf8');
  if (/kumaramrit3010|rakhichhabra09|6200889824|9817940175/i.test(photoContactHtml)) {
    fail('Third-party contact details must remain sanitized in photography/contact.html');
  }

  // Verify ALL 3 foundational projects never leak into resumes.ts or any generated PDF
  const forbiddenResumePatterns = [
    /fitness management system/i,
    /photography website/i,
    /\bamography\b/i,
    /random number guessing game/i,
    /number-guessing-game/i,
  ];
  const resumesSrcFull = readFileSync(resolve('src/data/resumes.ts'), 'utf8');
  for (const rx of forbiddenResumePatterns) {
    if (rx.test(resumesSrcFull)) {
      fail(`Foundational project reference ${rx} leaked into src/data/resumes.ts`);
    }
  }
  for (const r of resumeVariants) {
    const pdfFile = resolve('public', r.pdfPath.replace(/^\//, ''));
    if (existsSync(pdfFile)) {
      const pdfLatin1 = readFileSync(pdfFile).toString('latin1');
      for (const rx of forbiddenResumePatterns) {
        if (rx.test(pdfLatin1)) {
          fail(`Foundational project ${rx} leaked into PDF: ${pdfFile}`);
        }
      }
    }
  }

  // Verify exact 5 projects in reverse-chronological fixed sequence
  const expectedTitles = ['Helpora', 'Bandhovar Tech', 'DevBoost AI', 'CanvasFlow AI', 'MedsZop'];
  const actualTitles = projects.map((p) => p.title);
  if (JSON.stringify(actualTitles) !== JSON.stringify(expectedTitles)) {
    fail(`Projects mismatch. Expected ${expectedTitles.join(', ')}, got ${actualTitles.join(', ')}`);
  }

  // Verify MedsZop subtitle (now Project 05)
  if (projects[4].subtitle !== "India's Smartest Health Companion") {
    fail(`MedsZop subtitle mismatch: ${projects[4].subtitle}`);
  }

  // Verify Bandhovar Tech subtitle (Project 02)
  if (projects[1].subtitle !== 'Software Solutions & Digital Services Platform') {
    fail(`Bandhovar Tech subtitle mismatch: ${projects[1].subtitle}`);
  }

  // Verify Helpora requirements (now Project 01)
  const helpora = projects[0];
  if (!helpora.isLatest || helpora.status !== 'In Planning & System Design' || helpora.github || helpora.liveUrl) {
    fail('Helpora metadata/link rules violated');
  }

  // Verify 4 viewer profiles
  if (viewerProfiles.length !== 4) {
    fail(`Expected 4 viewerProfiles, got ${viewerProfiles.length}`);
  }

  // Verify all 7 links + email
  const expectedLinks = {
    email: 'shubhambandhovar@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shubham-shrivastava15/',
    github: 'https://github.com/shubhambandhovar',
    leetcode: 'https://leetcode.com/u/mr_shubham_shrivastava/',
    geeksforgeeks: 'https://www.geeksforgeeks.org/profile/shubhambandhovar',
    codechef: 'https://www.codechef.com/users/bandhovar',
    codeforces: 'https://codeforces.com/profile/shubhambandhovar',
  };
  if (profile.email !== expectedLinks.email) fail('Email mismatch');
  for (const [k, url] of Object.entries(expectedLinks)) {
    if (k === 'email') continue;
    if (profile.links[k] !== url) fail(`Link mismatch for ${k}: ${profile.links[k]}`);
  }

  // Verify 10 resume PDFs and 1:1 preview images exist and are single-page PDFs
  if (resumeVariants.length !== 10) {
    fail(`Expected 10 resumeVariants, got ${resumeVariants.length}`);
  }
  for (const r of resumeVariants) {
    const pdfFile = resolve('public', r.pdfPath.replace(/^\//, ''));
    const previewFile = resolve('public', r.previewImage.replace(/^\//, ''));
    if (!existsSync(pdfFile)) {
      fail(`Missing PDF file: ${pdfFile}`);
    } else {
      const buf = readFileSync(pdfFile);
      const stat = statSync(pdfFile);
      const header = buf.subarray(0, 5).toString('ascii');
      const pages = (buf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
      if (stat.size < 10000 || header !== '%PDF-' || pages !== 1) {
        fail(`Invalid or multi-page PDF file: ${pdfFile} (size=${stat.size}, pages=${pages})`);
      }
    }
    if (!existsSync(previewFile) || statSync(previewFile).size < 10000) {
      fail(`Missing resume preview PNG: ${previewFile}`);
    }
  }

  // Verify exact project dates on portfolio.ts projects array
  const expectedProjectDates = [
    ['Helpora', 'Dec 2026 - Present'],
    ['Bandhovar Tech', 'Oct 2026 - Nov 2026'],
    ['DevBoost AI', 'Aug 2026 - Sep 2026'],
    ['CanvasFlow AI', 'Dec 2025 - Jan 2026'],
    ['MedsZop', 'Jun 2025 - Mar 2026'],
  ];
  for (const [idx, [title, period]] of expectedProjectDates.entries()) {
    if (projects[idx].title !== title || projects[idx].duration !== period || projects[idx].year !== period) {
      fail(`Project date mismatch for ${title}: year=${projects[idx].year}, duration=${projects[idx].duration}`);
    }
  }

  // Verify zero Unicode U+2013/U+2014 dashes in resumes.ts
  const resumesSrc = readFileSync(resolve('src/data/resumes.ts'), 'utf8');
  if (/[\u2013\u2014]/.test(resumesSrc)) {
    fail('Unicode U+2013/U+2014 dash detected in src/data/resumes.ts');
  }

  // Verify updated education dataset & 53-course academic coursework dataset (zero TGPA)
  const { resumeEducation, education, coursework, SEMESTER_LIST } = mod;
  if (
    education[0].period !== '2022 - 2026' ||
    education[1].period !== '2020 - 2021' ||
    education[2].period !== '2017 - 2018' ||
    !resumeEducation[1].qualification.includes('MP Board') ||
    !resumeEducation[1].qualification.includes('Physics, Chemistry and Mathematics (PCM)') ||
    !resumeEducation[2].qualification.includes('CBSE Board')
  ) {
    fail('Education dataset periods/boards/stream mismatch');
  }
  if (SEMESTER_LIST.length !== 8 || coursework.length !== 53) {
    fail(`Expected 8 semesters and 53 courses, got ${SEMESTER_LIST.length} / ${coursework.length}`);
  }
  const uniqueIds = new Set(coursework.map((c) => c.id));
  const uniqueCodes = new Set(coursework.map((c) => c.code));
  if (uniqueIds.size !== 53 || uniqueCodes.size !== 53) {
    fail('Duplicate course id or code in coursework dataset');
  }
  if (
    projects[0].liveUrl ||
    projects[1].liveUrl !== 'https://bandhovar-tech.vercel.app/' ||
    projects[2].liveUrl !== 'https://devboost-ai.vercel.app/' ||
    projects[3].liveUrl !== 'https://canvas-flow-ai-plum.vercel.app/' ||
    projects[4].liveUrl !== 'https://www.medszop.com/'
  ) {
    fail('Project liveUrl deployment mapping mismatch');
  }

  // Verify portrait assets exist
  for (const asset of ['portrait-420.webp', 'portrait-720.webp', 'portrait-1100.webp', 'og-image.jpg']) {
    const p = resolve('public/assets', asset);
    if (!existsSync(p) || statSync(p).size < 1000) {
      fail(`Missing or empty asset: ${p}`);
    }
  }

  // Verify exact 19 certifications across 7 categories & 11 featured
  if (certifications.length !== 19) {
    fail(`Expected 19 certifications, got ${certifications.length}`);
  }
  const featured = certifications.filter((c) => c.featured);
  if (featured.length !== 11) {
    fail(`Expected 11 featured certifications, got ${featured.length}`);
  }
  if (CREDENTIAL_CATEGORIES.length !== 7) {
    fail(`Expected 7 credential categories, got ${CREDENTIAL_CATEGORIES.length}`);
  }
  if (VOLUNTEERING_HOURS !== 40) {
    fail(`Expected 40 volunteering hours, got ${VOLUNTEERING_HOURS}`);
  }

  // Verify SAP dynamic validity calculation
  const sap = certifications.find((c) => c.id === 'sap-data-analyst');
  if (!sap || !sap.expirationDate) {
    fail('Missing SAP Data Analyst certification or expirationDate');
  } else {
    const activeBeforeExpiry = getCredentialValidity(sap, new Date('2026-12-09T00:00:00Z'));
    const expiredAfterExpiry = getCredentialValidity(sap, new Date('2027-03-01T00:00:00Z'));
    if (!activeBeforeExpiry.isActive || expiredAfterExpiry.isActive) {
      fail('SAP dynamic validity calculation failed boundary check');
    }
  }

  // Verify all 19 certificate files and thumbnails exist on disk
  for (const c of certifications) {
    const docPath = resolve('public', c.publicDocumentUrl.replace(/^\//, ''));
    const thumbPath = resolve('public', c.thumbnail.replace(/^\//, ''));
    if (!existsSync(docPath) || statSync(docPath).size < 1000) {
      fail(`Missing or empty credential file: ${docPath}`);
    }
    if (!existsSync(thumbPath) || statSync(thumbPath).size < 1000) {
      fail(`Missing or empty credential thumbnail: ${thumbPath}`);
    }
  }

  // Verify Research Paper & its public files
  if (researchPapers.length !== 1) {
    fail(`Expected 1 research paper, got ${researchPapers.length}`);
  }
  const paper = researchPapers[0];
  const paperPdf = resolve('public', paper.publicDocumentUrl.replace(/^\//, ''));
  const paperThumb = resolve('public', paper.thumbnail.replace(/^\//, ''));
  if (!existsSync(paperPdf) || statSync(paperPdf).size < 10000) {
    fail(`Missing research PDF: ${paperPdf}`);
  }
  if (!existsSync(paperThumb) || statSync(paperThumb).size < 1000) {
    fail(`Missing research thumbnail: ${paperThumb}`);
  }
} finally {
  rmSync(workDir, { recursive: true, force: true });
}

if (failures > 0) {
  console.error(`\nVerification failed with ${failures} issue(s).`);
  process.exit(1);
}
console.log('ALL 12-PROJECT (5 FEATURED + 7 ADDITIONAL), 19-CREDENTIAL, 1-RESEARCH-PAPER, 10-RESUME, PRIVACY & ASSET INTEGRITY CHECKS PASSED!');
