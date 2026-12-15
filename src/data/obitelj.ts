/**
 * Obiteljski blok na naslovnici.
 * Sve činjenice potvrdio je vlasnik stranice (izvori 62 i 65 u content/_izvori.md):
 * plićak i pristup kolicima na obje plaže, 5–10 min hoda Juto–Kutleša,
 * dućan s pekarom 7–22, pošta 7–11, besplatan parking u luci Juto,
 * nema javnog WC-a na plažama, hlad je ograničen; najbliža ljekarna je u Omišu (izvor 74).
 */
import type { Locale } from '@/i18n';
import type { OznakaIme } from '@/components/art/Oznaka.astro';

export interface ObiteljTekst {
  title: string;
  lead: string;
  cards: { icon: OznakaIme | 'hod' | 'ducan'; title: string; text: string }[];
  beachesTitle: string;
  tripsTitle: string;
  tripsNote: string;
  boat: string;
  practicalTitle: string;
  practical: { label: string; value: string }[];
  kidsLink: string;
  tripsLink: string;
  practicalLink: string;
}

const hr: ObiteljTekst = {
  title: 'Mimice za obitelji',
  lead: 'Malo mjesto, dvije plaže s plićakom i sve na pješačkoj udaljenosti. Auto možete ostaviti na parkingu cijeli tjedan.',
  cards: [
    { icon: 'plicak', title: 'Plićak na obje plaže', text: 'I Juto i Kutleša imaju plićak. Mali se brčkaju, vi sjedite na šljunku i gledate.' },
    { icon: 'kolica', title: 'S kolicima do mora', text: 'Do obje plaže može se s dječjim kolicima. Bez stepenica i bez nošenja.' },
    { icon: 'hod', title: 'Sve je blizu', text: 'Od Juta do Kutleše 5–10 minuta hoda. Dućan je 10 minuta od Juta.' },
    { icon: 'ducan', title: 'Kruh od jutra', text: 'Dućan s pekarom radi od 7 do 22 sata. Doručak je riješen prije nego se djeca probude.' },
  ],
  beachesTitle: 'Plaže, što ima na kojoj',
  tripsTitle: 'Izleti za pola dana',
  tripsNote: 'Vožnja bez gužve. Ljeti računajte dulje.',
  boat: 'brodom iz Mimica',
  practicalTitle: 'Sve na jednom mjestu',
  practical: [
    { label: 'Dućan i pekara', value: '7–22 h, na magistrali, uz Caffe bar Puntari' },
    { label: 'Pošta', value: '7–11 h, uz dućan' },
    { label: 'Ljekarna', value: 'U Omišu, oko 20 min vožnje' },
    { label: 'Parking', value: 'Luka Juto, besplatno (u sezoni zna biti gužva)' },
    { label: 'WC na plaži', value: 'Javnog nema, gosti mogu koristiti onaj u kafiću' },
    { label: 'Hlad', value: 'Ima ga malo. Ponesite suncobran.' },
    { label: 'Hitni broj', value: '112' },
  ],
  kidsLink: 'Sve za obitelji s djecom',
  tripsLink: 'Svi izleti',
  practicalLink: 'Praktične informacije',
};

