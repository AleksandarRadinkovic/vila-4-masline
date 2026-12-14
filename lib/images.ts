/**
 * Centralno mapiranje slika. Svaka sekcija sajta uzima sliku odavde.
 *
 * Nova slika:
 *   1. dodaj original u `slike/` i red u `scripts/optimize-images.mjs`
 *   2. `npm run images` (pravi WebP varijante + upisuje dimenzije u image-manifest.json)
 *   3. ovdje dodaj/zamijeni `img("/images/<kategorija>/<ime>.webp", "alt tekst")`
 */
import manifest from "./image-manifest.json";

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ManifestEntry = { width: number; height: number };
const data = manifest as Record<string, ManifestEntry>;

function img(src: string, alt: string): SiteImage {
  const m = data[src];
  if (!m) throw new Error(`Slika ${src} nije u lib/image-manifest.json — pokreni "npm run images".`);
  return { src, alt, width: m.width, height: m.height };
}

const P = "Vila 4 Masline & Spa";

export const images = {
  hero: img(
    "/images/hero/vila-bazen-hero.webp",
    `${P} — privatna vila sa bazenom i ležaljkama u Šušnjarima kod Laktaša, 15 minuta od Banje Luke`
  ),

  aerial: img(
    "/images/vila/vila-dron-01.webp",
    "Pogled iz vazduha na vilu sa bazenom, ljetnikovcem, sportskim terenima i zelenim dvorištem"
  ),
  aerialWide: img(
    "/images/vila/vila-dron-02.webp",
    "Vila 4 Masline u Šušnjarima — imanje okruženo poljima, nadomak Laktaša i Banje Luke"
  ),
  oliveGarden: img(
    "/images/vila/vrt-masline-01.webp",
    "Stabla maslina i kamena staza ispred ljetnikovca sa staklenim zidovima"
  ),
  oliveGarden2: img(
    "/images/vila/vrt-masline-02.webp",
    "Maslina u uređenom vrtu sa stazom od kamena i pergolom u pozadini"
  ),
  terrace: img("/images/vila/terasa-01.webp", "Trpezarijski sto na otvorenoj terasi uz bazen i vrt"),
  living: img(
    "/images/vila/dnevni-boravak-01.webp",
    "Dnevni boravak sa kožnom garniturom, trpezarijskim stolom i kaminom u vili"
  ),
  kitchen: img("/images/vila/kuhinja-01.webp", "Moderna kuhinja otvorenog tipa povezana sa dnevnim boravkom"),

  pool: img(
    "/images/bazen/bazen-01.webp",
    "Bazen vile sa ležaljkama i suncobranima — vila sa bazenom kod Banje Luke"
  ),
  pool2: img("/images/bazen/bazen-02.webp", "Dugi bazen sa ležaljkama ispred ljetnikovca"),
  poolSummerHouse: img(
    "/images/bazen/bazen-ljetnikovac-01.webp",
    "Bazen i ljetnikovac sa pečenjarom — prostor za proslave i rođendane kod Banje Luke"
  ),
  poolAerial: img(
    "/images/bazen/bazen-dron-01.webp",
    "Bazen sa ležaljkama i terasom vile snimljen iz vazduha"
  ),

  spa: img(
    "/images/spa/spa-jacuzzi-sauna-01.webp",
    "Privatna SPA zona sa jacuzzijem i finskom saunom u vili u Laktašima"
  ),
  jacuzzi: img("/images/spa/spa-jacuzzi-01.webp", "Jacuzzi u privatnoj SPA zoni, idealan za romantičan odmor udvoje"),
  sauna: img("/images/spa/spa-sauna-01.webp", "Unutrašnjost drvene saune sa toplim osvjetljenjem"),
  spaBathroom: img(
    "/images/spa/spa-kupatilo-01.webp",
    "Kupatilo SPA zone sa okruglim osvijetljenim ogledalom i tuš kabinom"
  ),

  summerHouse: img(
    "/images/pecenjara/ljetnikovac-01.webp",
    "Ljetnikovac od kamena sa velikim staklenim stijenama i maslinom u vrtu"
  ),
  summerHouseInterior: img(
    "/images/pecenjara/ljetnikovac-enterijer-01.webp",
    "Ljetnikovac sa dugim stolom za proslave, kuhinjom i pečenjarom"
  ),
  bbq: img(
    "/images/pecenjara/pecenjara-01.webp",
    "Zidana pečenjara i kuhinja u ljetnikovcu za organizovano pečenje"
  ),
  summerHouseDetail: img(
    "/images/pecenjara/ljetnikovac-detalj-01.webp",
    "Osvijetljen natpis Villa Four Olives & Spa na polici u ljetnikovcu"
  ),

  basketball: img(
    "/images/tereni/teren-kosarka-01.webp",
    "Košarkaški teren u dvorištu vile — sportski sadržaji za djecu i odrasle"
  ),
  tableTennis: img("/images/tereni/stoni-tenis-01.webp", "Sto za stoni tenis pod natkrivenom pergolom"),

  bedroom: img("/images/sobe/soba-01.webp", "Spavaća soba sa bračnim krevetom i noćnim lampama"),
  bedroom2: img("/images/sobe/soba-02.webp", "Svijetla spavaća soba sa izlazom na balkon"),

  // Spavaće sobe, po sobama (vidi `rooms` u content/sr/home.ts)
  room1a: img("/images/sobe/soba-1-01.webp", "Spavaća soba 1 — bračni krevet i izlaz na balkon"),
  room1b: img("/images/sobe/soba-1-02.webp", "Spavaća soba 1 — ormar sa ogledalom, klima i balkonska vrata"),
  room1c: img("/images/sobe/soba-1-kupatilo.webp", "Spavaća soba 1 — kupatilo sa tuš kabinom uz sobu"),
  room2a: img("/images/sobe/soba-2-01.webp", "Spavaća soba 2 — krevet i gaming kutak"),
  room2b: img("/images/sobe/soba-2-02.webp", "Spavaća soba 2 — krevet, radni sto i klima"),
  room2c: img("/images/sobe/soba-2-03.webp", "Spavaća soba 2 — gaming sto sa zakrivljenim monitorom"),
  room3a: img("/images/sobe/soba-01.webp", "Spavaća soba 3 — bračni krevet sa noćnim lampama"),
  room3b: img("/images/sobe/soba-3-02.webp", "Spavaća soba 3 — klizni ormar sa ogledalom i izlaz na balkon"),
  room3c: img("/images/sobe/soba-3-03.webp", "Spavaća soba 3 — toaletni sto sa osvijetljenim ogledalom"),
  room4a: img("/images/sobe/soba-02.webp", "Spavaća soba 4 — bračni krevet i izlaz na balkon"),
  room4b: img("/images/sobe/soba-4-02.webp", "Spavaća soba 4 — veliki ormar sa ogledalom"),
  room4c: img("/images/sobe/soba-4-03.webp", "Spavaća soba 4 — komoda, klima i balkonska vrata"),

  // Oprema
  coffee: img("/images/oprema/aparat-za-kafu.webp", "Automatski aparat za espresso i kafu sa mlijekom u kuhinji vile"),
  ovens: img("/images/oprema/kuhinja-rerna-mikrotalasna.webp", "Ugradna rerna i mikrotalasna Gorenje, kosa napa i indukciona ploča"),
  fridge: img("/images/oprema/frizider-side-by-side.webp", "Side-by-side frižider sa aparatom za vodu i led"),
  tv: img("/images/oprema/dnevni-boravak-tv.webp", "Dnevni boravak sa velikim TV-om i kožnom garniturom"),
  fireplace: img("/images/oprema/kamin.webp", "Električni kamin u dnevnom boravku"),
  summerKitchen: img("/images/oprema/ljetnikovac-kuhinja.webp", "Kuhinja u ljetnikovcu sa vitrinom za piće, ostrvom i zidanom pečenjarom"),
  saunaHeater: img("/images/oprema/sauna-harvia.webp", "Finska sauna sa Harvia grijačem i drvenim vjedrom"),
  jacuzziJets: img("/images/oprema/jacuzzi-detalj.webp", "Hidromasažni jacuzzi sa mlaznicama i komandnom tablom"),
  bathroom: img("/images/oprema/kupatilo-prizemlje.webp", "Kupatilo u kući sa lavaboom, ogledalom i grijačem za peškire"),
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
