/**
 * Centralno mapiranje slika. Svaka sekcija sajta uzima sliku odavde.
 *
 * Nova slika:
 *   1. dodaj original u `slike/` i red u `scripts/optimize-images.mjs`
 *   2. `npm run images` (pravi WebP varijante + upisuje dimenzije u image-manifest.json)
 *   3. ovdje dodaj/zamijeni `img("/images/<kategorija>/<ime>.webp", ["opis sr", "opis en", "opis de"])`
 */
import type { Lang } from "./i18n";
import manifest from "./image-manifest.json";

export type SiteImage = {
  src: string;
  /** Opis na srpskom (podrazumijevani); ostali jezici u `alts` — koristi `altFor(image, lang)` */
  alt: string;
  alts: { en: string; de: string };
  width: number;
  height: number;
};

type ManifestEntry = { width: number; height: number };
const data = manifest as Record<string, ManifestEntry>;

/** Opis slike na svakom jeziku: [srpski, engleski, njemački] — TypeScript javlja ako neki fali */
type Alts = readonly [sr: string, en: string, de: string];

function img(src: string, [alt, en, de]: Alts): SiteImage {
  const m = data[src];
  if (!m) throw new Error(`Slika ${src} nije u lib/image-manifest.json — pokreni "npm run images".`);
  return { src, alt, alts: { en, de }, width: m.width, height: m.height };
}

/** Opis slike (alt / natpis) na jeziku stranice */
export function altFor(image: SiteImage, lang: Lang): string {
  return lang === "sr" ? image.alt : image.alts[lang];
}

/** Ista slika sa opisom na jeziku stranice (za komponente koje čitaju `image.alt`) */
export function localized(image: SiteImage, lang: Lang): SiteImage {
  return lang === "sr" ? image : { ...image, alt: image.alts[lang] };
}

const P = "Vila 4 Masline & Spa";

