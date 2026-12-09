import type { RouteKey } from '@/i18n/routes';

/** Raspored stavki u glavnoj navigaciji i podnožju. */
export const NAV_GROUPS: { id: 'discover' | 'holiday' | 'info'; items: RouteKey[] }[] = [
  { id: 'holiday', items: ['beaches', 'kids', 'accommodation', 'food', 'activities', 'excursions', 'map'] },
  { id: 'discover', items: ['about', 'history', 'culture', 'events', 'gallery'] },
  { id: 'info', items: ['gettingHere', 'practical', 'weather', 'emergency', 'faq', 'hosts', 'contact'] },
];
