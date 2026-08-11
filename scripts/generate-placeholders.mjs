/**
 * Generates tasteful neutral placeholder photography for the room category
 * galleries, the door-profile tiles, and the home hero.
 * These are stand-ins: replace them with real photography
 * (same filenames, or update the content JSON) — see README.md.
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

// Room category galleries — counts match content/galleries/*.json.
const galleries = [
  { slug: 'kitchens', label: 'KITCHEN', count: 6 },
  { slug: 'bathrooms', label: 'BATHROOM', count: 4 },
  { slug: 'functional-spaces', label: 'FUNCTIONAL SPACE', count: 6 },
];

const W = 2400, H = 1600; // 3:2, the site's grid ratio

for (const { slug, label, count } of galleries) {
  for (let i = 1; i <= count; i++) {
    const n = String(i).padStart(2, '0');
    const tone = TONES[(i - 1) % TONES.length];
    await writeJpg(
      path.join(ROOT, 'public', 'gallery', slug, `${n}.jpg`),
      photoSvg({
        w: W, h: H, tone,
        line1: `PLACEHOLDER ${label} PHOTO ${n}`,
        line2: 'Replace with project photography — see README',
      }),
    );
  }
}

// Cabinet style tiles — square, matching content/styles.json.
const cabinetStyles = [
  { file: 'full-access.jpg', label: 'FULL ACCESS CABINETRY' },
  { file: 'integrated-pull.jpg', label: 'INTEGRATED PULL FULL ACCESS' },
];
for (const [i, { file, label }] of cabinetStyles.entries()) {
  await writeJpg(
    path.join(ROOT, 'public', 'images', 'styles', file),
    photoSvg({
      w: 1200, h: 1200, tone: TONES[i % TONES.length],
      line1: label,
      line2: 'Placeholder — replace with cabinet photography',
    }),
  );
}

// Door profile tiles — square, matching content/profiles.json.
const PROFILE_COUNT = 7;
for (let i = 1; i <= PROFILE_COUNT; i++) {
  const n = String(i).padStart(2, '0');
  const tone = TONES[(i - 1) % TONES.length];
  await writeJpg(
    path.join(ROOT, 'public', 'images', 'profiles', `profile-${n}.jpg`),
    photoSvg({
      w: 1200, h: 1200, tone,
      line1: `PROFILE ${n}`,
      line2: 'Placeholder — replace with light-box door shot',
    }),
  );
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

// Mobile hero: the art-directed portrait crop served at phone widths.
await writeJpg(
  path.join(ROOT, 'public', 'images', 'hero-mobile.jpg'),
  photoSvg({
    w: 1440, h: 2160, tone: '#47423A', dark: true,
    line1: 'PLACEHOLDER MOBILE HERO',
    line2: 'Portrait crop of the hero shot — see README',
  }),
);

// Team portraits: a dignified initials-on-parchment stand-in (brand tokens,
// never a stock face) until the real portrait lands.
function initialsSvg({ w, h, initials }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <rect width="${w}" height="${h}" fill="#F4F1EC"/>
  <rect x="${Math.round(w * 0.04)}" y="${Math.round(w * 0.04)}" width="${w - Math.round(w * 0.08)}" height="${h - Math.round(w * 0.08)}" fill="none" stroke="#CCCCCC" stroke-width="2"/>
  <text x="50%" y="50%" dy="0.35em" font-family="Georgia, 'Times New Roman', serif" font-size="${Math.round(w / 3.4)}" letter-spacing="${Math.round(w / 60)}" fill="#8A6240" text-anchor="middle">${initials}</text>
</svg>`;
}

await writeJpg(
  path.join(ROOT, 'public', 'images', 'team-luke.jpg'),
  initialsSvg({ w: 1200, h: 1500, initials: 'LE' }),
);
