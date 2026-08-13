/**
 * Post-build guard: full-resolution originals never ship to a visitor.
 *
 * Astro copies ALL of public/ into dist/, including the multi-MB source
 * photos the responsive pipeline generates variants from. Nothing links to
 * them, but they'd still be fetchable (and uploaded on every deploy). This
 * deletes every manifest source (the originals that have .wNNN variants)
 * from dist/ after the build. Runs as the last step of `npm run build`.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const manifest = JSON.parse(
  await fs.readFile(path.join(ROOT, 'src', 'data', 'image-manifest.json'), 'utf8'),
);

let pruned = 0, bytes = 0;
for (const key of Object.keys(manifest)) {
  const file = path.join(ROOT, 'dist', key.replace(/^\//, ''));
  try {
    const st = await fs.stat(file);
    await fs.unlink(file);
    pruned++;
    bytes += st.size;
  } catch {
    // already absent — fine
  }
}
console.log(`pruned ${pruned} original(s) from dist/ (${(bytes / 1024 / 1024).toFixed(1)}MB never ships)`);
