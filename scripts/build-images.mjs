// Builds optimized portrait assets and the social share card from portrait-source.jpg.
// Uses a border flood-fill matte so only the exterior studio backdrop becomes transparent,
// keeping light clothing (turtleneck/pocket square) fully opaque.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const SOURCE = 'portrait-source.jpg';
const { data: rgb, info } = await sharp(SOURCE)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height } = info;
const total = width * height;

// Flood-fill from all border pixels to identify connected white/near-white background.
const visited = new Uint8Array(total);
const bgMask = new Uint8Array(total);
const queue = new Int32Array(total);
let head = 0;
let tail = 0;

const isBackdrop = (idx) => {
  const o = idx * 3;
  const r = rgb[o];
  const g = rgb[o + 1];
  const b = rgb[o + 2];
  const minC = Math.min(r, g, b);
  const maxC = Math.max(r, g, b);
  // Bright neutral white/near-white studio backdrop
  return minC >= 224 && maxC - minC <= 22;
};

const enqueue = (idx) => {
  if (!visited[idx] && isBackdrop(idx)) {
    visited[idx] = 1;
    bgMask[idx] = 1;
    queue[tail++] = idx;
  }
};

for (let x = 0; x < width; x++) {
  enqueue(x);
}
for (let y = 0; y < height; y++) {
  enqueue(y * width);
  enqueue(y * width + (width - 1));
}

while (head < tail) {
  const cur = queue[head++];
  const x = cur % width;
  const y = (cur - x) / width;
  if (x > 0) enqueue(cur - 1);
  if (x + 1 < width) enqueue(cur + 1);
  if (y > 0) enqueue(cur - width);
  if (y + 1 < height) enqueue(cur + width);
}

// Compute soft alpha matte (0 = background, 255 = subject), feathering 2px fringe around hair/shoulders.
const alphaRaw = Buffer.alloc(total);
for (let i = 0; i < total; i++) {
  if (bgMask[i]) {
    alphaRaw[i] = 0;
  } else {
    const o = i * 3;
    const r = rgb[o];
    const g = rgb[o + 1];
    const b = rgb[o + 2];
    const x = i % width;
    const y = (i - x) / width;
    let touchesBg1 = false;
    let touchesBg2 = false;
    for (let dy = -2; dy <= 2; dy++) {
      const ny = y + dy;
      if (ny < 0 || ny >= height) continue;
      for (let dx = -2; dx <= 2; dx++) {
        const nx = x + dx;
        if (nx >= 0 && nx < width && bgMask[ny * width + nx]) {
          if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) touchesBg1 = true;
          touchesBg2 = true;
        }
      }
    }
    if (touchesBg1) {
      const lum = (r + g + b) / 3;
      alphaRaw[i] = lum > 170 ? 0 : 120;
    } else if (touchesBg2) {
      const lum = (r + g + b) / 3;
      alphaRaw[i] = lum > 195 ? Math.max(0, Math.round(((245 - lum) / 50) * 200)) : 230;
    } else {
      alphaRaw[i] = 255;
    }
  }
}

const softAlpha = await sharp(alphaRaw, { raw: { width, height, channels: 1 } })
  .blur(0.75)
  .extractChannel(0)
  .raw()
  .toBuffer();

const rgba = Buffer.alloc(total * 4);
for (let i = 0; i < total; i++) {
  const o3 = i * 3;
  const o4 = i * 4;
  rgba[o4] = rgb[o3];
  rgba[o4 + 1] = rgb[o3 + 1];
  rgba[o4 + 2] = rgb[o3 + 2];
  rgba[o4 + 3] = softAlpha[i];
}

// Trim transparent margins on top/sides while keeping the bottom anchored cleanly.
const cutout = await sharp(rgba, { raw: { width, height, channels: 4 } })
  .png()
  .toBuffer();

for (const w of [1100, 720, 420]) {
  await sharp(cutout)
    .resize({ width: w })
    .webp({ quality: 86, alphaQuality: 92 })
    .toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630) on a dark cinematic backdrop
const portrait = await sharp(cutout).resize({ height: 590 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs>
        <rect width="1200" height="630" fill="url(#g)"/>
      </svg>`),
    },
    { input: portrait, gravity: 'southeast' },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="300" font-family="Impact, 'Arial Narrow', sans-serif" font-size="128" fill="#f4f1ec" letter-spacing="4">SHUBHAM</text>
        <text x="78" y="352" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE SERIES</text>
        <text x="78" y="420" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="17" fill="#a7a6ad" letter-spacing="4">SOFTWARE DEVELOPMENT • AI / ML • PRODUCT</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 86 })
  .toFile(`${OUT}/og-image.jpg`);

console.log('images built successfully');
