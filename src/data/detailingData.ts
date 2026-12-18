import type { BeforeAfterCase } from '../components/BeforeAfterSlider';

export type GalleryCategory = 'Wszystkie' | 'Reflektory' | 'Lakier i nadwozie' | 'Wnętrze' | 'Felgi';

export interface DetailingService {
  id: string;
  title: string;
  description: string;
  badge?: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Wszystkie'>;
  image: string;
  caption: string;
}

export interface PackageOption {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  items: string[];
}

export const CLIENT_NAME = 'Car Detailing Konrad Lichtenstein';
export const CLIENT_EMAIL = 'kokus.licht@gmail.com';
export const CLIENT_MAILTO = `mailto:${CLIENT_EMAIL}?subject=${encodeURIComponent(
  'Zapytanie o wycenę auto detailingu — Gdynia'
)}`;
export const CLIENT_MAPS_URL =
  'https://www.google.com/maps/place/CarGlow+Detailing/@54.503334,18.4570038,17z/data=!3m1!4b1!4m6!3m5!1s0x46fda581d5196ab9:0xe890c38acdc5bff9!8m2!3d54.503334!4d18.4570038!16s%2Fg%2F11y508s7bq';

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'reflektory',
    tabLabel: 'Reflektory',
    title: 'BMW 318d — mycie, oczyszczenie frontu i reflektorów',
    subtitle: 'Rzeczywista realizacja z wizytówki Google Maps studia (usunięcie zaschniętych owadów i przywrócenie przejrzystości).',
    beforeImage: './images/real/headlight-before.jpg',
    afterImage: './images/real/headlight-after.jpg',
    beforeAlt: 'Przed czyszczeniem i regeneracją — zabrudzony reflektor i maska BMW 318d',
    afterAlt: 'Po czyszczeniu i pielęgnacji — czysty, przejrzysty reflektor BMW 318d',
    sourceNote: 'Zdjęcie rzeczywiste: Google Maps',
  },
  {
    id: 'wnetrze',
    tabLabel: 'Wnętrze',
    title: 'Pranie ekstrakcyjne tylnej kanapy materiałowej',
    subtitle: 'Rzeczywista realizacja z wizytówki Google Maps studia — usunięcie głębokich zabrudzeń i zacieków z tapicerki.',
    beforeImage: './images/real/seats-before.jpg',
    afterImage: './images/real/seats-after.jpg',
    beforeAlt: 'Przed praniem ekstrakcyjnym — zabrudzona tapicerka materiałowa',
    afterAlt: 'Po praniu ekstrakcyjnym — czysta i odświeżona tylna kanapa',
    sourceNote: 'Zdjęcie rzeczywiste: Google Maps',
  },
  {
    id: 'felgi',
    tabLabel: 'Felgi',
    title: 'Dekontaminacja i mycie felg aluminiowych BMW',
    subtitle: 'Rzeczywista realizacja z wizytówki Google Maps studia — usunięcie zapieczonego pyłu z klocków hamulcowych.',
    beforeImage: './images/real/wheel-before.jpg',
    afterImage: './images/real/wheel-after.jpg',
    beforeAlt: 'Przed czyszczeniem — felga aluminiowa pokryta osadem hamulcowym',
    afterAlt: 'Po czyszczeniu — czysta srebrna felga aluminiowa',
    sourceNote: 'Zdjęcie rzeczywiste: Google Maps',
  },
];

export const DETAILING_SERVICES: DetailingService[] = [
  {
    id: 'korekta',
    title: 'Korekta i polerowanie lakieru',
    description:
      'Wieloetapowe lub jednoetapowe odświeżenie lakieru przywracające głębię koloru oraz przejrzystość bez hologramów.',
    highlights: [
      'Usunięcie rys eksploatacyjnych i zmatowień',
      'Inspekcja lakieru pod oświetleniem kontrolnym',
      'Przygotowanie powierzchni pod zabezpieczenie',
    ],
  },
  {
    id: 'powloki',
    title: 'Powłoki ceramiczne i kwarcowe',
    description:
      'Długotrwała ochrona lakieru przed chemią drogową, promieniowaniem UV i drobnymi zarysowaniami.',
    highlights: [
      'Wyraźny efekt hydrofobowy i łatwiejsze mycie',
      'Podbicie szklistości i głębi koloru',
      'Dobór powłoki do sposobu użytkowania auta',
    ],
  },
  {
    id: 'mycie',
    title: 'Zaawansowane mycie detailingowe',
    description:
      'Bezpieczna pielęgnacja nadwozia z dekontaminacją chemiczną i mechaniczną wszystkich zakamarków.',
    highlights: [
      'Usunięcie lotnej rdzy, smoły i osadów drogowych',
      'Bezpieczne mycie na dwa wiadra i osuszanie',
      'Doczyszczenie wnęk, uszczelek oraz felg',
    ],
  },
  {
    id: 'wnetrze',
    title: 'Renowacja i pielęgnacja wnętrza',
    description:
      'Dokładne czyszczenie kabiny, pranie tapicerki materiałowej oraz odżywienie i zabezpieczenie skóry.',
    highlights: [
      'Pranie ekstrakcyjne foteli i wykładzin',
      'Bezpieczne czyszczenie i matowe wykończenie skór',
      'Pielęgnacja plastików, ekranów i detali kokpitu',
    ],
  },
  {
    id: 'reflektory',
    title: 'Regeneracja reflektorów i szyb',
    description:
      'Przywrócenie przejrzystości zmatowiałych kloszy lamp oraz zabezpieczenie przed ponownym żółknięciem.',
    highlights: [
      'Szlifowanie, polerowanie i zabezpieczenie UV',
      'Wyraźna poprawa estetyki i widoczności po zmroku',
      'Ochrona szyb powłoką hydrofobową',
    ],
  },
  {
    id: 'ppf',
    title: 'Zabezpieczenie folią PPF',
    badge: 'Do dopasowania pod Państwa ofertę',
    description:
      'Ochrona najbardziej narażonych elementów karoserii przed uderzeniami kamieni i otarciami parkingowymi.',
    highlights: [
      'Strefy frontowe, reflektory, progi i wnęki klamek',
      'Samoregeneracja drobnych rys pod wpływem ciepła',
      'Zakres oklejania dobierany indywidualnie',
    ],
  },
];

