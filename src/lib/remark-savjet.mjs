/**
 * Markdown: blok "> [!savjet] Naslov" postaje rukom pisana bilješka domaćina.
 *
 *   > [!savjet]
 *   > Na Juto dođite poslije 17 sati, tada je hlad do mora.
 *
 * Bez naslova piše "Naš savjet". U prijevodima napišite naslov, npr. "> [!savjet] Our tip".
 */
export default function remarkSavjet() {
  const walk = (node) => {
    if (node.type === 'blockquote') {
      const first = node.children?.[0];
      const txt = first?.type === 'paragraph' ? first.children?.[0] : null;
      const m = txt?.type === 'text' ? txt.value.match(/^\[!savjet\][ \t]*([^\n]*)\n?/i) : null;
      if (m) {
        txt.value = txt.value.slice(m[0].length);
        if (!txt.value) first.children.shift();
        if (first.children.length === 0) node.children.shift();
        node.children.unshift({
          type: 'paragraph',
          data: { hProperties: { className: ['savjet-naslov'] } },
          children: [{ type: 'text', value: m[1].trim() || 'Naš savjet' }],
        });
        node.data = { ...(node.data ?? {}), hName: 'aside', hProperties: { className: ['savjet'] } };
      }
    }
    node.children?.forEach(walk);
  };
  return walk;
}
