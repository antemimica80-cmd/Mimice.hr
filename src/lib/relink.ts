import { DEFAULT_LOCALE, type Locale } from '@/i18n/config';
import { ROUTES, ROUTE_KEYS, routeExists, pathFor, type RouteKey } from '@/i18n/routes';

/** Hrvatski slug → ključ rute, npr. "plaze" → "beaches". */
const byHrSlug = new Map<string, RouteKey>(ROUTE_KEYS.map((k) => [ROUTES[k].slugs[DEFAULT_LOCALE], k]));

/**
 * Tekstovi su pisani na hrvatskom s poveznicama "/hr/plaze/juto/".
 * Na drugim jezicima te poveznice prepisujemo u "/en/beaches/juto/" itd.,
 * kako posjetitelj ne bi bio prebačen na hrvatski.
 */
export function relink(html: string, lang: Locale): string {
  if (lang === DEFAULT_LOCALE) return html;
  return html.replace(/href="\/hr\/([^"#?]*?)\/?([#?][^"]*)?"/g, (m, path: string, rest = '') => {
    const [slug = '', ...sub] = path.split('/').filter(Boolean);
    const key = byHrSlug.get(slug);
    if (!key || !routeExists(key, lang)) return m;
    return `href="${pathFor(key, lang, sub.join('/') || undefined)}${rest}"`;
  });
}
