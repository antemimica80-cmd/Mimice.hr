import { getCollection } from 'astro:content';
import { DEFAULT_LOCALE } from '@/i18n/config';
import type { RouteKey } from '@/i18n/routes';

/** Podstranice koje imaju vlastiti URL (npr. /hr/plaze/juto/). Slug je isti na svim jezicima. */
export async function getSubpages(): Promise<{ key: RouteKey; sub: string }[]> {
  const beaches = await getCollection('plaze');
  return beaches
    .filter((b) => b.id.startsWith(`${DEFAULT_LOCALE}/`))
    .map((b) => ({ key: 'beaches' as const, sub: b.id.slice(DEFAULT_LOCALE.length + 1) }));
}
