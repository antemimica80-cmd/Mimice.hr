import { DEFAULT_LOCALE, ENABLED_LOCALES, type Locale } from './config';

/**
 * Jedini izvor istine za URL-ove. Ključ stranice → slug po jeziku.
 * `locales` ograničava na kojim jezicima stranica postoji (zadano: svi uključeni).
 */
type RouteDef = { slugs: Record<Locale, string>; locales?: Locale[] };

export const ROUTES = {
  home: { slugs: { hr: '', en: '', de: '', pl: '', cs: '', sl: '' } },
  about: { slugs: { hr: 'o-mimicama', en: 'about', de: 'ueber-mimice', pl: 'o-mimicach', cs: 'o-mimicich', sl: 'o-mimicah' } },
  history: { slugs: { hr: 'povijest', en: 'history', de: 'geschichte', pl: 'historia', cs: 'historie', sl: 'zgodovina' } },
  culture: { slugs: { hr: 'kultura-i-tradicija', en: 'culture-and-traditions', de: 'kultur-und-tradition', pl: 'kultura-i-tradycje', cs: 'kultura-a-tradice', sl: 'kultura-in-tradicija' } },
  beaches: { slugs: { hr: 'plaze', en: 'beaches', de: 'straende', pl: 'plaze', cs: 'plaze', sl: 'plaze' } },
  accommodation: { slugs: { hr: 'smjestaj', en: 'accommodation', de: 'unterkunft', pl: 'noclegi', cs: 'ubytovani', sl: 'nastanitev' } },
  food: { slugs: { hr: 'hrana-i-pice', en: 'food-and-drink', de: 'essen-und-trinken', pl: 'jedzenie-i-picie', cs: 'jidlo-a-piti', sl: 'hrana-in-pijaca' } },
  activities: { slugs: { hr: 'aktivnosti', en: 'activities', de: 'aktivitaeten', pl: 'aktywnosci', cs: 'aktivity', sl: 'aktivnosti' } },
  excursions: { slugs: { hr: 'izleti', en: 'day-trips', de: 'ausfluege', pl: 'wycieczki', cs: 'vylety', sl: 'izleti' } },
  gettingHere: { slugs: { hr: 'kako-doci', en: 'getting-here', de: 'anreise', pl: 'dojazd', cs: 'jak-se-dostat', sl: 'kako-priti' } },
  practical: { slugs: { hr: 'prakticne-informacije', en: 'practical-information', de: 'praktische-informationen', pl: 'informacje-praktyczne', cs: 'prakticke-informace', sl: 'prakticne-informacije' } },
  emergency: { slugs: { hr: 'hitni-brojevi', en: 'emergency-numbers', de: 'notrufnummern', pl: 'numery-alarmowe', cs: 'tisnove-linky', sl: 'nujne-stevilke' } },
  events: { slugs: { hr: 'dogadaji', en: 'events', de: 'veranstaltungen', pl: 'wydarzenia', cs: 'akce', sl: 'dogodki' } },
  winter: { slugs: { hr: 'mimice-zimi', en: 'mimice-in-winter', de: 'mimice-im-winter', pl: 'mimice-zima', cs: 'mimice-v-zime', sl: 'mimice-pozimi' } },
  weather: { slugs: { hr: 'vrijeme-i-more', en: 'weather-and-sea', de: 'wetter-und-meer', pl: 'pogoda-i-morze', cs: 'pocasi-a-more', sl: 'vreme-in-morje' } },
  kids: {
    slugs: { hr: 'mimice-s-djecom', en: 'mimice-with-kids', de: 'mimice-mit-kindern', pl: 'mimice-z-dziecmi', cs: 'mimice-s-detmi', sl: 'mimice-z-otroki' },
  },
  gallery: { slugs: { hr: 'fotografije', en: 'photos', de: 'fotos', pl: 'zdjecia', cs: 'fotografie', sl: 'fotografije' } },
  sunsets: { slugs: { hr: 'zalasci-sunca', en: 'sunsets', de: 'sonnenuntergaenge', pl: 'zachody-slonca', cs: 'zapady-slunce', sl: 'soncni-zahodi' } },
  village: { slugs: { hr: 'staro-selo', en: 'old-village', de: 'altes-dorf', pl: 'stara-wies', cs: 'stara-vesnice', sl: 'stara-vas' } },
  artGallery: { slugs: { hr: 'likovna-kolonija', en: 'art-colony', de: 'kunstkolonie', pl: 'kolonia-artystyczna', cs: 'umelecka-kolonie', sl: 'likovna-kolonija' } },
  church: { slugs: { hr: 'crkva-sv-roka', en: 'st-roch-church', de: 'kirche-hl-rochus', pl: 'kosciol-sw-rocha', cs: 'kostel-sv-rocha', sl: 'cerkev-sv-roka' } },
  book: { slugs: { hr: 'knjiga-opcena', en: 'knjiga-opcena', de: 'knjiga-opcena', pl: 'knjiga-opcena', cs: 'knjiga-opcena', sl: 'knjiga-opcena' } },
  association: { slugs: { hr: 'udruga-nase-vale', en: 'nase-vale-association', de: 'verein-nase-vale', pl: 'stowarzyszenie-nase-vale', cs: 'spolek-nase-vale', sl: 'drustvo-nase-vale' } },
  hosts: {
    slugs: { hr: 'za-iznajmljivace', en: 'for-hosts', de: 'fuer-vermieter', pl: 'dla-wynajmujacych', cs: 'pro-pronajimatele', sl: 'za-sobodajalce' },
    locales: ['hr', 'en'],
  },
  faq: { slugs: { hr: 'cesta-pitanja', en: 'faq', de: 'haeufige-fragen', pl: 'czeste-pytania', cs: 'caste-dotazy', sl: 'pogosta-vprasanja' } },
  contact: { slugs: { hr: 'kontakt', en: 'contact', de: 'kontakt', pl: 'kontakt', cs: 'kontakt', sl: 'kontakt' } },
  map: { slugs: { hr: 'karta', en: 'map', de: 'karte', pl: 'mapa', cs: 'mapa', sl: 'zemljevid' } },
} satisfies Record<string, RouteDef>;

