// Organizes all 19 certificates and the academic research paper into public/,
// converts image certificates to WebP, creates redacted public PDFs where PII exists,
// and generates aspect-ratio-preserving WebP thumbnails via Windows.Data.Pdf + Sharp.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import sharp from 'sharp';

const SRC_DIR = 'C:\\Users\\ASUS\\Desktop\\Certificates';
const PUBLIC = resolve('public');

const ITEMS = [
  // Category 1 — AI & ML
  { id: 'supervised-ml', src: 'Coursera W44WY9FK7Y9O.pdf', dest: 'certificates/ai-ml/supervised-machine-learning-stanford.pdf', type: 'pdf' },
  { id: 'generative-models-infosys', src: 'Generative models for developers.pdf', dest: 'certificates/ai-ml/generative-models-infosys.pdf', type: 'pdf' },
  { id: 'prompt-engineering-vanderbilt', src: 'Week3(ii) - Week6 Coursera X7S8A438V4XT.pdf', dest: 'certificates/ai-ml/prompt-engineering-vanderbilt.pdf', type: 'pdf' },
  { id: 'genai-for-everyone', src: 'Week1(ii) Coursera M3DZCP6FMC4X.pdf', dest: 'certificates/ai-ml/generative-ai-for-everyone-deeplearningai.pdf', type: 'pdf' },

  // Category 2 — Data Analytics & BI
  { id: 'sap-data-analyst', src: 'SAP Certified - Data Analyst - SAP Analytics Cloud.pdf', dest: 'certificates/data-analytics/sap-analytics-cloud-data-analyst.pdf', type: 'pdf' },
  { id: 'tableau-analysis', src: 'Coursera 56ZP60YPUJBY.pdf', dest: 'certificates/data-analytics/data-analysis-with-tableau.pdf', type: 'pdf' },
  { id: 'excel-business-spec', src: 'Coursera SBVFDWHMTC7H.pdf', dest: 'certificates/data-analytics/excel-skills-for-business-specialization.pdf', type: 'pdf' },
  { id: 'r-programming-jhu', src: 'R Programming Coursera LKDBXZ4ZG955.pdf', dest: 'certificates/data-analytics/r-programming-johns-hopkins.pdf', type: 'pdf' },

  // Category 3 — Software Engineering
  { id: 'mern-cipherschools', src: 'MERN.jpg', dest: 'certificates/software-engineering/mern-stack-cipherschools.webp', type: 'image' },
  { id: 'dsa-cipherschools', src: 'DSA.jpg', dest: 'certificates/software-engineering/dsa-cipherschools.webp', type: 'image' },
  { id: 'oop-iamneo', src: 'CSE202 IAMNEO_CERTIFICATE.pdf', dest: 'certificates/software-engineering/oop-lpu-iamneo.pdf', type: 'pdf' },
  { id: 'dsa-iamneo', src: 'CSE205 IAMNEO_CERTIFICATE.pdf', dest: 'certificates/software-engineering/dsa-lpu-iamneo.pdf', type: 'pdf' },

  // Category 4 — Cloud & Networking
  { id: 'cloud-computing-nptel', src: 'Cloud Computing.pdf', dest: 'certificates/cloud-networking/cloud-computing-nptel.pdf', type: 'pdf' },
  { id: 'networking-google', src: 'shubham Coursera 5URM3N57RMYN.pdf', dest: 'certificates/cloud-networking/bits-and-bytes-networking-google.pdf', type: 'pdf' },

  // Category 5 — Project & Product Management
  { id: 'agile-pm-cu', src: 'Coursera 1KBLTRXKQKAF.pdf', dest: 'certificates/project-management/agile-project-management.pdf', type: 'pdf' },
  { id: 'pm-foundations-cu', src: 'Coursera LJZLV0GORQ8B.pdf', dest: 'certificates/project-management/project-management-foundations.pdf', type: 'pdf' },

  // Category 6 — Professional Development & Languages
  { id: 'master-26-lpu', src: '12213077_384_06_14_2024.pdf', dest: 'certificates/professional-development/master-26-placement-interviews-redacted.pdf', type: 'pdf-redact-master26' },
  { id: 'spanish-uc-davis', src: 'Coursera F1FP3TK99LSZ.pdf', dest: 'certificates/professional-development/spanish-vocabulary-uc-davis.pdf', type: 'pdf' },

  // Category 7 — Volunteering & Social Responsibility
  { id: 'brass-ngo-volunteering', src: 'shubham_ngo_certificate.jpg', dest: 'certificates/volunteering/community-development-brass-sansthaan.webp', type: 'image' },

  // Research Paper
  { id: 'crop-advisory-research', src: 'Research Paper - Capstone Project.pdf', dest: 'research/crop-advisory-research-paper.pdf', type: 'pdf-redact-research' },
];

