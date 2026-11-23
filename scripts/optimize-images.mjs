/**
 * Build-time image pipeline. Scans public/gallery and public/images for
 * original photos (.jpg/.jpeg/.png), generates responsive avif/webp/jpg
 * variants alongside them (photo.jpg -> photo.w800.avif, ...), and writes
 * src/data/image-manifest.json with intrinsic dimensions so every <img>
 * ships explicit width/height (zero layout shift).
 *
 * PNG originals with an alpha channel (cut-out shots on a transparent
 * background) keep their transparency: avif/webp with alpha and a PNG
 * fallback instead of JPG. Their manifest entry carries "alpha": true so
 * components/Pic.astro serves the PNG fallback. Every other image is
 * handled exactly as before.
 *
 * Runs automatically as part of `npm run build`. Idempotent: variants are
 * skipped unless the original is newer.
 */
import sharp from 'sharp';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');
const SCAN_DIRS = ['gallery', 'images'];
const WIDTHS = [480, 800, 1200, 1800];
const FORMATS = [
  ['avif', (img) => img.avif({ quality: 55, effort: 3 })],
  ['webp', (img) => img.webp({ quality: 72 })],
  ['jpg', (img) => img.jpeg({ quality: 78, mozjpeg: true })],
];
// Transparent sources: same avif/webp (both keep alpha), PNG in place of JPG.
const ALPHA_FORMATS = [
  FORMATS[0],
  FORMATS[1],
  ['png', (img) => img.png({ compressionLevel: 9, effort: 10 })],
];

const isOriginal = (f) => /\.(jpe?g|png)$/i.test(f) && !/\.w\d+\.\w+$/i.test(f);

async function walk(dir) {
  let out = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(await walk(p));
    else if (isOriginal(e.name)) out.push(p);
  }
  return out;
}

async function fresh(outFile, srcMtime) {
  try {
    const st = await fs.stat(outFile);
    return st.mtimeMs >= srcMtime;
  } catch {
    return false;
  }
}

const manifest = {};
let generated = 0;

for (const dir of SCAN_DIRS) {
  for (const file of await walk(path.join(PUBLIC, dir))) {
    const meta = await sharp(file).metadata();
    const srcMtime = (await fs.stat(file)).mtimeMs;
    const widths = WIDTHS.filter((w) => w <= meta.width);
    if (!widths.length) widths.push(meta.width);
    const base = file.replace(/\.(jpe?g|png)$/i, '');
    const alpha = meta.format === 'png' && meta.hasAlpha;

    for (const w of widths) {
      for (const [ext, encode] of alpha ? ALPHA_FORMATS : FORMATS) {
        const outFile = `${base}.w${w}.${ext}`;
        if (await fresh(outFile, srcMtime)) continue;
        await encode(sharp(file).resize(w)).toFile(outFile);
        generated++;
      }
    }

    const key = '/' + path.relative(PUBLIC, file).split(path.sep).join('/');
    manifest[key] = alpha
      ? { width: meta.width, height: meta.height, widths, alpha: true }
      : { width: meta.width, height: meta.height, widths };
  }
}

const manifestPath = path.join(ROOT, 'src', 'data', 'image-manifest.json');
await fs.mkdir(path.dirname(manifestPath), { recursive: true });
await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`images: ${Object.keys(manifest).length} originals, ${generated} variants generated`);
