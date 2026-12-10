// Generates 10 single-page, single-column, selectable-text A4 ATS PDF resumes
// from src/data/resumes.ts, renders 1:1 previews, and validates dimensions, page count,
// ASCII hyphens (no U+2013/U+2014), exact project dates, and reading order.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import zlib from 'node:zlib';
import esbuild from 'esbuild';
import sharp from 'sharp';

const OUT_DIR = resolve('public/assets');
const PREVIEW_DIR = resolve('public/assets/resumes-preview');
mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(PREVIEW_DIR, { recursive: true });

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  throw new Error('No Chromium/Edge binary found for PDF generation.');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function decodePdfText(raw) {
  const streams = [];
  for (const m of raw.matchAll(/stream\r?\n([\s\S]*?)endstream/g)) {
    try {
      streams.push(zlib.inflateSync(Buffer.from(m[1], 'latin1')).toString('latin1'));
    } catch {
      /* non-flate stream skipped */
    }
  }
  const full = streams.join('\n');
  const cmap = new Map();
  for (const bfc of full.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
    for (const row of bfc[1].matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) {
      const code = parseInt(row[1], 16);
      const hex = row[2];
      let ch = '';
      for (let i = 0; i < hex.length; i += 4) ch += String.fromCharCode(parseInt(hex.slice(i, i + 4), 16));
      cmap.set(code, ch);
    }
  }
  for (const bfr of full.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    for (const row of bfr[1].matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) {
      const start = parseInt(row[1], 16);
      const end = parseInt(row[2], 16);
      let target = parseInt(row[3], 16);
      for (let c = start; c <= end; c++) cmap.set(c, String.fromCharCode(target++));
    }
  }
  let out = '';
  for (const tj of full.matchAll(/\[([^\]]+)\]\s*TJ|<([0-9A-Fa-f]+)>\s*Tj/g)) {
    if (tj[2]) {
      for (let i = 0; i < tj[2].length; i += 4) out += cmap.get(parseInt(tj[2].slice(i, i + 4), 16)) || '';
    } else if (tj[1]) {
      for (const h of tj[1].matchAll(/<([0-9A-Fa-f]+)>/g)) {
        for (let i = 0; i < h[1].length; i += 4) out += cmap.get(parseInt(h[1].slice(i, i + 4), 16)) || '';
      }
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

function buildHtml(variant, helpers) {
  const {
    resumeContact: contact,
    resumeEducation: education,
    resumeResearch: research,
    normalizeAsciiHyphens: norm,
    formatProjectHeader,
    formatResumeCertification,
  } = helpers;

  const isStrategyRole =
    variant.id === 'business' || variant.id === 'product-analyst' || variant.id === 'apm';
  const skillsHeading = isStrategyRole ? 'Core Competencies &amp; Skills' : 'Technical Skills';

  const skillsHtml = variant.skills
    .map(
      (s) =>
        `<div class="skill-row"><span class="skill-label">${escapeHtml(norm(s.label))}:</span> ${escapeHtml(norm(s.items))}</div>`,
    )
    .join('\n');

  const projectsHtml = variant.projects
    .map((p) => {
      const headLine = formatProjectHeader(p.title, p.subtitle);
      const splitIdx = headLine.indexOf(' - ');
      const titlePart = splitIdx > -1 ? headLine.slice(0, splitIdx) : headLine;
      const subPart = splitIdx > -1 ? headLine.slice(splitIdx) : '';
      const stackLabel = norm(p.stackLabel || 'Tech Stack');
      const statusHtml = p.status
        ? `<div class="project-status">Status: ${escapeHtml(norm(p.status))}</div>`
        : '';
      const linkItems = [];
      if (p.liveUrl) {
        linkItems.push(`<a href="${escapeHtml(p.liveUrl)}" class="inline-link">Live</a>`);
      }
      if (p.github) {
        linkItems.push(`<a href="${escapeHtml(p.github)}" class="inline-link">GitHub</a>`);
      }
      const linksPart = linkItems.length > 0 ? ` <span class="sep">|</span> ${linkItems.join(' <span class="sep">|</span> ')}` : '';

      return `
      <div class="entry">
        <div class="entry-head">
          <div class="entry-title-wrap"><strong>${escapeHtml(titlePart)}</strong><span class="subtitle">${escapeHtml(subPart)}</span></div>
          <span class="period">${escapeHtml(norm(p.period))}</span>
        </div>
        ${statusHtml}
        <div class="stack"><span class="stack-key">${escapeHtml(stackLabel)}:</span> ${escapeHtml(norm(p.stack))}${linksPart}</div>
        <ul>
          ${p.bullets.map((b) => `<li>${escapeHtml(norm(b))}</li>`).join('\n')}
        </ul>
      </div>`;
    })
    .join('\n');

  const courseworkText = norm(variant.relevantCoursework.join(', '));
  const eduHtml = education
    .map(
      (e, idx) => `
      <div class="edu-block">
        <div class="edu-row">
          <div class="edu-inst"><strong>${escapeHtml(norm(e.institution))}</strong></div>
          <span class="period">${escapeHtml(norm(e.period))}</span>
        </div>
        <div class="edu-sub">${escapeHtml(norm(e.qualification))}</div>
        ${idx === 0 ? `<div class="edu-coursework"><span class="cw-key">Relevant Coursework:</span> ${escapeHtml(courseworkText)}</div>` : ''}
      </div>`,
    )
    .join('\n');

  const certsHtml = variant.certificationsAndTraining
    .map((c) => `<li>${escapeHtml(formatResumeCertification(c))}</li>`)
    .join('\n');

  const researchHtml = variant.includeResearch
    ? `
    <section>
      <h2>Research and Academic Work</h2>
      <div class="research-entry">
        <div class="research-title"><strong>${escapeHtml(norm(research.title))}</strong></div>
        <div class="research-meta">${escapeHtml(norm(research.metaLine))}</div>
        <p class="research-desc">${escapeHtml(norm(research.description))}</p>
        <div class="research-methods">${escapeHtml(norm(research.methodsLine))}</div>
      </div>
    </section>`
    : '';

  const highlightsHtml =
    variant.highlights && variant.highlights.length > 0
      ? `
    <section>
      <h2>Additional Highlights</h2>
      <ul>
        ${variant.highlights.map((h) => `<li>${escapeHtml(norm(h))}</li>`).join('\n')}
      </ul>
    </section>`
      : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(norm(contact.fullName))} - ${escapeHtml(norm(variant.roleTitle))}</title>
<style>
  @page {
    size: A4 portrait;
    margin: 11.5mm 13mm;
  }
  * {
    box-sizing: border-box;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: #ffffff;
    color: #111827;
    font-family: 'Arial', 'Helvetica', sans-serif;
    font-size: 9.5pt;
    line-height: 1.21;
    -webkit-print-color-adjust: exact;
  }
  a {
    color: #0f172a;
    text-decoration: none;
    border-bottom: 0.5pt solid #94a3b8;
  }
  header {
    text-align: center;
    border-bottom: 1.1pt solid #0f172a;
    padding-bottom: 6px;
    margin-bottom: 9px;
  }
  h1 {
    margin: 0;
    font-size: 22pt;
    font-weight: 700;
    letter-spacing: 0.7px;
    line-height: 1.08;
    color: #0f172a;
  }
  .contact {
    margin-top: 4px;
    font-size: 9.5pt;
    color: #1f2937;
    white-space: nowrap;
  }
  .contact .sep {
    margin: 0 7px;
    color: #64748b;
  }
  section {
    margin-bottom: 6.5px;
  }
  section:last-child {
    margin-bottom: 0;
  }
  h2 {
    margin: 0 0 4px;
    font-size: 11pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.45px;
    color: #0f172a;
    border-bottom: 0.75pt solid #cbd5e1;
    padding-bottom: 1.5px;
  }
  p.summary {
    margin: 0;
    color: #1f2937;
  }
  .skill-row {
    margin-bottom: 2px;
    color: #1f2937;
  }
  .skill-row:last-child {
    margin-bottom: 0;
  }
  .skill-label {
    font-weight: 700;
    color: #0f172a;
  }
  .entry {
    margin-bottom: 5px;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
  }
  .entry-title-wrap {
    font-size: 10pt;
    color: #0f172a;
  }
  .entry-title-wrap strong {
    font-weight: 700;
  }
  .subtitle {
    font-weight: 400;
    color: #334155;
  }
  .period {
    font-size: 9.2pt;
    color: #475569;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .project-status {
    margin-top: 1px;
    font-size: 8.9pt;
    font-weight: 600;
    color: #334155;
  }
  .stack {
    margin-top: 1.5px;
    font-size: 9pt;
    color: #334155;
  }
  .stack-key {
    font-weight: 600;
    color: #1e293b;
  }
  .sep {
    color: #94a3b8;
  }
  .inline-link {
    font-size: 8.9pt;
    color: #0f172a;
  }
  ul {
    margin: 2.5px 0 0 15px;
    padding: 0;
  }
  li {
    margin-bottom: 2px;
    color: #1f2937;
  }
  li:last-child {
    margin-bottom: 0;
  }
  .edu-block {
    margin-bottom: 3.5px;
  }
  .edu-block:last-child {
    margin-bottom: 0;
  }
  .edu-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
  }
  .edu-inst {
    font-size: 9.6pt;
    color: #0f172a;
  }
  .edu-inline-qual {
    font-weight: 400;
    color: #1f2937;
  }
  .edu-sub {
    margin-top: 1px;
    font-size: 9.3pt;
    color: #1f2937;
  }
  .edu-coursework {
    margin-top: 1.5px;
    font-size: 8.9pt;
    color: #334155;
    line-height: 1.18;
  }
  .cw-key {
    font-weight: 600;
    color: #0f172a;
  }
  .research-entry {
    margin: 0;
  }
  .research-title {
    font-size: 9.8pt;
    color: #0f172a;
    line-height: 1.24;
  }
  .research-meta {
    margin-top: 1.5px;
    font-size: 9pt;
    font-weight: 600;
    color: #334155;
  }
  .research-desc {
    margin: 2.5px 0 0;
    color: #1f2937;
  }
  .research-methods {
    margin-top: 2px;
    font-size: 9pt;
    color: #475569;
  }
</style>
</head>
<body>
  <header>
    <h1>${escapeHtml(norm(contact.fullName))}</h1>
    <div class="contact">
      <a href="${escapeHtml(contact.phoneHref)}">${escapeHtml(contact.phone)}</a>
      <span class="sep">|</span>
      <a href="${escapeHtml(contact.emailHref)}">${escapeHtml(contact.email)}</a>
      <span class="sep">|</span>
      <a href="${escapeHtml(contact.linkedinUrl)}">${escapeHtml(contact.linkedinLabel)}</a>
      <span class="sep">|</span>
      <a href="${escapeHtml(contact.githubUrl)}">${escapeHtml(contact.githubLabel)}</a>
    </div>
  </header>

  <section>
    <h2>Professional Summary</h2>
    <p class="summary">${escapeHtml(norm(variant.summary))}</p>
  </section>

  <section>
    <h2>${skillsHeading}</h2>
    ${skillsHtml}
  </section>

  <section>
    <h2>Projects</h2>
    ${projectsHtml}
  </section>

  <section>
    <h2>Education</h2>
    ${eduHtml}
  </section>

  <section>
    <h2>Training and Certifications</h2>
    <ul>
      ${certsHtml}
    </ul>
  </section>

  ${researchHtml}
  ${highlightsHtml}
</body>
</html>`;
}

const workDir = join(tmpdir(), `shubham-resumes-${Date.now()}`);
mkdirSync(workDir, { recursive: true });

try {
  const bundlePath = join(workDir, 'resumes.mjs');
  await esbuild.build({
    entryPoints: [resolve('src/data/resumes.ts')],
    outfile: bundlePath,
    bundle: true,
    format: 'esm',
    platform: 'node',
  });

  const mod = await import(pathToFileURL(bundlePath).href);
  const { resumeVariants } = mod;

  const targetFilenames = new Set(resumeVariants.map((v) => v.filename));
  for (const f of readdirSync(OUT_DIR)) {
    if (f.endsWith('.pdf') && !targetFilenames.has(f)) {
      unlinkSync(join(OUT_DIR, f));
      console.log(`Removed legacy PDF: ${f}`);
    }
  }

  const browser = findBrowser();
  const renderManifest = [];

  for (const variant of resumeVariants) {
    const htmlPath = join(workDir, `${variant.id}.html`);
    const pdfPath = join(OUT_DIR, variant.filename);
    const previewPath = join(PREVIEW_DIR, `${variant.id}.png`);
    const html = buildHtml(variant, mod);
    if (/[\u2013\u2014]/.test(html)) {
      throw new Error(`Em/en dash detected in HTML source for ${variant.id}`);
    }
    writeFileSync(htmlPath, html, 'utf8');

    execFileSync(
      browser,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--no-pdf-header-footer',
        '--run-all-compositor-stages-before-draw',
        `--print-to-pdf=${pdfPath}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: 'pipe' },
    );

    renderManifest.push({ pdf: pdfPath, out: previewPath, width: 1400, allPages: false });
  }

  const manifestPath = join(workDir, 'preview-manifest.json');
  writeFileSync(manifestPath, JSON.stringify(renderManifest, null, 2), 'utf8');
  execFileSync(
    'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', resolve('scripts/render-pdfs.ps1'), '-ManifestJson', manifestPath],
    { stdio: 'inherit' },
  );

  let errors = 0;
  for (const variant of resumeVariants) {
    const pdfPath = join(OUT_DIR, variant.filename);
    const previewPath = join(PREVIEW_DIR, `${variant.id}.png`);
    const rawPdf = readFileSync(pdfPath, 'latin1');
    const pages = (rawPdf.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
    const mediaMatch = rawPdf.match(/\/MediaBox\s*\[\s*0\s+0\s+([0-9.]+)\s+([0-9.]+)\s*\]/);
    const dims = mediaMatch ? `${Math.round(Number(mediaMatch[1]))}x${Math.round(Number(mediaMatch[2]))}pt` : 'unknown';

    const extracted = decodePdfText(rawPdf);
    if (/[\u2013\u2014]/.test(extracted)) {
      console.error(`FAIL: Unicode U+2013/U+2014 dash extracted in ${variant.filename}`);
      errors += 1;
    }

    if (variant.projects[0]?.title !== 'Helpora') {
      console.error(`FAIL: Helpora must be first project in ${variant.filename}`);
      errors += 1;
    }

    for (const p of variant.projects) {
      if (!extracted.includes(p.period)) {
        console.error(`FAIL: Missing exact date "${p.period}" for ${p.title} in ${variant.filename}`);
        errors += 1;
      }
    }

    const forbiddenFoundational = [
      /fitness management system/i,
      /photography website/i,
      /\bamography\b/i,
      /random number guessing game/i,
    ];
    for (const rx of forbiddenFoundational) {
      if (rx.test(extracted)) {
        console.error(`FAIL: Foundational project leaked (${rx}) into ${variant.filename}`);
        errors += 1;
      }
    }

    const requiredEdu = [
      '2022 - 2026',
      '2020 - 2021',
      '2017 - 2018',
      'Lovely Professional University (LPU)',
      'Bachelor of Technology in Computer Science and Engineering',
      'CGPA: 7.39/10',
      'Relevant Coursework:',
      'MP Board',
      'Physics, Chemistry and Mathematics (PCM)',
      '65%',
      'CBSE Board',
      '50.2%',
    ];
    for (const req of requiredEdu) {
      if (!extracted.includes(req)) {
        console.error(`FAIL: Missing education text "${req}" in ${variant.filename}`);
        errors += 1;
      }
    }
    if (/\btgpa\b/i.test(extracted)) {
      console.error(`FAIL: TGPA mentioned in ${variant.filename}`);
      errors += 1;
    }

    const uris = [...rawPdf.matchAll(/\/URI\s*\(([^)]+)\)/g)].map((m) => m[1]);
    for (const p of variant.projects) {
      if (p.liveUrl && !uris.includes(p.liveUrl)) {
        console.error(`FAIL: Missing Live URL "${p.liveUrl}" for ${p.title} in ${variant.filename}`);
        errors += 1;
      }
      if (p.github && !uris.includes(p.github)) {
        console.error(`FAIL: Missing GitHub URL "${p.github}" for ${p.title} in ${variant.filename}`);
        errors += 1;
      }
    }

    const { data, info } = await sharp(previewPath).raw().toBuffer({ resolveWithObject: true });
    let lastInkRow = 0;
    for (let y = 0; y < info.height; y++) {
      let rowHasInk = false;
      for (let x = 0; x < info.width; x++) {
        const idx = (y * info.width + x) * info.channels;
        if (data[idx] < 245 || data[idx + 1] < 245 || data[idx + 2] < 245) {
          rowHasInk = true;
          break;
        }
      }
      if (rowHasInk) lastInkRow = y;
    }
    const fillPct = ((lastInkRow / info.height) * 100).toFixed(1);
    console.log(`${variant.filename}: ${pages} page(s) · A4(${dims}) · fill ${fillPct}%`);
    if (pages !== 1) errors += 1;
  }

  if (errors > 0) {
    throw new Error(`Resume build failed validation with ${errors} error(s).`);
  }
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