export type RouteKey = keyof typeof ROUTES;
export const ROUTE_KEYS = Object.keys(ROUTES) as RouteKey[];

/** Jezici na kojima stranica postoji (presjek s uključenim jezicima). */
export function localesFor(key: RouteKey): Locale[] {
  const def: RouteDef = ROUTES[key];
  return ENABLED_LOCALES.filter((l) => !def.locales || def.locales.includes(l));
}

export function routeExists(key: RouteKey, lang: Locale): boolean {
  return localesFor(key).includes(lang);
}

/**
 * Stranice spojene u druge (prosinac 2026.: manje stavki u izborniku).
 * Stari URL ostaje kao kratka stranica za preusmjeravanje, a sve poveznice
 * (pathFor) vode ravno na odjeljak nove stranice.
 */
export const MERGED: Partial<Record<RouteKey, { into: RouteKey; anchor: string }>> = {
  excursions: { into: 'activities', anchor: 'izleti' },
  events: { into: 'culture', anchor: 'dogadaji' },
  map: { into: 'gettingHere', anchor: 'karta' },
  weather: { into: 'practical', anchor: 'vrijeme' },
  emergency: { into: 'practical', anchor: 'hitno' },
  faq: { into: 'practical', anchor: 'pitanja' },
};

/** Stvarna (nespojena) putanja stranice, bez preusmjeravanja. */
export function ownPathFor(key: RouteKey, lang: Locale, sub?: string): string {
  const slug = ROUTES[key].slugs[lang];
  const parts = [lang, slug, sub].filter(Boolean);
  return `/${parts.join('/')}/`;
}

/** Relativna putanja, npr. pathFor('beaches','en','zlatna') → /en/beaches/zlatna/ */
export function pathFor(key: RouteKey, lang: Locale, sub?: string): string {
  const m = MERGED[key];
  if (m && !sub) return `${ownPathFor(m.into, lang)}#${m.anchor}`;
  const slug = ROUTES[key].slugs[lang];
  const parts = [lang, slug, sub].filter(Boolean);
  return `/${parts.join('/')}/`;
}

/**
 * Alternativne verzije stranice po jeziku (za hreflang i izbornik jezika).
 * `subByLocale` služi za podstranice čiji slug ovisi o jeziku.
 */
export function alternatesFor(
  key: RouteKey,
  subByLocale?: Partial<Record<Locale, string>> | string,
): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const l of localesFor(key)) {
    const sub = typeof subByLocale === 'string' ? subByLocale : subByLocale?.[l];
    if (subByLocale && typeof subByLocale !== 'string' && sub === undefined) continue;
    out[l] = MERGED[key] ? ownPathFor(key, l, sub) : pathFor(key, l, sub);
  }
  return out;
}

export { DEFAULT_LOCALE };