/** Builds a crisp multi-page PDF directly from JPEG page buffers (zero external dependencies). */
function buildPdfFromJpegs(pages) {
  const chunks = [];
  let offset = 0;
  const xref = [];

  const push = (val) => {
    const buf = typeof val === 'string' ? Buffer.from(val, 'latin1') : val;
    chunks.push(buf);
    offset += buf.length;
  };
  const addObj = (id, body) => {
    xref[id] = offset;
    push(`${id} 0 obj\n`);
    push(body);
    push(`\nendobj\n`);
  };

  push('%PDF-1.4\n');
  const pageIds = pages.map((_, i) => 3 + i * 3);
  addObj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  addObj(2, `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`);

  pages.forEach((p, i) => {
    const pageId = 3 + i * 3;
    const contentId = pageId + 1;
    const imgId = pageId + 2;
    const ptW = +(p.width * 72 / 150).toFixed(2);
    const ptH = +(p.height * 72 / 150).toFixed(2);
    const stream = `q\n${ptW} 0 0 ${ptH} 0 0 cm\n/Im0 Do\nQ\n`;

    addObj(
      pageId,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ptW} ${ptH}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>`,
    );
    addObj(contentId, `<< /Length ${stream.length} >>\nstream\n${stream}endstream`);
    xref[imgId] = offset;
    push(
      `${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`,
    );
    push(p.jpeg);
    push('\nendstream\nendobj\n');
  });

  const xrefPos = offset;
  const maxId = 2 + pages.length * 3;
  push(`xref\n0 ${maxId + 1}\n0000000000 65535 f \n`);
  for (let id = 1; id <= maxId; id++) {
    push(`${String(xref[id]).padStart(10, '0')} 00000 n \n`);
  }
  push(`trailer\n<< /Size ${maxId + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`);
  return Buffer.concat(chunks);
}

const workDir = join(tmpdir(), `build-creds-${Date.now()}`);
mkdirSync(workDir, { recursive: true });
mkdirSync(join(PUBLIC, 'thumbnails'), { recursive: true });

try {
  const renderManifest = [];

  for (const item of ITEMS) {
    const srcPath = join(SRC_DIR, item.src);
    if (!existsSync(srcPath)) throw new Error(`Missing source file: ${srcPath}`);
    const destPath = join(PUBLIC, item.dest);
    mkdirSync(dirname(destPath), { recursive: true });

    if (item.type === 'pdf') {
      copyFileSync(srcPath, destPath);
      renderManifest.push({ pdf: srcPath, out: join(workDir, `${item.id}.png`), width: 720, allPages: false });
    } else if (item.type === 'image') {
      await sharp(srcPath).webp({ quality: 92 }).toFile(destPath);
      await sharp(srcPath).resize({ width: 640 }).webp({ quality: 86 }).toFile(join(PUBLIC, 'thumbnails', `${item.id}.webp`));
    } else if (item.type === 'pdf-redact-master26') {
      renderManifest.push({ pdf: srcPath, out: join(workDir, `${item.id}.png`), width: 1600, allPages: false });
    } else if (item.type === 'pdf-redact-research') {
      renderManifest.push({ pdf: srcPath, outPattern: join(workDir, `${item.id}_p{page}.png`), width: 1400, allPages: true });
    }
  }

  const manifestPath = join(workDir, 'manifest.json');
  writeFileSync(manifestPath, JSON.stringify(renderManifest, null, 2), 'utf8');

  execFileSync(
    'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', resolve('scripts/render-pdfs.ps1'), '-ManifestJson', manifestPath],
    { stdio: 'inherit' },
  );

  // 1. Redact MASTER 26 (mask family member name & university registration number)
  {
    const img = sharp(join(workDir, 'master-26-lpu.png'));
    const { width, height } = await img.metadata();
    const maskSvg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${Math.round(width * 0.695)}" y="${Math.round(height * 0.486)}" width="${Math.round(width * 0.175)}" height="${Math.round(height * 0.025)}" fill="#ffffff"/>
      <rect x="${Math.round(width * 0.790)}" y="${Math.round(height * 0.526)}" width="${Math.round(width * 0.105)}" height="${Math.round(height * 0.025)}" fill="#ffffff"/>
    </svg>`;
    const redactedBuf = await img.composite([{ input: Buffer.from(maskSvg) }]).jpeg({ quality: 92 }).toBuffer({ resolveWithObject: true });
    writeFileSync(
      join(PUBLIC, 'certificates/professional-development/master-26-placement-interviews-redacted.pdf'),
      buildPdfFromJpegs([{ jpeg: redactedBuf.data, width: redactedBuf.info.width, height: redactedBuf.info.height }]),
    );
    await sharp(redactedBuf.data).resize({ width: 640 }).webp({ quality: 86 }).toFile(join(PUBLIC, 'thumbnails/master-26-lpu.webp'));
  }

  // 2. Redact Research Paper co-author emails on Page 1 while keeping authorship & LPU affiliations intact
  {
    const p1 = sharp(join(workDir, 'crop-advisory-research_p1.png'));
    const { width, height } = await p1.metadata();
    const maskSvg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${Math.round(width * 0.36)}" y="${Math.round(height * 0.127)}" width="${Math.round(width * 0.59)}" height="${Math.round(height * 0.018)}" fill="#ffffff"/>
      <rect x="${Math.round(width * 0.06)}" y="${Math.round(height * 0.184)}" width="${Math.round(width * 0.89)}" height="${Math.round(height * 0.018)}" fill="#ffffff"/>
    </svg>`;
    const p1Redacted = await p1.composite([{ input: Buffer.from(maskSvg) }]).jpeg({ quality: 90 }).toBuffer({ resolveWithObject: true });
    await sharp(p1Redacted.data).resize({ width: 640 }).webp({ quality: 86 }).toFile(join(PUBLIC, 'thumbnails/crop-advisory-research.webp'));

    const pdfPages = [{ jpeg: p1Redacted.data, width: p1Redacted.info.width, height: p1Redacted.info.height }];
    for (let i = 2; i <= 6; i++) {
      const res = await sharp(join(workDir, `crop-advisory-research_p${i}.png`)).jpeg({ quality: 90 }).toBuffer({ resolveWithObject: true });
      pdfPages.push({ jpeg: res.data, width: res.info.width, height: res.info.height });
    }
    writeFileSync(join(PUBLIC, 'research/crop-advisory-research-paper.pdf'), buildPdfFromJpegs(pdfPages));
  }

  // 3. Generate thumbnails for the remaining 16 standard PDFs
  for (const item of ITEMS) {
    if (item.type !== 'pdf') continue;
    await sharp(join(workDir, `${item.id}.png`))
      .resize({ width: 640 })
      .webp({ quality: 86 })
      .toFile(join(PUBLIC, 'thumbnails', `${item.id}.webp`));
  }

  console.log('All 19 certificates, 1 research paper, and 20 thumbnails built cleanly!');
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
