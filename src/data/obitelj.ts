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
  title: 'Obitelj na moru, roditelji na odmoru',
  lead: 'Mimice su malo mjesto, pa je sve na dohvat sandala. Auto ostavite na parkingu prvog dana i sjetite ga se tek kad krenete kući.',
  cards: [
    { icon: 'plicak', title: 'Plićak na obje plaže', text: 'I Juto i Kutleša imaju plićak. Mali se brčkaju i grade dvorce od šljunka, a vi sjedite dva koraka dalje i glumite spasioca.' },
    { icon: 'kolica', title: 'S kolicima do mora', text: 'Do obje plaže kolica se guraju, ne nose. Nema stepenica ni dizanja utega, samo kotačići i more na kraju puta.' },
    { icon: 'hod', title: 'Sve je blizu', text: 'Od Juta do Kutleše 5–10 minuta hoda, taman koliko traje jedno „jesmo li stigli?”. Dućan je 10 minuta od Juta.' },
    { icon: 'ducan', title: 'Kruh od jutra', text: 'Dućan s pekarom ljeti radi od 7 do 22 sata. Topli kruh je na stolu prije nego se djeca probude, a to je, priznat ćete, mala pobjeda.' },
  ],
  beachesTitle: 'Dvije plaže, dva karaktera: koja je vaša?',
  tripsTitle: 'Za dane kad vas more pusti: izleti',
  tripsNote: 'Vremena su bez gužve. Ljeti dodajte koju minutu i malo strpljenja.',
  boat: 'brodom iz Mimica',
  practicalTitle: 'Sve što ćete pitati prvi dan',
  practical: [
    { label: 'Dućan i pekara', value: '7–22 h, na magistrali, uz Caffe bar Puntari' },
    { label: 'Pošta', value: '7–11 h, uz dućan' },
    { label: 'Ljekarna', value: 'U Omišu, oko 20 min vožnje' },
    { label: 'Parking', value: 'Luka Juto, besplatno (u sezoni zna biti gužva)' },
    { label: 'WC na plaži', value: 'Javnog nema, gosti mogu koristiti onaj u kafiću' },
    { label: 'Hlad', value: 'Malo ga je. Suncobran vam je najbolji prijatelj.' },
    { label: 'Hitni broj', value: '112' },
  ],
  kidsLink: 'Sve za obitelji s djecom',
  tripsLink: 'Svi izleti',
  practicalLink: 'Praktične informacije',
};

const en: ObiteljTekst = {
  title: 'Kids at the beach, parents on holiday',
  lead: 'Mimice is a small village, so everything is within flip-flop distance. Park the car on day one and remember it only when it’s time to drive home.',
  cards: [
    { icon: 'plicak', title: 'Shallow water at both beaches', text: 'Juto and Kutleša both have a shallow end. The little ones splash and build pebble castles, while you sit two steps away playing lifeguard.' },
    { icon: 'kolica', title: 'Stroller to the sea', text: 'You push the stroller to both beaches, you don’t carry it. No stairs, no weightlifting, just wheels and the sea at the end of the road.' },
    { icon: 'hod', title: 'Everything is close', text: 'Juto to Kutleša is a 5–10 minute walk, about as long as one round of “are we there yet?”. The store is 10 minutes from Juto.' },
    { icon: 'ducan', title: 'Fresh bread from 7 a.m.', text: 'In summer the grocery store with a bakery is open 7 a.m. to 10 p.m. Warm bread is on the table before the kids wake up, which, let’s admit it, is a small victory.' },
  ],
  beachesTitle: 'Two beaches, two personalities: which one is yours?',
  tripsTitle: 'For days when the sea lets you go: day trips',
  tripsNote: 'Times are without traffic. In summer, add a few minutes and a little patience.',
  boat: 'by boat from Mimice',
  practicalTitle: 'Everything you’ll ask on day one',
  practical: [
    { label: 'Grocery & bakery', value: '7 a.m.–10 p.m., on the main road next to Caffe bar Puntari' },
    { label: 'Post office', value: '7–11 a.m., next to the store' },
    { label: 'Pharmacy', value: 'In Omiš, about a 20-minute drive' },
    { label: 'Parking', value: 'Juto harbor, free (can get busy in season)' },
    { label: 'Beach restrooms', value: 'No public ones; customers can use the café’s' },
    { label: 'Shade', value: 'Not much. Your umbrella is your best friend.' },
    { label: 'Emergency', value: '112' },
  ],
  kidsLink: 'Everything for families with kids',
  tripsLink: 'All day trips',
  practicalLink: 'Practical info',
};

