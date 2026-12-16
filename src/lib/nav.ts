import type { RouteKey } from '@/i18n/routes';

/**
 * Raspored stavki u glavnoj navigaciji i podnožju.
 * Redoslijed prati priču stranice: prvo ljeto kod nas, zatim naše mjesto i ljudi, na kraju korisno prije puta.
 */
export const NAV_GROUPS: { id: 'holiday' | 'discover' | 'info'; motiv: 'sunce' | 'kuca' | 'pasara'; items: RouteKey[] }[] = [
  { id: 'holiday', motiv: 'sunce', items: ['beaches', 'kids', 'sunsets', 'food', 'accommodation', 'activities'] },
  { id: 'discover', motiv: 'kuca', items: ['about', 'winter', 'history', 'village', 'church', 'artGallery', 'book', 'association', 'culture'] },
  { id: 'info', motiv: 'pasara', items: ['gettingHere', 'practical', 'contact'] },
];

/** Stranice koje su samo u podnožju (ne u glavnom izborniku), po grupi. */
export const FOOTER_EXTRA: Partial<Record<'holiday' | 'discover' | 'info', RouteKey[]>> = {
  discover: ['gallery'],
  info: ['hosts'],
};
