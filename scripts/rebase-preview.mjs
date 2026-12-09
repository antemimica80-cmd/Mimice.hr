/**
 * Priprema dist/ za PREGLED na GitHub Pages (https://<korisnik>.github.io/Mimice.hr/).
 * Stranica je građena za korijen domene (mimice.hr), pa ovdje svim apsolutnim putanjama
 * ("/hr/...", "/img/...", "/_astro/...") dodajemo prefiks repozitorija.
 * Koristi se SAMO u .github/workflows/preview.yml – produkcija (Hostinger) to ne treba.
 *
 * Upotreba: node scripts/rebase-preview.mjs dist /Mimice.hr
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const [dir = 'dist', base = '/Mimice.hr'] = process.argv.slice(2);
const pre = base.replace(/\/$/, '');

async function* walk(d) {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const fix = (s) =>
  s
    // href="/x", src="/x", action="/x" (ali ne "//cdn")
    .replace(/\b(href|src|action|poster)=(["'])\/(?!\/)/g, `$1=$2${pre}/`)
    // srcset="/a 480w, /b 800w"
    .replace(/\bsrcset=(["'])([^"']*)\1/g, (_m, q, v) => `srcset=${q}${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${pre}/`)}${q}`)
    // CSS url(/x)
    .replace(/url\((["']?)\/(?!\/)/g, `url($1${pre}/`)
    // <meta http-equiv="refresh" content="0; url=/hr/">
    .replace(/(content=["']\d+;\s*url=)\/(?!\/)/g, `$1${pre}/`)
    // 404: jezik iz putanje (prvi dio je sada ime repozitorija)
    .replace('location.pathname.split(`/`)[1]', `location.pathname.replace(${JSON.stringify(pre)},'').split(\`/\`)[1]`)
    .replace('.href=`/${t}/`', `.href=\`${pre}/\${t}/\``);

let n = 0;
for await (const f of walk(dir)) {
  if (!['.html', '.css'].includes(extname(f))) continue;
  const s = await readFile(f, 'utf8');
  const out = fix(s);
  if (out !== s) {
    await writeFile(f, out);
    n++;
  }
}
// Pregled ne smije u tražilice; .nojekyll da GitHub Pages ne sakrije mapu _astro.
await writeFile(join(dir, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
await writeFile(join(dir, '.nojekyll'), '');
console.log(`rebase-preview: ${n} datoteka prilagođeno za ${pre}/`);
