// Remark plugin: pretvara {{PROVJERITI: tekst}} u <mark class="provjeriti"> (razvoj/pregled)
// ili ga potpuno uklanja (produkcija).
//
// Odlomci i stavke popisa koji bez oznake ostanu prazni ili samo s natpisom
// ("**Plićak:**") u produkciji se brišu, a u pregledu dobivaju klasu `samo-provjeriti`
// pa ih prekidač "Prikaži što treba provjeriti" može sakriti ili pokazati.
const RE = /\{\{\s*PROVJERITI:?\s*([^}]*?)\s*\}\}/g;

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** @param {{ show?: boolean }} [options] */
export function remarkProvjeriti(options = {}) {
  const show = options.show ?? true;
  return (tree) => {
    markEmpty(tree, show);
    walk(tree, show);
  };
}

/** Tekst čvora bez PROVJERITI oznaka. */
function textOf(node) {
  if (node.type === 'text' || node.type === 'inlineCode') return node.value.replace(RE, '');
  if (!node.children) return '';
  return node.children.map(textOf).join('');
}
function hasMark(node) {
  if (node.type === 'text') {
    RE.lastIndex = 0;
    const r = RE.test(node.value);
    RE.lastIndex = 0;
    return r;
  }
  return !!node.children?.some(hasMark);
}
/** Prazno ili samo natpis s dvotočkom (npr. "Plićak:"). */
const isHollow = (s) => {
  const t = s.replace(/\s+/g, ' ').trim();
  return t === '' || /^[^.!?]{0,60}:$/.test(t) || /^[^.!?]{0,40}:\s*\.$/.test(t);
};

const oznaci = (n) => {
  n.data = n.data ?? {};
  n.data.hProperties = { ...(n.data.hProperties ?? {}), className: ['samo-provjeriti'] };
};

/** Red tablice čije su sve ćelije osim prve prazne (bez oznaka). */
const prazanRed = (row) => hasMark(row) && row.children.slice(1).every((c) => isHollow(textOf(c)));

function markEmpty(node, show) {
  if (!node.children) return;
  if (node.type === 'table') {
    const [glava, ...redovi] = node.children;
    const ostaju = [];
    for (const r of redovi) {
      if (prazanRed(r)) {
        if (show) {
          oznaci(r);
          ostaju.push(r);
        }
      } else ostaju.push(r);
    }
    node.children = [glava, ...ostaju];
    node.prazna = redovi.length > 0 && redovi.every(prazanRed);
    return;
  }
  const keep = [];
  for (const child of node.children) {
    if ((child.type === 'paragraph' || child.type === 'listItem') && hasMark(child) && isHollow(textOf(child))) {
      if (show) {
        child.data = child.data ?? {};
        child.data.hProperties = { ...(child.data.hProperties ?? {}), className: ['samo-provjeriti'] };
        keep.push(child);
      }
      // u produkciji: izostavi
      continue;
    }
    markEmpty(child, show);
    if (child.type === 'table' && child.prazna) {
      if (show) {
        oznaci(child);
        keep.push(child);
      }
      continue;
    }
    // popis koji je ostao bez stavki također nestaje
    if (!show && child.type === 'list' && child.children.length === 0) continue;
    keep.push(child);
  }
  node.children = keep;
}

function walk(node, show) {
  if (!node.children) return;
  const out = [];
  for (const child of node.children) {
    if (child.type === 'text' && RE.test(child.value)) {
      RE.lastIndex = 0;
      let last = 0;
      let m;
      while ((m = RE.exec(child.value))) {
        if (m.index > last) out.push({ type: 'text', value: child.value.slice(last, m.index) });
        if (show) {
          out.push({
            type: 'html',
            value: `<mark class="provjeriti" title="PROVJERITI">PROVJERITI: ${escapeHtml(m[1])}</mark>`,
          });
        }
        last = m.index + m[0].length;
      }
      if (last < child.value.length) out.push({ type: 'text', value: child.value.slice(last) });
      RE.lastIndex = 0;
    } else {
      walk(child, show);
      out.push(child);
    }
  }
  node.children = out;
}
