/** Za tekst iz frontmattera/YAML-a: ista pravila kao remark plugin. */
const RE = /\{\{\s*PROVJERITI:?\s*([^}]*?)\s*\}\}/g;

export const showProvjeriti: boolean = Boolean(import.meta.env.SHOW_PROVJERITI);

/**
 * Vraća čisti tekst bez oznaka (i u pregledu: čisti tekst se ne može sakriti prekidačem,
 * pa bi oznaka u alt tekstu ili citatu izgledala kao nedovršen sadržaj).
 */
export function plain(text: string | undefined | null): string {
  if (!text) return '';
  return text
    .replace(RE, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Vraća HTML: u razvoju oznaka je <mark>, u produkciji se uklanja. */
export function inline(text: string | undefined | null): string {
  if (!text) return '';
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc
    .replace(RE, (_m, inner: string) =>
      showProvjeriti ? `<mark class="provjeriti" title="PROVJERITI">PROVJERITI: ${inner}</mark>` : '',
    )
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** True ako je vrijednost (još) neprovjerena. */
export function isUnverified(text: string | undefined | null): boolean {
  return !!text && /\{\{\s*PROVJERITI/.test(text);
}