const en: ObiteljTekst = {
  title: 'Mimice for families',
  lead: 'A small village, two beaches with shallow water and everything within walking distance. Park the car on day one and forget about it.',
  cards: [
    { icon: 'plicak', title: 'Shallow water at both beaches', text: 'Juto and Kutleša both have a shallow end. The little ones splash, you sit on the pebbles and watch.' },
    { icon: 'kolica', title: 'Stroller to the sea', text: 'You can push a stroller all the way to both beaches. No stairs, no carrying.' },
    { icon: 'hod', title: 'Everything is close', text: 'Juto to Kutleša is a 5–10 minute walk. The store is 10 minutes from Juto.' },
    { icon: 'ducan', title: 'Fresh bread from 7 a.m.', text: 'The grocery store with a bakery is open 7 a.m. to 10 p.m. Breakfast is handled before the kids wake up.' },
  ],
  beachesTitle: 'The beaches, and what each one has',
  tripsTitle: 'Half-day trips',
  tripsNote: 'Drive times without traffic. Add more in summer.',
  boat: 'by boat from Mimice',
  practicalTitle: 'All in one place',
  practical: [
    { label: 'Grocery & bakery', value: '7 a.m.–10 p.m., on the main road next to Caffe bar Puntari' },
    { label: 'Post office', value: '7–11 a.m., next to the store' },
    { label: 'Pharmacy', value: 'In Omiš, about a 20-minute drive' },
    { label: 'Parking', value: 'Juto harbor, free (can get busy in season)' },
    { label: 'Beach restrooms', value: 'No public ones; customers can use the café’s' },
    { label: 'Shade', value: 'Not much. Bring an umbrella.' },
    { label: 'Emergency', value: '112' },
  ],
  kidsLink: 'Everything for families with kids',
  tripsLink: 'All day trips',
  practicalLink: 'Practical info',
};

const de: ObiteljTekst = {
  title: 'Mimice für Familien',
  lead: 'Ein kleiner Ort, zwei Strände mit flachem Einstieg und alles zu Fuß erreichbar. Das Auto kann die ganze Woche stehen bleiben.',
  cards: [
    { icon: 'plicak', title: 'Flaches Wasser an beiden Stränden', text: 'Juto und Kutleša haben beide flaches Wasser. Die Kleinen planschen, Sie sitzen auf dem Kies und schauen zu.' },
    { icon: 'kolica', title: 'Mit dem Kinderwagen ans Meer', text: 'Beide Strände sind mit dem Kinderwagen erreichbar. Keine Treppen, kein Schleppen.' },
    { icon: 'hod', title: 'Alles ist nah', text: 'Von Juto nach Kutleša sind es 5–10 Minuten zu Fuß. Der Laden liegt 10 Minuten von Juto.' },
    { icon: 'ducan', title: 'Brot ab 7 Uhr', text: 'Der Laden mit Bäckerei hat von 7 bis 22 Uhr geöffnet. Das Frühstück steht, bevor die Kinder wach sind.' },
  ],
  beachesTitle: 'Die Strände und was es dort gibt',
  tripsTitle: 'Ausflüge für einen halben Tag',
  tripsNote: 'Fahrzeit ohne Stau. Im Sommer länger einplanen.',
  boat: 'mit dem Boot ab Mimice',
  practicalTitle: 'Alles auf einen Blick',
  practical: [
    { label: 'Laden & Bäckerei', value: '7–22 Uhr, an der Magistrale neben dem Caffe bar Puntari' },
    { label: 'Post', value: '7–11 Uhr, neben dem Laden' },
    { label: 'Apotheke', value: 'In Omiš, etwa 20 Minuten mit dem Auto' },
    { label: 'Parken', value: 'Hafen Juto, kostenlos (in der Saison oft voll)' },
    { label: 'WC am Strand', value: 'Kein öffentliches; Gäste der Cafés dürfen deren WC nutzen' },
    { label: 'Schatten', value: 'Wenig. Sonnenschirm mitbringen.' },
    { label: 'Notruf', value: '112' },
  ],
  kidsLink: 'Alles für Familien mit Kindern',
  tripsLink: 'Alle Ausflüge',
  practicalLink: 'Praktische Infos',
};