export const images = {
  hero: img("/images/hero/vila-bazen-hero.webp", [
    `${P} — privatna vila sa bazenom i ležaljkama u Šušnjarima kod Laktaša, 15 minuta od Banje Luke`,
    `${P} — a private villa with a pool and sun loungers in Šušnjari near Laktaši, 15 minutes from Banja Luka`,
    `${P} — private Villa mit Pool und Sonnenliegen in Šušnjari bei Laktaši, 15 Minuten von Banja Luka`,
  ]),

  aerial: img("/images/vila/vila-dron-01.webp", [
    "Pogled iz vazduha na vilu sa bazenom, ljetnikovcem, sportskim terenima i zelenim dvorištem",
    "Aerial view of the villa with the pool, summer house, sports courts and green garden",
    "Luftaufnahme der Villa mit Pool, Sommerhaus, Sportplätzen und grünem Garten",
  ]),
  aerialWide: img("/images/vila/vila-dron-02.webp", [
    "Vila 4 Masline u Šušnjarima — imanje okruženo poljima, nadomak Laktaša i Banje Luke",
    "Vila 4 Masline in Šušnjari — an estate surrounded by fields, near Laktaši and Banja Luka",
    "Vila 4 Masline in Šušnjari — ein Anwesen inmitten von Feldern, nahe Laktaši und Banja Luka",
  ]),
  oliveGarden: img("/images/vila/vrt-masline-01.webp", [
    "Stabla maslina i kamena staza ispred ljetnikovca sa staklenim zidovima",
    "Olive trees and a stone path in front of the glass-walled summer house",
    "Olivenbäume und ein Steinweg vor dem Sommerhaus mit Glaswänden",
  ]),
  oliveGarden2: img("/images/vila/vrt-masline-02.webp", [
    "Maslina u uređenom vrtu sa stazom od kamena i pergolom u pozadini",
    "An olive tree in the landscaped garden with a stone path and the pergola behind",
    "Ein Olivenbaum im gepflegten Garten mit Steinweg und Pergola im Hintergrund",
  ]),
  terrace: img("/images/vila/terasa-01.webp", [
    "Trpezarijski sto na otvorenoj terasi uz bazen i vrt",
    "A dining table on the open terrace by the pool and garden",
    "Esstisch auf der offenen Terrasse an Pool und Garten",
  ]),
  living: img("/images/vila/dnevni-boravak-01.webp", [
    "Dnevni boravak sa kožnom garniturom, trpezarijskim stolom i kaminom u vili",
    "The living room with leather sofas, a dining table and the fireplace",
    "Das Wohnzimmer mit Ledersofas, Esstisch und Kamin",
  ]),
  kitchen: img("/images/vila/kuhinja-01.webp", [
    "Moderna kuhinja otvorenog tipa povezana sa dnevnim boravkom",
    "A modern open-plan kitchen connected to the living room",
    "Moderne offene Küche mit Übergang zum Wohnzimmer",
  ]),

  pool: img("/images/bazen/bazen-01.webp", [
    "Bazen vile sa ležaljkama i suncobranima — vila sa bazenom kod Banje Luke",
    "The villa pool with sun loungers and parasols — a villa with a pool near Banja Luka",
    "Der Pool der Villa mit Sonnenliegen und Sonnenschirmen — Villa mit Pool bei Banja Luka",
  ]),
  pool2: img("/images/bazen/bazen-02.webp", [
    "Dugi bazen sa ležaljkama ispred ljetnikovca",
    "The long pool with sun loungers in front of the summer house",
    "Der lange Pool mit Sonnenliegen vor dem Sommerhaus",
  ]),
  poolSummerHouse: img("/images/bazen/bazen-ljetnikovac-01.webp", [
    "Bazen i ljetnikovac sa pečenjarom — prostor za proslave i rođendane kod Banje Luke",
    "The pool and the summer house with BBQ — a venue for parties and birthdays near Banja Luka",
    "Pool und Sommerhaus mit Grill — Location für Feiern und Geburtstage bei Banja Luka",
  ]),
  poolAerial: img("/images/bazen/bazen-dron-01.webp", [
    "Bazen sa ležaljkama i terasom vile snimljen iz vazduha",
    "Aerial shot of the pool with sun loungers and the villa terrace",
    "Luftaufnahme des Pools mit Sonnenliegen und der Terrasse der Villa",
  ]),

  spa: img("/images/spa/spa-jacuzzi-sauna-01.webp", [
    "Privatna SPA zona sa jacuzzijem i finskom saunom u vili u Laktašima",
    "The private SPA zone with a jacuzzi and Finnish sauna at the villa in Laktaši",
    "Der private SPA-Bereich mit Whirlpool und finnischer Sauna in der Villa in Laktaši",
  ]),
  jacuzzi: img("/images/spa/spa-jacuzzi-01.webp", [
    "Jacuzzi u privatnoj SPA zoni, idealan za romantičan odmor udvoje",
    "The jacuzzi in the private SPA zone, ideal for a romantic break for two",
    "Der Whirlpool im privaten SPA-Bereich, ideal für eine romantische Auszeit zu zweit",
  ]),
  sauna: img("/images/spa/spa-sauna-01.webp", [
    "Unutrašnjost drvene saune sa toplim osvjetljenjem",
    "Inside the wooden sauna with warm lighting",
    "Das Innere der Holzsauna mit warmem Licht",
  ]),
  spaBathroom: img("/images/spa/spa-kupatilo-01.webp", [
    "Kupatilo SPA zone sa okruglim osvijetljenim ogledalom i tuš kabinom",
    "The SPA bathroom with a round lit mirror and shower",
    "Das Bad im SPA-Bereich mit rundem beleuchtetem Spiegel und Dusche",
  ]),

  summerHouse: img("/images/pecenjara/ljetnikovac-01.webp", [
    "Ljetnikovac od kamena sa velikim staklenim stijenama i maslinom u vrtu",
    "The stone summer house with large glass walls and an olive tree in the garden",
    "Das Sommerhaus aus Stein mit großen Glaswänden und einem Olivenbaum im Garten",
  ]),
  summerHouseInterior: img("/images/pecenjara/ljetnikovac-enterijer-01.webp", [
    "Ljetnikovac sa dugim stolom za proslave, kuhinjom i pečenjarom",
    "The summer house with a long table for parties, a kitchen and the BBQ",
    "Das Sommerhaus mit langem Tisch für Feiern, Küche und Grill",
  ]),
  bbq: img("/images/pecenjara/pecenjara-01.webp", [
    "Zidana pečenjara i kuhinja u ljetnikovcu za organizovano pečenje",
    "The brick BBQ and kitchen in the summer house for an organised barbecue",
    "Der gemauerte Grill und die Küche im Sommerhaus für den Grillservice",
  ]),
  summerHouseDetail: img("/images/pecenjara/ljetnikovac-detalj-01.webp", [
    "Osvijetljen natpis Villa Four Olives & Spa na polici u ljetnikovcu",
    "The illuminated Villa Four Olives & Spa sign on a shelf in the summer house",
    "Der beleuchtete Schriftzug Villa Four Olives & Spa auf einem Regal im Sommerhaus",
  ]),

  basketball: img("/images/tereni/teren-kosarka-01.webp", [
    "Košarkaški teren u dvorištu vile — sportski sadržaji za djecu i odrasle",
    "The basketball court in the villa grounds — sports for kids and adults",
    "Der Basketballplatz auf dem Gelände der Villa — Sport für Kinder und Erwachsene",
  ]),
  tableTennis: img("/images/tereni/stoni-tenis-01.webp", [
    "Sto za stoni tenis pod natkrivenom pergolom",
    "A table tennis table under the covered pergola",
    "Tischtennisplatte unter der überdachten Pergola",
  ]),

  bedroom: img("/images/sobe/soba-01.webp", [
    "Spavaća soba sa bračnim krevetom i noćnim lampama",
    "A bedroom with a double bed and bedside lamps",
    "Schlafzimmer mit Doppelbett und Nachttischlampen",
  ]),
  bedroom2: img("/images/sobe/soba-02.webp", [
    "Svijetla spavaća soba sa izlazom na balkon",
    "A bright bedroom with balcony access",
    "Helles Schlafzimmer mit Zugang zum Balkon",
  ]),

  // Spavaće sobe, po sobama (vidi `rooms` u content/<lang>/home.ts). Format "Soba N — opis" (Rooms skida "Soba N — ").
  room1a: img("/images/sobe/soba-1-01.webp", [
    "Spavaća soba 1 — bračni krevet i izlaz na balkon",
    "Bedroom 1 — double bed and balcony access",
    "Schlafzimmer 1 — Doppelbett und Zugang zum Balkon",
  ]),
  room1b: img("/images/sobe/soba-1-02.webp", [
    "Spavaća soba 1 — ormar sa ogledalom, klima i balkonska vrata",
    "Bedroom 1 — wardrobe with mirror, air conditioning and balcony door",
    "Schlafzimmer 1 — Kleiderschrank mit Spiegel, Klimaanlage und Balkontür",
  ]),
  room1c: img("/images/sobe/soba-1-kupatilo.webp", [
    "Spavaća soba 1 — kupatilo sa tuš kabinom uz sobu",
    "Bedroom 1 — adjoining bathroom with shower",
    "Schlafzimmer 1 — eigenes Bad mit Dusche",
  ]),
  room2a: img("/images/sobe/soba-2-01.webp", [
    "Spavaća soba 2 — krevet i gaming kutak",
    "Bedroom 2 — bed and gaming corner",
    "Schlafzimmer 2 — Bett und Gaming-Ecke",
  ]),
  room2b: img("/images/sobe/soba-2-02.webp", [
    "Spavaća soba 2 — krevet, radni sto i klima",
    "Bedroom 2 — bed, desk and air conditioning",
    "Schlafzimmer 2 — Bett, Schreibtisch und Klimaanlage",
  ]),
  room2c: img("/images/sobe/soba-2-03.webp", [
    "Spavaća soba 2 — gaming sto sa zakrivljenim monitorom",
    "Bedroom 2 — gaming desk with a curved monitor",
    "Schlafzimmer 2 — Gaming-Tisch mit gebogenem Monitor",
  ]),
  room3a: img("/images/sobe/soba-01.webp", [
    "Spavaća soba 3 — bračni krevet sa noćnim lampama",
    "Bedroom 3 — double bed with bedside lamps",
    "Schlafzimmer 3 — Doppelbett mit Nachttischlampen",
  ]),
  room3b: img("/images/sobe/soba-3-02.webp", [
    "Spavaća soba 3 — klizni ormar sa ogledalom i izlaz na balkon",
    "Bedroom 3 — sliding wardrobe with mirror and balcony access",
    "Schlafzimmer 3 — Schiebetürenschrank mit Spiegel und Zugang zum Balkon",
  ]),
  room3c: img("/images/sobe/soba-3-03.webp", [
    "Spavaća soba 3 — toaletni sto sa osvijetljenim ogledalom",
    "Bedroom 3 — dressing table with a lit mirror",
    "Schlafzimmer 3 — Schminktisch mit beleuchtetem Spiegel",
  ]),
  room4a: img("/images/sobe/soba-02.webp", [
    "Spavaća soba 4 — bračni krevet i izlaz na balkon",
    "Bedroom 4 — double bed and balcony access",
    "Schlafzimmer 4 — Doppelbett und Zugang zum Balkon",
  ]),
  room4b: img("/images/sobe/soba-4-02.webp", [
    "Spavaća soba 4 — veliki ormar sa ogledalom",
    "Bedroom 4 — large wardrobe with mirror",
    "Schlafzimmer 4 — großer Kleiderschrank mit Spiegel",
  ]),
  room4c: img("/images/sobe/soba-4-03.webp", [
    "Spavaća soba 4 — komoda, klima i balkonska vrata",
    "Bedroom 4 — chest of drawers, air conditioning and balcony door",
    "Schlafzimmer 4 — Kommode, Klimaanlage und Balkontür",
  ]),

  // Oprema
  coffee: img("/images/oprema/aparat-za-kafu.webp", [
    "Automatski aparat za espresso i kafu sa mlijekom u kuhinji vile",
    "The bean-to-cup espresso machine with milk system in the villa kitchen",
    "Der Kaffeevollautomat mit Milchsystem in der Küche der Villa",
  ]),
  ovens: img("/images/oprema/kuhinja-rerna-mikrotalasna.webp", [
    "Ugradna rerna i mikrotalasna Gorenje, kosa napa i indukciona ploča",
    "Built-in Gorenje oven and microwave, angled hood and induction hob",
    "Einbaubackofen und Mikrowelle von Gorenje, Schräghaube und Induktionskochfeld",
  ]),
  fridge: img("/images/oprema/frizider-side-by-side.webp", [
    "Side-by-side frižider sa aparatom za vodu i led",
    "Side-by-side fridge with water and ice dispenser",
    "Side-by-Side-Kühlschrank mit Wasser- und Eisspender",
  ]),
  tv: img("/images/oprema/dnevni-boravak-tv.webp", [
    "Dnevni boravak sa velikim TV-om i kožnom garniturom",
    "The living room with a large TV and leather sofas",
    "Das Wohnzimmer mit großem Fernseher und Ledersofas",
  ]),
  fireplace: img("/images/oprema/kamin.webp", [
    "Električni kamin u dnevnom boravku",
    "The electric fireplace in the living room",
    "Der elektrische Kamin im Wohnzimmer",
  ]),
  summerKitchen: img("/images/oprema/ljetnikovac-kuhinja.webp", [
    "Kuhinja u ljetnikovcu sa vitrinom za piće, ostrvom i zidanom pečenjarom",
    "The summer house kitchen with a drinks cooler, island and brick BBQ",
    "Die Küche im Sommerhaus mit Getränkekühlschrank, Kücheninsel und gemauertem Grill",
  ]),
  saunaHeater: img("/images/oprema/sauna-harvia.webp", [
    "Finska sauna sa Harvia grijačem i drvenim vjedrom",
    "The Finnish sauna with a Harvia heater and wooden bucket",
    "Die finnische Sauna mit Harvia-Ofen und Holzeimer",
  ]),
  jacuzziJets: img("/images/oprema/jacuzzi-detalj.webp", [
    "Hidromasažni jacuzzi sa mlaznicama i komandnom tablom",
    "The hydromassage jacuzzi with jets and control panel",
    "Der Whirlpool mit Massagedüsen und Bedienfeld",
  ]),
  bathroom: img("/images/oprema/kupatilo-prizemlje.webp", [
    "Kupatilo u kući sa lavaboom, ogledalom i grijačem za peškire",
    "A bathroom in the house with a washbasin, mirror and towel warmer",
    "Bad im Haus mit Waschbecken, Spiegel und Handtuchwärmer",
  ]),
} satisfies Record<string, SiteImage>;

