/**
 * Cjenovnik — iz `Vila_Masline_pregledni_cjenovnik.xlsx`. Sve cijene su u KM.
 * Za izmjenu cijena mijenja se samo ovaj fajl (i isti red u content/en/prices.ts).
 * `slug` povezuje red sa stranicom paketa (/paketi/<slug>), ako postoji.
 */

export type PriceRow = { name: string; slug?: string; content: string; duration: string; weekday: number; weekend: number };
export type SeasonRow = { name: string; slug?: string; winterWeekday: number; winterWeekend: number; summerWeekday: number; summerWeekend: number };
export type ExtraRow = { name: string; note?: string; price: number; from?: boolean };

export const pricesPage = {
  eyebrow: "Cjenovnik",
  title: "Cijene paketa i dodatnih usluga",
  lead: "Sve cijene su u konvertibilnim markama (KM). Tačnu ponudu za vaš termin i broj gostiju šaljemo na upit.",
  currency: "KM",
  from: "od",
  sections: {
    base: { number: "01", title: "Osnovni paketi" },
    extra: { number: "02", title: "Dodatni paketi" },
    season: { number: "03", title: "Sezonske cijene", text: "Cijene osnovnih paketa zimi i ljeti." },
    services: { number: "04", title: "Dodatne usluge" },
  },
  head: {
    package: "Paket",
    content: "Sadržaj",
    duration: "Trajanje",
    weekday: "Pon–čet",
    weekend: "Pet–ned",
    winter: "Zima",
    summer: "Ljeto",
    service: "Usluga",
    price: "Cijena",
  },
  details: "Detalji paketa",
  note: "Sigurnosni depozit je povratan. Cijene organizovanog pečenja i roštilja ne uključuju namirnice.",
  cta: "Pošaljite upit za termin",
};

export const basePackages: PriceRow[] = [
  {
    name: "Luxury & SPA Experience",
    slug: "luxury-spa-experience",
    content: "Kompletna vila, bazen, jacuzzi, sauna, pečenjara i sportski tereni",
    duration: "24 h",
    weekday: 650,
    weekend: 850,
  },
  {
    name: "Private Villa Experience",
    slug: "private-villa-experience",
    content: "Kompletna vila, bazen, pečenjara i sportski tereni, bez SPA zone",
    duration: "24 h",
    weekday: 500,
    weekend: 650,
  },
  {
    name: "Pool & Celebration Experience",
    slug: "pool-celebration-experience",
    content: "Bazen, vanjski prostor, pečenjara i sportski tereni",
    duration: "Dnevni najam",
    weekday: 350,
    weekend: 500,
  },
];

export const extraPackages: PriceRow[] = [
  { name: "Weekend Luxury & SPA", slug: "weekend-escape", content: "Kompletna vila sa svim sadržajima", duration: "2 noćenja", weekday: 1150, weekend: 1500 },
  { name: "Weekend Private Villa", slug: "weekend-escape", content: "Kompletna vila bez SPA zone", duration: "2 noćenja", weekday: 900, weekend: 1200 },
  { name: "Daily Escape", slug: "day-retreat", content: "Dnevni odmor i relaksacija", duration: "8 h", weekday: 400, weekend: 550 },
  { name: "Romantic SPA", slug: "romantic-spa-experience", content: "Privatni jacuzzi i sauna za dvije osobe", duration: "4 h", weekday: 180, weekend: 250 },
  { name: "Romantic Night", content: "Paket za parove sa SPA sadržajem i noćenjem", duration: "1 noćenje", weekday: 300, weekend: 400 },
  { name: "Kids Birthday", content: "Prostor za dječije rođendane i sportski sadržaji", duration: "5 h", weekday: 300, weekend: 400 },
];

export const seasonPrices: SeasonRow[] = [
  { name: "Luxury & SPA Experience", slug: "luxury-spa-experience", winterWeekday: 550, winterWeekend: 700, summerWeekday: 750, summerWeekend: 950 },
  { name: "Private Villa Experience", slug: "private-villa-experience", winterWeekday: 400, winterWeekend: 550, summerWeekday: 600, summerWeekend: 750 },
  { name: "Pool & Celebration Experience", slug: "pool-celebration-experience", winterWeekday: 250, winterWeekend: 350, summerWeekday: 450, summerWeekend: 600 },
];

export const extraServices: ExtraRow[] = [
  { name: "Standardni doručak", note: "po osobi", price: 20 },
  { name: "Premium doručak", note: "po osobi", price: 30 },
  { name: "Organizovano pečenje", note: "+ namirnice", price: 150, from: true },
  { name: "Organizovani roštilj", note: "+ namirnice", price: 100, from: true },
  { name: "Dekoracija prostora", price: 150, from: true },
  { name: "Dodatni sat boravka", note: "po satu", price: 50 },
  { name: "Dodatno korištenje SPA zone", price: 150 },
  { name: "Raniji dolazak", price: 50 },
  { name: "Kasniji odlazak", price: 70 },
  { name: "Povratni sigurnosni depozit", note: "vraća se", price: 300 },
];

/** Najniža cijena osnovnog/dodatnog paketa po slug-u (za oznaku "od X KM" na karticama) */
export const priceFrom = (slug: string) => {
  const all = [...basePackages, ...extraPackages].filter((r) => r.slug === slug).map((r) => r.weekday);
  const season = seasonPrices.filter((r) => r.slug === slug).map((r) => r.winterWeekday);
  const list = [...all, ...season];
  return list.length ? Math.min(...list) : undefined;
};
