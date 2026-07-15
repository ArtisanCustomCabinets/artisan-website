/**
 * Generates tasteful neutral placeholder photography for the three
 * placeholder projects, the home hero, and the OG share image.
 * These are stand-ins: replace them with real project photography
 * (same filenames, or update the project JSON) — see README.md.
 */
import sharp from 'sharp';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

// A quiet range of warm neutrals, cycled per photo.
const TONES = ['#DDD6CA', '#D3CCC0', '#C9C2B6', '#CFC9BE', '#D8D1C5', '#C4BDB1'];

function photoSvg({ w, h, tone, line1, line2, dark = false }) {
  const text = dark ? 'rgba(244,241,236,0.55)' : 'rgba(26,26,26,0.34)';
  const frame = dark ? 'rgba(244,241,236,0.25)' : 'rgba(26,26,26,0.14)';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <rect width="${w}" height="${h}" fill="${tone}"/>
  <rect x="${Math.round(w * 0.03)}" y="${Math.round(w * 0.03)}" width="${w - Math.round(w * 0.06)}" height="${h - Math.round(w * 0.06)}" fill="none" stroke="${frame}" stroke-width="2"/>
  <text x="50%" y="${h / 2 - 14}" font-family="Arial, Helvetica, sans-serif" font-size="${Math.round(w / 60)}" letter-spacing="${Math.round(w / 260)}" fill="${text}" text-anchor="middle">${line1}</text>
  <text x="50%" y="${h / 2 + Math.round(w / 42)}" font-family="Arial, Helvetica, sans-serif" font-size="${Math.round(w / 96)}" letter-spacing="${Math.round(w / 500)}" fill="${text}" text-anchor="middle">${line2}</text>
</svg>`;
}

async function writeJpg(file, svg) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  console.log('wrote', path.relative(ROOT, file));
}

const projects = [
  { slug: 'north-scottsdale-whole-home', count: 6 },
  { slug: 'paradise-valley-kitchen-study', count: 5 },
  { slug: 'arcadia-guest-house', count: 4 },
];

const W = 2400, H = 1600; // 3:2, the site's grid ratio

for (const { slug, count } of projects) {
  for (let i = 1; i <= count; i++) {
    const n = String(i).padStart(2, '0');
    const tone = TONES[(i - 1) % TONES.length];
    await writeJpg(
      path.join(ROOT, 'public', 'work', slug, `${n}.jpg`),
      photoSvg({
        w: W, h: H, tone,
        line1: `PLACEHOLDER PHOTO ${n}`,
        line2: 'Replace with project photography — see README',
      }),
    );
  }
}

// Hero: darker warm neutral so the parchment hero text reads.
await writeJpg(
  path.join(ROOT, 'public', 'images', 'hero.jpg'),
  photoSvg({
    w: 2560, h: 1707, tone: '#47423A', dark: true,
    line1: 'PLACEHOLDER HERO',
    line2: 'Replace with a full-bleed project photograph — see README',
  }),
);

// OG share image, 1200x630 — parchment card with the wordmark.
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#F4F1EC"/>
  <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#CCCCCC" stroke-width="1"/>
  <text x="50%" y="300" font-family="Georgia, 'Times New Roman', serif" font-size="72" font-weight="400" fill="#1A1A1A" text-anchor="middle">Artisan Custom Cabinets</text>
  <text x="50%" y="386" font-family="Arial, Helvetica, sans-serif" font-size="19" letter-spacing="4" fill="#8A6240" text-anchor="middle">CUSTOM CABINETRY FOR LUXURY BUILDERS — PHOENIX, ARIZONA</text>
</svg>`;
await writeJpg(path.join(ROOT, 'public', 'og.jpg'), og);

console.log('done');
