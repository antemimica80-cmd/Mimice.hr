import type { RouteKey } from '@/i18n/routes';

/**
 * Raspored stavki u glavnoj navigaciji i podnožju.
 * Redoslijed prati priču stranice: prvo ljeto kod nas, zatim naše mjesto i ljudi, na kraju korisno prije puta.
 */
export const NAV_GROUPS: { id: 'holiday' | 'discover' | 'info'; motiv: 'sunce' | 'kuca' | 'pasara'; items: RouteKey[] }[] = [
  { id: 'holiday', motiv: 'sunce', items: ['beaches', 'kids', 'sunsets', 'food', 'accommodation', 'activities', 'excursions'] },
  { id: 'discover', motiv: 'kuca', items: ['about', 'village', 'history', 'book', 'artGallery', 'association', 'culture', 'events', 'gallery'] },
  { id: 'info', motiv: 'pasara', items: ['gettingHere', 'map', 'weather', 'practical', 'faq', 'emergency', 'hosts', 'contact'] },
];
