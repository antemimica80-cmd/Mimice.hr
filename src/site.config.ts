/**
 * Postavke koje vlasnik mijenja bez diranja koda.
 */
export const SITE = {
  url: 'https://mimice.hr',

  /**
   * Formspree: nakon registracije na formspree.io ovdje upišite ID forme,
   * npr. 'xyzabcd' (iz adrese https://formspree.io/f/xyzabcd). Prazno = forma se ne prikazuje.
   */
  formspreeId: '',

  /** Apartmani Jadranka – istaknuti okvir na Početnoj i Smještaju. PLACEHOLDER podaci. */
  jadranka: {
    name: 'Apartmani Jadranka',
    url: 'https://apartmani.mimice.hr',
    image: '/img/placeholder-apartmani-jadranka.jpg',
    // PROVJERITI: upisati stvarne podatke (adresa, telefon, e-mail) – za LodgingBusiness schema.
    telephone: '',
    email: '',
    streetAddress: '',
    postalCode: '',
  },
} as const;
