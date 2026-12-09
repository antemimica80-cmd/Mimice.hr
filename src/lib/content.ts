import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config';
import { ROUTES, type RouteKey } from '@/i18n/routes';

/** Kolekcije koje imaju podmape po jeziku (content/<kolekcija>/<jezik>/<id>.md). */
export type LocalizedKey =
  | 'stranice'
  | 'plaze'
  | 'hrana'
  | 'jela'
  | 'smjestaj'
  | 'aktivnosti'
  | 'izleti'
  | 'dogadaji'
  | 'faq'
  | 'povijest'
  | 'odlomci';

export interface Localized<C extends LocalizedKey> {
  /** id bez jezika, npr. "plaza-mimice" */
  slug: string;
  /** Unos koji se renderira (prijevod ako postoji, inače hrvatski). */
  entry: CollectionEntry<C>;
  /** Spojeni podaci: hrvatske činjenice + prevedena polja. */
  data: CollectionEntry<C>['data'];
  /** True ako prijevod ne postoji pa se prikazuje hrvatski tekst. */
  fallback: boolean;
}

function split(id: string): [string, string] {
  const i = id.indexOf('/');
  return [id.slice(0, i), id.slice(i + 1)];
}

/** Svi unosi kolekcije za jezik; hrvatski je glavni, ostali jezici nadopunjuju tekst. */
export async function getLocalized<C extends LocalizedKey>(collection: C, lang: Locale): Promise<Localized<C>[]> {
  const all = (await getCollection(collection)) as CollectionEntry<C>[];
  const master = new Map<string, CollectionEntry<C>>();
  const translated = new Map<string, CollectionEntry<C>>();
  for (const e of all) {
    const [l, slug] = split(e.id);
    if (l === DEFAULT_LOCALE) master.set(slug, e);
    else if (l === lang) translated.set(slug, e);
  }
  const out: Localized<C>[] = [];
  for (const [slug, base] of master) {
    const tr = translated.get(slug);
    const data = { ...(base.data as object), ...(tr ? (tr.data as object) : {}) } as CollectionEntry<C>['data'];
    // Tijelo: prijevod ako ima tekst, inače hrvatski.
    const useTr = tr && (tr.body ?? '').trim().length > 0;
    out.push({ slug, entry: useTr ? tr! : base, data, fallback: lang !== DEFAULT_LOCALE && !tr });
  }
  return out.sort((a, b) => {
    const ra = (a.data as { redoslijed?: number }).redoslijed ?? 999;
    const rb = (b.data as { redoslijed?: number }).redoslijed ?? 999;
    return ra - rb || a.slug.localeCompare(b.slug);
  });
}

/** Tekst statične stranice: content/stranice/<jezik>/<hrvatski-slug>.md (početna = "pocetna"). */
export async function getPage(key: RouteKey, lang: Locale) {
  const file = ROUTES[key].slugs.hr || 'pocetna';
  const list = await getLocalized('stranice', lang);
  return list.find((p) => p.slug === file);
}
