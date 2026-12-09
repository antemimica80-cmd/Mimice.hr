// Ispisuje sve {{PROVJERITI: ...}} oznake u /content i /src, s datotekom i brojem retka.
// Upotreba: npm run provjeriti            → ispis u terminal
//           npm run provjeriti -- --md    → Markdown popis (za PROVJERITI.md)
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const RE = /\{\{\s*PROVJERITI:?\s*([^}]*?)\s*\}\}/g;
const md = process.argv.includes('--md');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist', '.astro', '_opt'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(md|mdx|ya?ml|ts|astro|json)$/.test(e.name)) out.push(p);
  }
  return out;
}

const hits = [];
for (const dir of ['content', 'src']) {
  for (const file of await walk(path.join(root, dir))) {
    if (file.endsWith('provjeriti.ts') || file.endsWith('remark-provjeriti.mjs')) continue;
    const lines = (await readFile(file, 'utf8')).split('\n');
    lines.forEach((line, i) => {
      for (const m of line.matchAll(RE)) hits.push({ file: path.relative(root, file), line: i + 1, text: m[1] });
    });
  }
}

if (md) {
  let cur = '';
  console.log(`# PROVJERITI – popis (${hits.length})\n`);
  for (const h of hits) {
    if (h.file !== cur) {
      cur = h.file;
      console.log(`\n## ${cur}\n`);
    }
    console.log(`- [ ] r. ${h.line}: ${h.text}`);
  }
} else {
  for (const h of hits) console.log(`${h.file}:${h.line}  ${h.text}`);
  console.log(`\nUkupno: ${hits.length}`);
}
