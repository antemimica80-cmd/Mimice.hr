// Remark plugin: pretvara {{PROVJERITI: tekst}} u <mark class="provjeriti"> (razvoj)
// ili ga potpuno uklanja (produkcija).
const RE = /\{\{\s*PROVJERITI:?\s*([^}]*?)\s*\}\}/g;

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** @param {{ show?: boolean }} [options] */
export function remarkProvjeriti(options = {}) {
  const show = options.show ?? true;
  return (tree) => {
    walk(tree, show);
  };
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
