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
    about: 'O Mimicah',
    history: 'Zgodovina',
    culture: 'Kultura in tradicija',
    beaches: 'Plaže',
    accommodation: 'Nastanitev',
    food: 'Hrana in pijača',
    activities: 'Aktivnosti',
    excursions: 'Izleti',
    gettingHere: 'Kako priti',
    practical: 'Praktične informacije',
    emergency: 'Nujne številke',
    events: 'Dogodki',
    weather: 'Vreme in morje',
    gallery: 'Fotografije',
    sunsets: 'Sončni zahodi',
    village: 'Stara vas',
    artGallery: 'Galerija Mimice',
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
