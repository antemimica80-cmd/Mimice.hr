/**
 * Markdown: blok "> [!vrsta] Naslov" postaje kućica u boji usred teksta.
 *
 *   > [!savjet] Naš savjet          → tirkizna (savjet domaćina)
 *   > [!zanimljivost] Zanimljivost  → maslina (zanimljiv podatak iz teksta)
 *   > [!prica] Priča                → kupa (kratka priča iz teksta)
 *
 * Bez naslova piše hrvatski naziv vrste. U prijevodima napišite naslov, npr. "> [!savjet] Our tip".
 * Pravilo za stranice: najviše 4 kućice, otprilike jedna na 2–3 odlomka, sadržaj samo iz postojećeg teksta.
 */
const VRSTE = { savjet: 'Naš savjet', zanimljivost: 'Zanimljivost', prica: 'Priča' };
export default function remarkSavjet() {
  const walk = (node) => {
    if (node.type === 'blockquote') {
      const first = node.children?.[0];
      const txt = first?.type === 'paragraph' ? first.children?.[0] : null;
      const m = txt?.type === 'text' ? txt.value.match(/^\[!(savjet|zanimljivost|prica)\][ \t]*([^\n]*)\n?/i) : null;
      if (m) {
        const vrsta = m[1].toLowerCase();
        txt.value = txt.value.slice(m[0].length);
        if (!txt.value) first.children.shift();
        if (first.children.length === 0) node.children.shift();
        node.children.unshift({
          type: 'paragraph',
          data: { hProperties: { className: ['savjet-naslov'] } },
          children: [{ type: 'text', value: m[2].trim() || VRSTE[vrsta] }],
        });
        node.data = { ...(node.data ?? {}), hName: 'aside', hProperties: { className: ['savjet', `kucica-${vrsta}`] } };
      }
    }
    node.children?.forEach(walk);
  };
  return walk;
}
