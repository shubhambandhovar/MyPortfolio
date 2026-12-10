/**
 * Single source of truth for verified project deployment & repository URLs.
 * Imported by both src/data/portfolio.ts and src/data/resumes.ts.
 */
export const PROJECT_LINKS = {
  helpora: {
    // In Planning & System Design — no live URL or public repo until implemented.
  },
  bandhovarTech: {
    liveUrl: 'https://bandhovar-tech.vercel.app/',
    github: 'https://github.com/shubhambandhovar/Bandhovar-Tech',
  },
  devboostAi: {
    liveUrl: 'https://devboost-ai.vercel.app/',
    github: 'https://github.com/shubhambandhovar/devboost-ai',
  },
  canvasflowAi: {
    liveUrl: 'https://canvas-flow-ai-plum.vercel.app/',
    github: 'https://github.com/shubhambandhovar/CanvasFlow-AI',
  },
  medszop: {
    liveUrl: 'https://www.medszop.com/',
    github: 'https://github.com/shubhambandhovar/MedsZop',
  },
  covid19: {
    github: 'https://github.com/shubhambandhovar/COVID-19-Case-Classification',
  },
  airbnb: {
    github: 'https://github.com/shubhambandhovar/Airbnb',
  },
  storeData: {
    github: 'https://github.com/shubhambandhovar/Store-Data-Analysis',
  },
  drivex: {
    github: 'https://github.com/shubhambandhovar/DriveX',
  },
} as const;