/** Slike kartica sadržaja (sekcija "Sadržaji") */
export const amenityImages = {
  spa: images.spa,
  pool: images.pool,
  bbq: images.summerHouseInterior,
  sports: images.basketball,
  house: images.bedroom,
} as const;

/** Slike paketa, po slug-u */
export const packageImages: Record<string, SiteImage> = {
  "luxury-spa-experience": images.aerial,
  "private-villa-experience": images.living,
  "pool-celebration-experience": images.poolSummerHouse,
  "weekend-escape": images.poolAerial,
  "day-retreat": images.oliveGarden,
  "romantic-spa-experience": images.jacuzzi,
};

export const serviceImages = {
  breakfast: images.terrace,
  bbq: images.bbq,
} as const;

/** Galerija — redoslijed kako se prikazuje */
export const gallery: SiteImage[] = [
  images.aerialWide,
  images.pool2,
  images.spa,
  images.summerHouse,
  images.sauna,
  images.living,
  images.summerHouseInterior,
  images.bedroom2,
  images.oliveGarden2,
  images.kitchen,
  images.tableTennis,
  images.summerHouseDetail,
  images.spaBathroom,
  images.poolAerial,
];

/** Slike spavaćih soba — redom: soba 1, 2, 3, 4 (tekstovi: `rooms` u content/sr/home.ts i content/en/home.ts) */
export const roomImages: SiteImage[][] = [
  [images.room1a, images.room1b, images.room1c],
  [images.room2a, images.room2b, images.room2c],
  [images.room3a, images.room3b, images.room3c],
  [images.room4a, images.room4b, images.room4c],
];

/** Slike grupa opreme (sekcija "Oprema") — ključ odgovara `equipment[].key` u content/sr/home.ts i content/en/home.ts */
export const equipmentImages = {
  kitchen: images.coffee,
  living: images.tv,
  summer: images.summerKitchen,
  spa: images.saunaHeater,
  rooms: images.bathroom,
  outdoor: images.pool2,
} as const;

/** Video stranica */
export const film = {
  src: "/video/vila-film.mp4",
  poster: "/video/vila-film-poster.webp",
  width: 720,
  height: 1280,
} as const;

export const logo = {
  horizontal: { src: "/logo/logo-horizontal.webp", width: 520, height: 92 },
  horizontalLight: { src: "/logo/logo-horizontal-light.webp", width: 520, height: 92 },
  emblem: { src: "/logo/emblem.webp", width: 240, height: 164 },
  stacked: { src: "/logo/logo-stacked.webp", width: 640, height: 500 },
} as const;
