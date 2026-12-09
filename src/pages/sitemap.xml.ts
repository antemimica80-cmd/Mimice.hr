import type { APIRoute } from 'astro';
import { LOCALES, DEFAULT_LOCALE, type Locale } from '@/i18n/config';
import { ROUTE_KEYS, MERGED, alternatesFor } from '@/i18n/routes';
import { getSubpages } from '@/lib/subpages';

/** sitemap.xml s hreflang alternativama (xhtml:link) za svaku stranicu. */
export const GET: APIRoute = async ({ site }) => {
  const base = site!;
  const groups: Partial<Record<Locale, string>>[] = ROUTE_KEYS.filter((k) => !MERGED[k]).map((k) => alternatesFor(k));
  for (const { key, sub } of await getSubpages()) groups.push(alternatesFor(key, sub));
  const urls: string[] = [];
  for (const alts of groups) {
    const entries = Object.entries(alts) as [Locale, string][];
    for (const [, path] of entries) {
      const links = entries
        .map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${LOCALES[l].htmlLang}" href="${new URL(p, base).href}"/>`)
        .join('');
      const xd = alts[DEFAULT_LOCALE]
        ? `<xhtml:link rel="alternate" hreflang="x-default" href="${new URL(alts[DEFAULT_LOCALE]!, base).href}"/>`
        : '';
      urls.push(`<url><loc>${new URL(path, base).href}</loc>${links}${xd}</url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
