// Generira privremene slike public/img/placeholder-<id>.jpg za svaku stavku iz content/_fotografije.yaml.
// Topli tonovi (kamen, kupe, more), mali line-art crtež i opis fotografije koju treba snimiti.
// Postojeće datoteke se NE prepisuju (osim s --force).
import { readFile, access } from 'node:fs/promises';
import { parse } from 'yaml';
import sharp from 'sharp';

const force = process.argv.includes('--force');
const list = parse(await readFile(new URL('../content/_fotografije.yaml', import.meta.url), 'utf8')) ?? [];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function wrap(text, max) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > max) {
      lines.push(line.trim());
      line = w;
    } else line += ' ' + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

/** Line-art motivi u koordinatama 0..200 × 0..120 */
const MOTIVI = {
  more: `<circle cx="150" cy="34" r="14"/><path d="M150 12v-6M150 62v-6M128 34h-6M178 34h-6M134 18l-4-4M166 50l4 4M166 18l4-4M134 50l-4 4"/>
    <path d="M20 70h90l-8 10q-37 9-74 0z M40 70l-14-18 M84 70l14-18"/>
    <path d="M0 96q12-8 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0M10 112q12-8 25 0t25 0t25 0t25 0t25 0t25 0t25 0"/>`,
  jelo: `<ellipse cx="100" cy="72" rx="78" ry="30"/><ellipse cx="100" cy="68" rx="52" ry="18"/>
    <path d="M70 64q10-14 24-6q8-10 20-2q12-4 18 8"/><path d="M22 30v40M14 30v12a8 8 0 0 0 16 0V30M182 30v40M182 30q-12 10 0 22"/>`,
  crkva: `<path d="M50 60L90 30l40 30M56 56v56h68V56M80 112V92a10 10 0 0 1 20 0v20M90 30V14M84 20h12M130 60V22h14v90M128 22l9-12 9 12"/><circle cx="90" cy="70" r="7"/>`,
  kuca: `<path d="M30 54L100 14l70 40M40 50v60h120V50M24 110h152"/><rect x="58" y="64" width="18" height="24"/><rect x="124" y="64" width="18" height="24"/>
    <path d="M58 64l-8 2v20l8 2M76 64l8 2v20l-8 2M124 64l-8 2v20l8 2M142 64l8 2v20l-8 2M92 110V86a8 8 0 0 1 16 0v24"/>`,
  planina: `<path d="M0 90l30-30 20 14 40-50 30 34 24-20 56 52"/><path d="M60 110v-10M60 92a12 9 0 1 0 0.1 0M140 110v-10M140 92a12 9 0 1 0 0.1 0"/><path d="M0 112h200" stroke-dasharray="6 8"/>`,
  sunce: `<circle cx="100" cy="70" r="26"/><path d="M100 30v-14M100 124v-14M60 70H46M154 70h-14M72 42l-10-10M128 98l10 10M128 42l10-10M72 98l-10 10"/>
    <path d="M10 104q15-8 30 0t30 0t30 0t30 0t30 0t30 0"/>`,
};
const motivFor = (id) =>
  id.startsWith('jelo') ? 'jelo' : id.includes('crkva') ? 'crkva' : /selo|kuca|apartman|skure/.test(id) ? 'kuca'
  : /dinara|maslin/.test(id) ? 'planina' : /zalazak/.test(id) ? 'sunce' : 'more';

let made = 0;
for (const p of list) {
  const out = new URL(`../public/img/placeholder-${p.id}.jpg`, import.meta.url);
  if (!force) {
    try {
      await access(out);
      continue;
    } catch {}
  }
  const w = Math.min(p.sirina ?? 1600, 1600);
  const h = Math.round(w * ((p.visina ?? 900) / (p.sirina ?? 1600)));
  const fs = Math.round(Math.min(w, h * 1.6) / 34);
  const lines = wrap(p.opis ?? '', Math.round((w * 0.55) / (fs * 0.55)));
  const artW = Math.min(w * 0.32, h * 0.5);
  const scale = artW / 200;
  const artX = (w - artW) / 2;
  const artY = h * 0.14;
  const textY = artY + 120 * scale + fs * 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f6ecdc"/><stop offset="0.6" stop-color="#efd9c2"/><stop offset="1" stop-color="#e4c1a8"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect x="${w * 0.03}" y="${h * 0.04}" width="${w * 0.94}" height="${h * 0.92}" fill="none" stroke="#a4482a" stroke-opacity="0.35" stroke-width="${Math.max(2, w / 600)}" stroke-dasharray="${w / 80} ${w / 120}"/>
    <g transform="translate(${artX} ${artY}) scale(${scale})" fill="none" stroke="#1d5e7e" stroke-width="${2.2}" stroke-linecap="round" stroke-linejoin="round">${MOTIVI[motivFor(p.id)]}</g>
    <text x="50%" y="${textY}" text-anchor="middle" font-family="serif" font-style="italic" font-size="${fs * 1.25}" fill="#a4482a">Ovdje dolazi fotografija</text>
    ${lines
      .map(
        (l, i) =>
          `<text x="50%" y="${textY + fs * 1.9 + i * fs * 1.4}" text-anchor="middle" font-family="serif" font-size="${fs}" fill="#4a3d30">${esc(l)}</text>`,
      )
      .join('')}
  </svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 78, mozjpeg: true }).toFile(out.pathname);
  made++;
}
console.log(`placeholders: generirano ${made}, ukupno na popisu ${list.length}`);
