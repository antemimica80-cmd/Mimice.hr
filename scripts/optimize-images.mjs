// Za svaku sliku u public/img/ (jpg/png/webp) generira responzivne AVIF i WebP inačice
// u public/img/_opt/ i zapisuje manifest u src/data/images.json (širina, visina, inačice).
// Pokreće se automatski prije `npm run dev` i `npm run build`.
import { readdir, mkdir, writeFile, stat, readFile, unlink } from 'node:fs/promises';
import { createHash } from 'node:crypto';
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
const keep = new Set();

async function obradi(file) {
  const rel = '/' + path.relative(path.join(root, 'public'), file).split(path.sep).join('/');
  const base = path.relative(imgDir, file).replace(/\.[^.]+$/, '').split(path.sep).join('__');
  // Kratki sažetak sadržaja u imenu inačice: promjena slike daje novo ime, a
  // spremljene inačice (lokalno ili u CI cacheu) ostaju valjane bez obzira na datum datoteke.
  const hash = createHash('sha1').update(await readFile(file)).digest('hex').slice(0, 8);
  const meta = await sharp(file).metadata();
  const widths = WIDTHS.filter((w) => w < meta.width);
  widths.push(meta.width > 2400 ? 2400 : meta.width);
  const uniq = [...new Set(widths)];
  const variants = [];
  for (const w of uniq) {
    for (const fmt of ['avif', 'webp']) {
      const name = `${base}-${hash}-${w}.${fmt}`;
      const target = path.join(outDir, name);
      keep.add(name);
      let postoji = false;
      try {
        postoji = (await stat(target)).size > 0;
      } catch {}
      if (!postoji) {
        const pipe = sharp(file).rotate().resize({ width: w, withoutEnlargement: true });
        await (fmt === 'avif' ? pipe.avif({ quality: 55, effort: 2 }) : pipe.webp({ quality: 74 })).toFile(target);
        generated++;
      }
      variants.push({ w, fmt, src: `/img/_opt/${name}` });
    }
  }
  manifest[rel] = { width: meta.width, height: meta.height, variants };
}

// Nekoliko slika istodobno (sharp i sam koristi više jezgri).
const files = await walk(imgDir);
const POOL = 4;
let next = 0;
await Promise.all(
  Array.from({ length: POOL }, async () => {
    while (next < files.length) await obradi(files[next++]);
  }),
);

// Ukloni inačice koje više ne odgovaraju nijednoj slici.
let removed = 0;
for (const name of await readdir(outDir)) {
  if (!keep.has(name)) {
    await unlink(path.join(outDir, name));
    removed++;
  }
}

const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
await writeFile(manifestPath, JSON.stringify(sorted, null, 2) + '\n');
console.log(`images: ${files.length} slika, novih inačica: ${generated}, uklonjeno starih: ${removed}`);