export const DETAILING_PACKAGES: PackageOption[] = [
  {
    id: 'refresh',
    name: 'Pakiet Odświeżenie',
    subtitle: 'Dla aut wymagających czystości i blasku',
    priceLabel: 'Wycena indywidualna',
    items: [
      'Wieloetapowe mycie detailingowe z dekontaminacją',
      'Jednoetapowe odświeżenie lakieru (One Step)',
      'Dokładne odkurzanie i pielęgnacja wnętrza',
      'Zabezpieczenie lakieru woskiem lub szybkim sealantem',
    ],
  },
  {
    id: 'ceramika',
    name: 'Pakiet Korekta + Ceramika',
    subtitle: 'Najlepsza ochrona i głęboki połysk lakieru',
    priceLabel: 'Wycena indywidualna',
    items: [
      'Pełne oczyszczenie i przygotowanie karoserii',
      'Wieloetapowa korekta lakieru dopasowana do stanu auta',
      'Aplikacja wybranej powłoki ceramicznej lub kwarcowej',
      'Zabezpieczenie szyb i felg oraz instrukcja pielęgnacji',
    ],
  },
  {
    id: 'wnetrze-kompleks',
    name: 'Pakiet Czyste Wnętrze',
    subtitle: 'Kompleksowa regeneracja kabiny pojazdu',
    priceLabel: 'Wycena indywidualna',
    items: [
      'Pranie tapicerki materiałowej lub czyszczenie skóry',
      'Impregnacja powierzchni i neutralizacja zapachów',
      'Czyszczenie podsufitki, nawiewów i prowadnic',
      'Bezpieczne dressingi bez tłustego połysku',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'real-bmw-f30',
    title: 'BMW F30 — zabezpieczony lakier i krystaliczny reflektor',
    category: 'Reflektory',
    image: './images/real/real-bmw-headlight.jpg',
    caption: 'Zdjęcie rzeczywiste z publicznej galerii studia (Google Maps).',
  },
  {
    id: 'real-golf-iv',
    title: 'VW Golf IV — głęboki czarny połysk i odświeżony front',
    category: 'Lakier i nadwozie',
    image: './images/real/real-golf-front.jpg',
    caption: 'Zdjęcie rzeczywiste z publicznej galerii studia (Google Maps).',
  },
  {
    id: 'real-bmw-m6',
    title: 'BMW M6 — wykończenie lakieru i detali nadwozia',
    category: 'Lakier i nadwozie',
    image: './images/real/real-bmw-m6.jpg',
    caption: 'Zdjęcie rzeczywiste z publicznej galerii studia (Google Maps).',
  },
  {
    id: 'real-wheel-after',
    title: 'Felga aluminiowa po pełnym oczyszczeniu z pyłu hamulcowego',
    category: 'Felgi',
    image: './images/real/wheel-after.jpg',
    caption: 'Zdjęcie rzeczywiste z publicznej galerii studia (Google Maps).',
  },
];

export const TRUST_PILLARS = [
  {
    title: 'Bezpośredni kontakt z wykonawcą',
    text: 'Rozmawiasz bezpośrednio z osobą, która będzie pracować przy Twoim aucie — bez pośredników i niedomówień.',
  },
  {
    title: 'Indywidualna ocena stanu auta',
    text: 'Każdy lakier i wnętrze ma inną historię — dobieramy zakres prac do realnych potrzeb zamiast gotowych schematów.',
  },
  {
    title: 'Przejrzysty kosztorys przed startem',
    text: 'Przed oddaniem kluczyków znasz dokładny zakres usługi, czas realizacji i ustaloną cenę.',
  },
  {
    title: 'Praca z poszanowaniem każdego detalu',
    text: 'Bezpieczna chemia o neutralnym pH, staranne zabezpieczenie elementów wrażliwych i czyste wydanie samochodu.',
  },
];
