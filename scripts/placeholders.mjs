// Generira privremene slike public/img/placeholder-<id>.jpg za svaku stavku iz content/_fotografije.yaml.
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
  const fs = Math.round(w / 34);
  const lines = wrap(p.opis ?? '', Math.round(w / (fs * 0.55)));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fc3da"/><stop offset="0.55" stop-color="#1c7fa6"/><stop offset="1" stop-color="#0b5675"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <path d="M0 ${h * 0.62} Q ${w * 0.25} ${h * 0.55} ${w * 0.5} ${h * 0.62} T ${w} ${h * 0.6} V ${h} H 0 Z" fill="#e3dac9" opacity="0.35"/>
    <text x="50%" y="${h * 0.18}" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="${fs * 1.3}" fill="#fff">FOTOGRAFIJA: ${esc(p.id)}</text>
    ${lines
      .map(
        (l, i) =>
          `<text x="50%" y="${h * 0.18 + fs * 1.8 + i * fs * 1.35}" text-anchor="middle" font-family="sans-serif" font-size="${fs}" fill="#fff">${esc(l)}</text>`,
      )
      .join('')}
  </svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 70, mozjpeg: true }).toFile(out.pathname);
  made++;
}
console.log(`placeholders: generirano ${made}, ukupno na popisu ${list.length}`);
