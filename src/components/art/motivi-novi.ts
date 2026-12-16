// Novi line-art motivi (odobreni). Svaki: [viewBox, SVG sadržaj]. Boja = currentColor.
const rays = (cx: number, cy: number, r1: number, rs: number[], n: number, from: number, to: number) => Array.from({ length: n }, (_, i) => {
  const a = from + (i * (to - from)) / (n - 1); const r2 = rs[i % rs.length];
  return `<path d="M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)} L${(cx + r2 * Math.cos(a)).toFixed(1)} ${(cy + r2 * Math.sin(a)).toFixed(1)}"/>`;
}).join('');
const ribs = Array.from({ length: 9 }, (_, i) => {
  const a = Math.PI * (1.12 + (i * 0.76) / 8); // lepeza
  return `<path d="M50 78 L${(50 + 64 * Math.cos(a)).toFixed(1)} ${(80 + 64 * Math.sin(a)).toFixed(1)}" stroke-width="1.4"/>`;
}).join('');
const val = (y: number, x0: number, n: number, w = 20, h = 7) => `M${x0} ${y}` + ' ' + Array.from({ length: n }, () => `q${w / 2} -${h} ${w} 0`).join(' ');
export const NOVI: Record<string, [string, string]> = {
  skoljka: ['0 0 100 92', `
    <clipPath id="sk"><path d="M50 78 C22 74 6 54 10 34 C14 16 32 6 50 6 C68 6 86 16 90 34 C94 54 78 74 50 78 Z"/></clipPath>
    <path d="M50 78 C22 74 6 54 10 34 C14 16 32 6 50 6 C68 6 86 16 90 34 C94 54 78 74 50 78 Z"/>
    <g clip-path="url(#sk)">${ribs}</g>
    <path d="M40 76 L32 86 Q50 82 68 86 L60 76" />
    <path d="M18 28 q4 -3 8 0 M74 28 q4 -3 8 0 M44 14 q6 -3 12 0" stroke-width="1.2"/>`],
  'sunce-more': ['0 0 140 92', `
    <path d="M46 50 A24 24 0 0 1 94 50"/>
    ${rays(70, 50, 30, [40, 46], 9, Math.PI, 2 * Math.PI)}
    <path d="M4 50 H136"/>
    <path d="M50 60 H90 M57 68 H83 M63 76 H77 M67 84 H73" stroke-width="1.5"/>
    <path d="${val(62, 6, 2, 16, 4)} M104 62 q8 -4 16 0 t16 0" stroke-width="1.4"/>`],
  valovi: ['0 0 160 76', `
    <path d="M4 26 q10 -16 22 -8 q-8 2 -6 8 q4 5 12 -2 q10 -14 22 -6 q-8 2 -6 8 q4 5 12 -2 q10 -14 22 -6 q-8 2 -6 8 q4 5 12 -2 q10 -14 22 -6 q-8 2 -6 8 q4 5 12 -2 q6 -6 12 -4"/>
    <path d="${val(46, 8, 7, 20, 8)}" stroke-width="1.6"/>
    <path d="${val(62, 18, 6, 20, 6)}" stroke-width="1.4"/>`],
  barka: ['0 0 160 96', `
    <path d="M10 54 H150 L140 68 Q80 80 22 70 Z"/>
    <path d="M14 54 L8 44 M146 54 L154 42"/>
    <path d="M24 61 H136" stroke-width="1.4"/>
    <path d="M60 54 V22 M60 26 H76 M70 26 V36"/>
    <path d="M64 36 h12 l-2 10 h-8 Z"/>
    <path d="M68 46 v8" stroke-width="1.4"/>
    <path d="M100 54 L128 30 M126 28 l6 4" stroke-width="1.8"/>
    <path d="${val(82, 4, 8, 19, 5)}" stroke-width="1.4"/>`],
  brod: ['0 0 140 124', `
    <path d="M14 88 H126 L116 102 Q70 112 26 104 Z"/>
    <path d="M18 88 L12 78 M122 88 L130 76"/>
    <path d="M70 88 V20"/>
    <path d="M70 22 C88 40 104 62 110 82 L70 82 Z"/>
    <path d="M66 24 C54 44 40 64 30 82 H66" />
    <path d="M70 18 l10 -4 l-10 -4" stroke-width="1.4"/>
    <path d="M78 50 H96 M74 66 H104" stroke-width="1.2"/>
    <path d="${val(114, 6, 6, 22, 5)}" stroke-width="1.4"/>`],
  suhozid: ['0 0 180 80', (() => {
    // tri reda nepravilnog, zaobljenog kamenja (bez žbuke)
    const redovi: [number, number, number[]][] = [[56, 18, [26, 34, 22, 30, 28, 24]], [36, 18, [20, 30, 26, 34, 22, 32]], [16, 18, [30, 24, 34, 22, 28]]];
    const nagib = [-3, 2, -1, 3, -2, 1, 2, -3];
    let out = '<path d="M2 76 H178"/>', k = 0;
    redovi.forEach(([y, h, sir], r) => {
      let x = r === 1 ? 8 : r === 2 ? 14 : 4;
      sir.forEach((w) => {
        const t = nagib[k++ % nagib.length];
        out += `<rect x="${x}" y="${y + (k % 2)}" width="${w - 2}" height="${h - (k % 3)}" rx="6" transform="rotate(${t} ${x + w / 2} ${y + h / 2})"/>`;
        x += w;
      });
    });
    return out + '<path d="M22 64 q4 -2 8 0 M96 44 q5 -2 9 1 M62 24 q4 -2 8 0 M140 62 q4 -2 8 0" stroke-width="1.2"/>';
  })()],
  'stablo-masline': ['0 0 130 140', `
    <path d="M56 132 C58 112 50 100 54 86 C56 78 50 70 44 64 M66 132 C64 112 72 100 68 88 C66 80 74 72 82 66 M60 96 C62 86 62 76 60 62"/>
    <path d="M40 132 H90"/>
    <path d="M58 100 q4 6 2 14" stroke-width="1.2"/>
    <path d="M30 64 C14 62 10 44 22 36 C20 22 36 14 48 20 C54 8 76 8 82 20 C96 14 112 24 106 38 C120 46 112 66 96 64 C88 74 70 72 62 66 C52 74 36 72 30 64 Z"/>
    <path d="M34 46 q6 -6 12 0 M58 30 q6 -6 12 0 M84 42 q6 -6 12 0 M50 56 q5 -5 10 0 M74 56 q5 -5 10 0" stroke-width="1.3"/>
    <ellipse cx="42" cy="60" rx="2.6" ry="3.4" fill="currentColor"/><ellipse cx="88" cy="58" rx="2.6" ry="3.4" fill="currentColor"/><ellipse cx="66" cy="44" rx="2.6" ry="3.4" fill="currentColor"/>`],
  loza: ['0 0 130 128', `
    <path d="M6 22 C30 14 50 26 70 20 S110 10 124 18"/>
    <path d="M40 22 q-6 -12 2 -18 q4 8 -2 18 M100 14 q8 -10 18 -6" stroke-width="1.4"/>
    <path d="M62 22 C56 26 54 30 56 34"/>
    ${[[56,40],[48,46],[64,46],[42,54],[56,54],[70,54],[48,62],[62,62],[56,70],[52,78],[60,78],[56,86]].map(([x, y]: number[]) =>`<circle cx="${x}" cy="${y}" r="5.4"/>`).join('')}
    <path d="M96 22 C88 22 82 28 84 36 C78 38 76 46 82 50 C82 58 90 62 96 58 C98 64 104 66 108 60 C114 62 120 56 118 50 C124 46 124 38 118 36 C120 28 114 22 108 24 C104 18 98 18 96 22 Z"/>
    <path d="M96 22 L100 42 L86 46 M100 42 L114 40 M100 42 L102 60" stroke-width="1.2"/>
    <path d="M30 22 c-6 8 -2 16 6 14 c6 -2 4 -10 -2 -8" stroke-width="1.3"/>`],
};
