/**
 * Derived brand assets, all generated from the master logo file
 * brand/reveal-logo.png (per the brand standard: one master logo file
 * at every size — never retyped, never redrawn).
 *
 *   public/brand/logo-header.png        ink/walnut on transparent (retina, 3x)
 *   public/brand/logo-header-light.png  parchment on transparent, for the
 *                                       transparent nav over the home hero
 *   public/favicon-32.png               wordmark on parchment
 *   public/favicon-192.png
 *   public/favicon-512.png
 *   public/apple-touch-icon.png         180x180
 *   public/og.jpg                       1200x630 share image, logo on parchment
 *
 * Run: node scripts/generate-brand-assets.mjs   (idempotent, overwrites)
 */
import sharp from 'sharp';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'brand', 'reveal-logo.png');
const OUT_BRAND = path.join(ROOT, 'public', 'brand');

const PARCHMENT = { r: 244, g: 241, b: 236 }; // #F4F1EC

await fs.mkdir(OUT_BRAND, { recursive: true });

// Trim the white field around the wordmark, keep a hair of breathing room.
const trimmed = await sharp(SRC).trim({ threshold: 12 }).toBuffer();

/**
 * The master file is ink + walnut on white. Remove the white matte:
 * alpha = distance from white; un-composite the color so ink stays ink
 * and walnut stays walnut on any background.
 */
async function transparent(buffer, { tint } = {}) {
  const { data, info } = await sharp(buffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const a = 1 - Math.min(r, g, b) / 255;
    if (a <= 0.02) {
      data[i + 3] = 0;
      continue;
    }
    if (tint) {
      data[i] = tint.r; data[i + 1] = tint.g; data[i + 2] = tint.b;
    } else {
      data[i] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - a)) / a)));
      data[i + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - a)) / a)));
      data[i + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - a)) / a)));
    }
    data[i + 3] = Math.round(a * 255);
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
}

// Header lockups — 540px wide covers a 180px CSS display at 3x.
const headerDark = await transparent(trimmed);
await headerDark.clone().resize(540).png().toFile(path.join(OUT_BRAND, 'logo-header.png'));
const headerLight = await transparent(trimmed, { tint: PARCHMENT });
await headerLight.resize(540).png().toFile(path.join(OUT_BRAND, 'logo-header-light.png'));

// Square marks on parchment (favicons + touch icon). The wordmark simply
// gets smaller — no icon, no monogram substitute.
async function square(size, inset, file) {
  const logo = await sharp(trimmed)
    .resize(Math.round(size * inset), Math.round(size * inset), {
      fit: 'inside',
    })
    .toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 3, background: PARCHMENT },
  })
    .composite([{ input: logo, blend: 'multiply', gravity: 'centre' }])
    .png()
    .toFile(path.join(ROOT, 'public', file));
}
await square(32, 0.94, 'favicon-32.png');
await square(192, 0.88, 'favicon-192.png');
await square(512, 0.84, 'favicon-512.png');
await square(180, 0.86, 'apple-touch-icon.png');

// OG / social share — 1200x630, logo centered on parchment.
const ogLogo = await sharp(trimmed).resize(680, 360, { fit: 'inside' }).toBuffer();
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: PARCHMENT },
})
  .composite([{ input: ogLogo, blend: 'multiply', gravity: 'centre' }])
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(path.join(ROOT, 'public', 'og.jpg'));

console.log('brand assets generated from brand/reveal-logo.png');