const pl: ObiteljTekst = {
  title: 'Mimice dla rodzin',
  lead: 'Mała miejscowość, dwie plaże z płycizną i wszystko w zasięgu spaceru. Samochód może stać na parkingu cały tydzień.',
  cards: [
    { icon: 'plicak', title: 'Płycizna na obu plażach', text: 'I Juto, i Kutleša mają płyciznę. Maluchy się pluskają, a wy siedzicie na kamykach i patrzycie.' },
    { icon: 'kolica', title: 'Z wózkiem do morza', text: 'Na obie plaże dojedziecie z wózkiem dziecięcym. Bez schodów i bez noszenia.' },
    { icon: 'hod', title: 'Wszystko blisko', text: 'Z Juto do Kutleši idzie się 5–10 minut. Sklep jest 10 minut od Juto.' },
    { icon: 'ducan', title: 'Chleb od rana', text: 'Sklep z piekarnią jest otwarty od 7 do 22. Śniadanie gotowe, zanim dzieci się obudzą.' },
  ],
  beachesTitle: 'Plaże i co na nich jest',
  tripsTitle: 'Wycieczki na pół dnia',
  tripsNote: 'Czas jazdy bez korków. Latem liczcie dłużej.',
  boat: 'statkiem z Mimic',
  practicalTitle: 'Wszystko w jednym miejscu',
  practical: [
    { label: 'Sklep i piekarnia', value: '7–22, przy magistrali, obok Caffe bar Puntari' },
    { label: 'Poczta', value: '7–11, obok sklepu' },
    { label: 'Apteka', value: 'W Omišu, ok. 20 minut samochodem' },
    { label: 'Parking', value: 'Port Juto, bezpłatny (w sezonie bywa tłoczno)' },
    { label: 'WC na plaży', value: 'Publicznego nie ma; goście mogą korzystać z WC w kawiarni' },
    { label: 'Cień', value: 'Niewiele. Weźcie parasol.' },
    { label: 'Numer alarmowy', value: '112' },
  ],
  kidsLink: 'Wszystko dla rodzin z dziećmi',
  tripsLink: 'Wszystkie wycieczki',
  practicalLink: 'Informacje praktyczne',
};

const cs: ObiteljTekst = {
  title: 'Mimice pro rodiny',
  lead: 'Malé místo, dvě pláže s mělčinou a všechno dosažitelné pěšky. Auto může stát na parkovišti celý týden.',
  cards: [
    { icon: 'plicak', title: 'Mělčina na obou plážích', text: 'Juto i Kutleša mají mělčinu. Malí se cachtají, vy sedíte na oblázcích a koukáte.' },
    { icon: 'kolica', title: 'S kočárkem až k moři', text: 'K oběma plážím se dostanete s dětským kočárkem. Bez schodů a bez nošení.' },
    { icon: 'hod', title: 'Všechno je blízko', text: 'Z Juta na Kutlešu je to 5–10 minut pěšky. Obchod je 10 minut od Juta.' },
    { icon: 'ducan', title: 'Chleba od rána', text: 'Obchod s pekárnou má otevřeno od 7 do 22 hodin. Snídaně je vyřešená, než se děti probudí.' },
  ],
  beachesTitle: 'Pláže a co na nich najdete',
  tripsTitle: 'Výlety na půl dne',
  tripsNote: 'Doba jízdy bez kolon. V létě počítejte s delší.',
  boat: 'lodí z Mimic',
  practicalTitle: 'Všechno na jednom místě',
  practical: [
    { label: 'Obchod a pekárna', value: '7–22 h, u magistrály vedle Caffe bar Puntari' },
    { label: 'Pošta', value: '7–11 h, vedle obchodu' },
    { label: 'Lékárna', value: 'V Omiši, asi 20 minut autem' },
    { label: 'Parkování', value: 'Přístav Juto, zdarma (v sezóně bývá plno)' },
    { label: 'WC na pláži', value: 'Veřejné není; hosté mohou použít WC v kavárně' },
    { label: 'Stín', value: 'Málo. Vezměte si slunečník.' },
    { label: 'Tísňové volání', value: '112' },
  ],
  kidsLink: 'Vše pro rodiny s dětmi',
  tripsLink: 'Všechny výlety',
  practicalLink: 'Praktické informace',
};

const TEKST: Partial<Record<Locale, ObiteljTekst>> = { hr, en, de, pl, cs };
export const obitelj = (lang: Locale): ObiteljTekst => TEKST[lang] ?? en;