const de: ObiteljTekst = {
  title: 'Kinder am Meer, Eltern im Urlaub',
  lead: 'Mimice ist klein, alles liegt in Sandalenweite. Parken Sie das Auto am ersten Tag und denken Sie erst bei der Heimfahrt wieder daran.',
  cards: [
    { icon: 'plicak', title: 'Flaches Wasser an beiden Stränden', text: 'Juto und Kutleša haben beide flaches Wasser. Die Kleinen planschen und bauen Burgen aus Kies, Sie sitzen zwei Schritte weiter und spielen Rettungsschwimmer.' },
    { icon: 'kolica', title: 'Mit dem Kinderwagen ans Meer', text: 'Zu beiden Stränden wird der Kinderwagen geschoben, nicht getragen. Keine Treppen, kein Gewichtheben, nur Räder und am Ende das Meer.' },
    { icon: 'hod', title: 'Alles ist nah', text: 'Von Juto nach Kutleša sind es 5–10 Minuten zu Fuß, etwa ein „Sind wir bald da?“ lang. Der Laden liegt 10 Minuten von Juto.' },
    { icon: 'ducan', title: 'Brot ab 7 Uhr', text: 'Im Sommer hat der Laden mit Bäckerei von 7 bis 22 Uhr geöffnet. Das warme Brot liegt auf dem Tisch, bevor die Kinder wach sind, und das ist, geben wir es zu, ein kleiner Sieg.' },
  ],
  beachesTitle: 'Zwei Strände, zwei Charaktere: Welcher passt zu Ihnen?',
  tripsTitle: 'Für Tage, an denen das Meer Sie gehen lässt: Ausflüge',
  tripsNote: 'Fahrzeiten ohne Stau. Im Sommer ein paar Minuten und etwas Geduld dazurechnen.',
  boat: 'mit dem Boot ab Mimice',
  practicalTitle: 'Alles, was Sie am ersten Tag fragen werden',
  practical: [
    { label: 'Laden & Bäckerei', value: '7–22 Uhr, an der Magistrale neben dem Caffe bar Puntari' },
    { label: 'Post', value: '7–11 Uhr, neben dem Laden' },
    { label: 'Apotheke', value: 'In Omiš, etwa 20 Minuten mit dem Auto' },
    { label: 'Parken', value: 'Hafen Juto, kostenlos (in der Saison oft voll)' },
    { label: 'WC am Strand', value: 'Kein öffentliches; Gäste der Cafés dürfen deren WC nutzen' },
    { label: 'Schatten', value: 'Wenig. Der Sonnenschirm ist Ihr bester Freund.' },
    { label: 'Notruf', value: '112' },
  ],
  kidsLink: 'Alles für Familien mit Kindern',
  tripsLink: 'Alle Ausflüge',
  practicalLink: 'Praktische Infos',
};

