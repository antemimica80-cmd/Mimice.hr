// Za svaku sliku u public/img/ (jpg/png/webp) generira responzivne AVIF i WebP inačice
// u public/img/_opt/ i zapisuje manifest u src/data/images.json (širina, visina, inačice).
// Pokreće se automatski prije `npm run dev` i `npm run build`.
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const imgDir = path.join(root, 'public/img');
const outDir = path.join(imgDir, '_opt');
const manifestPath = path.join(root, 'src/data/images.json');
const WIDTHS = [480, 800, 1200, 1600, 2400];

await mkdir(outDir, { recursive: true });
await mkdir(path.dirname(manifestPath), { recursive: true });

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('_') || e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) out.push(p);
  }
  return out;
}

const manifest = {};
let generated = 0;
for (const file of await walk(imgDir)) {
  const rel = '/' + path.relative(path.join(root, 'public'), file).split(path.sep).join('/');
  const base = path.relative(imgDir, file).replace(/\.[^.]+$/, '').split(path.sep).join('__');
  const meta = await sharp(file).metadata();
  const srcMtime = (await stat(file)).mtimeMs;
  const widths = WIDTHS.filter((w) => w < meta.width);
  widths.push(meta.width > 2400 ? 2400 : meta.width);
  const uniq = [...new Set(widths)];
  const variants = [];
  for (const w of uniq) {
    for (const fmt of ['avif', 'webp']) {
      const name = `${base}-${w}.${fmt}`;
      const target = path.join(outDir, name);
      let fresh = false;
      try {
        fresh = (await stat(target)).mtimeMs >= srcMtime;
      } catch {}
      if (!fresh) {
        const pipe = sharp(file).rotate().resize({ width: w, withoutEnlargement: true });
        await (fmt === 'avif' ? pipe.avif({ quality: 55 }) : pipe.webp({ quality: 74 })).toFile(target);
        generated++;
      }
      variants.push({ w, fmt, src: `/img/_opt/${name}` });
    }
  }
  manifest[rel] = { width: meta.width, height: meta.height, variants };
}
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(`images: ${Object.keys(manifest).length} slika, novih inačica: ${generated}`);
