import type { UiDict } from './hr';
import en from './en';

/**
 * KOSTUR za slovenski. Jezik je isključen (src/i18n/config.ts → sl.enabled = false).
 * Prevedeni su samo nazivi stranica; ostatak je privremeno engleski dok se ne prevede.
 */
const sl: UiDict = {
  ...en,
  pages: {
    home: 'Domov',
    winter: 'Mimice pozimi',
    about: 'O Mimicah',
    history: 'Zgodovina',
    culture: 'Kultura in praznovanja',
    beaches: 'Plaže',
    accommodation: 'Nastanitev',
    food: 'Hrana in pijača',
    activities: 'Aktivnosti in izleti',
    excursions: 'Izleti',
    gettingHere: 'Kako priti',
    practical: 'Praktično',
    emergency: 'Nujne številke',
    events: 'Dogodki',
    weather: 'Vreme in morje',
    gallery: 'Fotografije',
    sunsets: 'Sončni zahodi',
    village: 'Stara vas',
    artGallery: "Likovna kolonija",
    church: "Cerkev sv. Roka",
    book: 'Knjiga općena',
    association: 'Društvo Naše vale',
    hosts: 'Za sobodajalce',
    kids: 'Mimice z otroki',
    faq: 'Pogosta vprašanja',
    contact: 'Kontakt',
    map: 'Zemljevid',
  },
};

export default sl;
