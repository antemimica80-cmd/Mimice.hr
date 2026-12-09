import type { Locale } from './config';
import hr, { type UiDict } from './ui/hr';
import en from './ui/en';
import de from './ui/de';
import pl from './ui/pl';
import cs from './ui/cs';
import sl from './ui/sl';

const DICTS: Record<Locale, UiDict> = { hr, en, de, pl, cs, sl };

export function useT(lang: Locale): UiDict {
  return DICTS[lang];
}

export * from './config';
export * from './routes';
export type { UiDict };