const pl: ObiteljTekst = {
  title: 'Dzieci nad morzem, rodzice na urlopie',
  lead: 'Mimice są małe, więc wszystko jest w zasięgu klapek. Zaparkujcie auto pierwszego dnia i przypomnijcie sobie o nim dopiero przy powrocie do domu.',
  cards: [
    { icon: 'plicak', title: 'Płycizna na obu plażach', text: 'I Juto, i Kutleša mają płyciznę. Maluchy się pluskają i budują zamki z kamyków, a wy siedzicie dwa kroki dalej i udajecie ratownika.' },
    { icon: 'kolica', title: 'Z wózkiem do morza', text: 'Na obie plaże wózek się pcha, a nie nosi. Bez schodów i bez podnoszenia ciężarów, tylko kółka i morze na końcu drogi.' },
    { icon: 'hod', title: 'Wszystko blisko', text: 'Z Juto do Kutleši idzie się 5–10 minut, mniej więcej tyle, ile trwa jedno „daleko jeszcze?”. Sklep jest 10 minut od Juto.' },
    { icon: 'ducan', title: 'Chleb od rana', text: 'Latem sklep z piekarnią jest otwarty od 7 do 22. Ciepły chleb ląduje na stole, zanim dzieci się obudzą, a to, przyznajcie, małe zwycięstwo.' },
  ],
  beachesTitle: 'Dwie plaże, dwa charaktery: która jest wasza?',
  tripsTitle: 'Na dni, gdy morze was wypuści: wycieczki',
  tripsNote: 'Czasy bez korków. Latem dodajcie kilka minut i trochę cierpliwości.',
  boat: 'statkiem z Mimic',
  practicalTitle: 'Wszystko, o co zapytacie pierwszego dnia',
  practical: [
    { label: 'Sklep i piekarnia', value: '7–22, przy magistrali, obok Caffe bar Puntari' },
    { label: 'Poczta', value: '7–11, obok sklepu' },
    { label: 'Apteka', value: 'W Omišu, ok. 20 minut samochodem' },
    { label: 'Parking', value: 'Port Juto, bezpłatny (w sezonie bywa tłoczno)' },
    { label: 'WC na plaży', value: 'Publicznego nie ma; goście mogą korzystać z WC w kawiarni' },
    { label: 'Cień', value: 'Niewiele. Parasol to wasz najlepszy przyjaciel.' },
    { label: 'Numer alarmowy', value: '112' },
  ],
  kidsLink: 'Wszystko dla rodzin z dziećmi',
  tripsLink: 'Wszystkie wycieczki',
  practicalLink: 'Informacje praktyczne',
};

const cs: ObiteljTekst = {
  title: 'Děti u moře, rodiče na dovolené',
  lead: 'Mimice jsou malé, takže je všechno na dosah žabek. Auto zaparkujte první den a vzpomeňte si na něj, až pojedete domů.',
  cards: [
    { icon: 'plicak', title: 'Mělčina na obou plážích', text: 'Juto i Kutleša mají mělčinu. Malí se cachtají a staví hrady z oblázků, vy sedíte o dva kroky dál a hrajete si na plavčíka.' },
    { icon: 'kolica', title: 'S kočárkem až k moři', text: 'K oběma plážím se kočárek tlačí, ne nosí. Žádné schody, žádné vzpírání, jen kolečka a na konci cesty moře.' },
    { icon: 'hod', title: 'Všechno je blízko', text: 'Z Juta na Kutlešu je to 5–10 minut pěšky, zhruba jedno „už tam budem?“. Obchod je 10 minut od Juta.' },
    { icon: 'ducan', title: 'Chleba od rána', text: 'V létě má obchod s pekárnou otevřeno od 7 do 22 hodin. Teplý chleba je na stole dřív, než se děti probudí, a to je, přiznejme si, malé vítězství.' },
  ],
  beachesTitle: 'Dvě pláže, dvě povahy: která je ta vaše?',
  tripsTitle: 'Na dny, kdy vás moře pustí: výlety',
  tripsNote: 'Časy jsou bez kolon. V létě přidejte pár minut a trochu trpělivosti.',
  boat: 'lodí z Mimic',
  practicalTitle: 'Všechno, na co se první den zeptáte',
  practical: [
    { label: 'Obchod a pekárna', value: '7–22 h, u magistrály vedle Caffe bar Puntari' },
    { label: 'Pošta', value: '7–11 h, vedle obchodu' },
    { label: 'Lékárna', value: 'V Omiši, asi 20 minut autem' },
    { label: 'Parkování', value: 'Přístav Juto, zdarma (v sezóně bývá plno)' },
    { label: 'WC na pláži', value: 'Veřejné není; hosté mohou použít WC v kavárně' },
    { label: 'Stín', value: 'Málo. Slunečník je váš nejlepší přítel.' },
    { label: 'Tísňové volání', value: '112' },
  ],
  kidsLink: 'Vše pro rodiny s dětmi',
  tripsLink: 'Všechny výlety',
  practicalLink: 'Praktické informace',
};

const TEKST: Partial<Record<Locale, ObiteljTekst>> = { hr, en, de, pl, cs };
export const obitelj = (lang: Locale): ObiteljTekst => TEKST[lang] ?? en;
