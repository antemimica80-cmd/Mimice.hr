/**
 * Jezici stranice.
 * - `enabled: true`  → jezik se gradi i pojavljuje u izborniku, sitemapu i hreflangu.
 * - `enabled: false` → kostur (rječnik i URL-ovi postoje, ali se stranice ne generiraju).
 * Za uključivanje slovenskog: postavite sl.enabled na true i prevedite src/i18n/ui/sl.ts te sadržaj u /content/.
 */
export const LOCALES = {
  hr: { enabled: true, label: 'Hrvatski', short: 'HR', htmlLang: 'hr', og: 'hr_HR' },
  en: { enabled: true, label: 'English', short: 'EN', htmlLang: 'en', og: 'en_GB' },
  de: { enabled: true, label: 'Deutsch', short: 'DE', htmlLang: 'de', og: 'de_DE' },
  pl: { enabled: true, label: 'Polski', short: 'PL', htmlLang: 'pl', og: 'pl_PL' },
  cs: { enabled: true, label: 'Čeština', short: 'CS', htmlLang: 'cs', og: 'cs_CZ' },
  sl: { enabled: false, label: 'Slovenščina', short: 'SL', htmlLang: 'sl', og: 'sl_SI' },
} as const;

export type Locale = keyof typeof LOCALES;
export const DEFAULT_LOCALE: Locale = 'hr';
export const ALL_LOCALES = Object.keys(LOCALES) as Locale[];
export const ENABLED_LOCALES = ALL_LOCALES.filter((l) => LOCALES[l].enabled);

export function isLocale(x: string | undefined): x is Locale {
  return !!x && x in LOCALES;
}
