/**
 * Model sadržaja. Svi tekstovi žive u /content/ (u korijenu repoa).
 *
 * PRIJEVODI: hrvatska datoteka (content/<kolekcija>/hr/<id>.md) je GLAVNA i sadrži sve činjenice
 * (koordinate, parking, cijene...). Datoteke u en/, de/, pl/, cs/ s ISTIM imenom sadrže samo
 * prevedeni tekst; polja koja izostave preuzimaju se iz hrvatske datoteke.
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ pattern: '**/[^_]*.{md,mdx}', base: `./content/${dir}` });

/** Broj izvora iz content/_izvori.md (npr. 3) ili URL. */
const izvori = z.array(z.union([z.number(), z.string()])).optional();
/** Da/ne ili tekst s {{PROVJERITI: ...}} */
const daNe = z.union([z.boolean(), z.string()]).optional();
const koordinate = z.tuple([z.number(), z.number()]).optional();
const seo = {
  title: z.string().optional(),
  description: z.string().optional(),
};

const stranice = defineCollection({
  loader: md('stranice'),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    lead: z.string().optional(),
    slika: z.string().optional(),
    slikaAlt: z.string().optional(),
    azurirano: z.coerce.date().optional(),
    izvori,
  }),
});

const plaze = defineCollection({
  loader: md('plaze'),
  schema: z.object({
    naziv: z.string(),
    ...seo,
    kratko: z.string().optional(),
    tip: z.enum(['sljunak', 'pijesak', 'stijene', 'beton', 'mjesovito']).optional(),
    koordinate,
    pristup: z.string().optional(),
    parking: z.string().optional(),
    hlad: z.string().optional(),
    djeca: daNe,
    psi: daNe,
    sadrzaji: z.array(z.string()).optional(),
    slika: z.string().optional(),
    slikaAlt: z.string().optional(),
    istaknuto: z.boolean().optional(),
    redoslijed: z.number().optional(),
    izvori,
  }),
});

const hrana = defineCollection({
  loader: md('hrana'),
  schema: z.object({
    naziv: z.string(),
    vrsta: z.enum(['konoba', 'restoran', 'pizzeria', 'kafic', 'bar', 'pekara', 'slasticarna', 'trgovina', 'ostalo']).optional(),
    mjesto: z.string().optional(),
    kratko: z.string().optional(),
    adresa: z.string().optional(),
    telefon: z.string().optional(),
    web: z.string().optional(),
    radnoVrijeme: z.string().optional(),
    koordinate,
    redoslijed: z.number().optional(),
    izvori,
  }),
});

const jela = defineCollection({
  loader: md('jela'),
  schema: z.object({
    naziv: z.string(),
    kratko: z.string().optional(),
    slika: z.string().optional(),
    slikaAlt: z.string().optional(),
    redoslijed: z.number().optional(),
    izvori,
  }),
});

const smjestaj = defineCollection({
  loader: md('smjestaj'),
  schema: z.object({
    naziv: z.string(),
    kratko: z.string().optional(),
    slika: z.string().optional(),
    slikaAlt: z.string().optional(),
    redoslijed: z.number().optional(),
    izvori,
  }),
});

const aktivnosti = defineCollection({
  loader: md('aktivnosti'),
  schema: z.object({
    naziv: z.string(),
    kratko: z.string().optional(),
    kategorija: z.enum(['more', 'planina', 'rijeka', 'adrenalin', 'bicikl', 'ostalo']).optional(),
    slika: z.string().optional(),
    slikaAlt: z.string().optional(),
    redoslijed: z.number().optional(),
    izvori,
  }),
});

const izleti = defineCollection({
  loader: md('izleti'),
  schema: z.object({
    naziv: z.string(),
    ...seo,
    kratko: z.string().optional(),
    udaljenost: z.string().optional(),
    voznja: z.string().optional(),
    kakoDoci: z.string().optional(),
    trajanje: z.string().optional(),
    koordinate,
    slika: z.string().optional(),
    slikaAlt: z.string().optional(),
    redoslijed: z.number().optional(),
    izvori,
  }),
});

const dogadaji = defineCollection({
  loader: md('dogadaji'),
  schema: z.object({
    naziv: z.string(),
    kratko: z.string().optional(),
    datumOd: z.coerce.date().optional(),
    datumDo: z.coerce.date().optional(),
    /** Za godišnje događaje bez točnog datuma, npr. "srpanj" ili "{{PROVJERITI: datum}}" */
    okvirno: z.string().optional(),
    mjesto: z.string().optional(),
    koordinate,
    web: z.string().optional(),
    izvori,
  }),
});

const faq = defineCollection({
  loader: md('faq'),
  schema: z.object({
    pitanje: z.string(),
    kategorija: z.string().optional(),
    redoslijed: z.number().optional(),
    izvori,
  }),
});

const povijest = defineCollection({
  loader: md('povijest'),
  schema: z.object({
    razdoblje: z.string(),
    naslov: z.string(),
    redoslijed: z.number().optional(),
    izvori,
  }),
});

const prijevodi = z.record(z.string(), z.string());

const rjecnik = defineCollection({
  loader: file('./content/rjecnik.yaml'),
  schema: z.object({
    izraz: z.string(),
    znacenje: prijevodi,
    primjer: z.string().optional(),
    izvori,
  }),
});

const galerija = defineCollection({
  loader: file('./content/galerija.yaml'),
  schema: z.object({
    slika: z.string(),
    alt: prijevodi,
    opis: prijevodi.optional(),
    autor: z.string().optional(),
  }),
});

const hitni = defineCollection({
  loader: file('./content/hitni-brojevi.yaml'),
  schema: z.object({
    broj: z.string(),
    oznaka: z.enum(['general', 'police', 'fire', 'ambulance', 'sea', 'roadside']),
    istaknuto: z.boolean().optional(),
    izvori,
  }),
});

export const collections = {
  stranice,
  plaze,
  hrana,
  jela,
  smjestaj,
  aktivnosti,
  izleti,
  dogadaji,
  faq,
  povijest,
  rjecnik,
  galerija,
  hitni,
};
