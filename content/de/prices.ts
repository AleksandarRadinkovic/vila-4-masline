/**
 * Preisliste — deutsche Version von content/sr/prices.ts (gleiche Zeilen und Preise, in KM/BAM).
 * Preise ändern: in content/sr/prices.ts, content/en/prices.ts UND hier.
 */
import type { ExtraRow, PriceRow, SeasonRow } from "@/content/en/prices";

export const pricesPage = {
  eyebrow: "Preise",
  title: "Preise für Pakete und Zusatzleistungen",
  lead: "Alle Preise in Konvertibler Mark (KM / BAM; fester Kurs 1 € = 1,95583 KM). Ein genaues Angebot für Ihren Termin und Ihre Gruppengröße senden wir Ihnen auf Anfrage.",
  currency: "KM",
  from: "ab",
  sections: {
    base: { number: "01", title: "Basispakete" },
    extra: { number: "02", title: "Weitere Pakete" },
    season: { number: "03", title: "Saisonpreise", text: "Preise der Basispakete im Winter und im Sommer." },
    services: { number: "04", title: "Zusatzleistungen" },
  },
  head: {
    package: "Paket",
    content: "Inklusive",
    duration: "Dauer",
    weekday: "Mo–Do",
    weekend: "Fr–So",
    winter: "Winter",
    summer: "Sommer",
    service: "Leistung",
    price: "Preis",
  },
  details: "Paketdetails",
  note: "Die Kaution wird zurückerstattet. Die Preise für Spanferkel- und Grillservice verstehen sich ohne Zutaten.",
  cta: "Anfrage für Ihren Termin senden",
};

export const basePackages: PriceRow[] = [
  {
    name: "Luxury & SPA Experience",
    slug: "luxury-spa-experience",
    content: "Die ganze Villa, Pool, Whirlpool, Sauna, Grillhaus und Sportplätze",
    duration: "24 Std.",
    weekday: 650,
    weekend: 850,
  },
  {
    name: "Private Villa Experience",
    slug: "private-villa-experience",
    content: "Die ganze Villa, Pool, Grillhaus und Sportplätze, ohne SPA-Bereich",
    duration: "24 Std.",
    weekday: 500,
    weekend: 650,
  },
  {
    name: "Pool & Celebration Experience",
    slug: "pool-celebration-experience",
    content: "Pool, Außenbereich, Grillhaus und Sportplätze",
    duration: "Tagesmiete",
    weekday: 350,
    weekend: 500,
  },
];

export const extraPackages: PriceRow[] = [
  { name: "Weekend Luxury & SPA", slug: "weekend-escape", content: "Die ganze Villa mit allen Einrichtungen", duration: "2 Nächte", weekday: 1150, weekend: 1500 },
  { name: "Weekend Private Villa", slug: "weekend-escape", content: "Die ganze Villa ohne SPA-Bereich", duration: "2 Nächte", weekday: 900, weekend: 1200 },
  { name: "Daily Escape", slug: "day-retreat", content: "Ein Tag zum Ausruhen und Entspannen", duration: "8 Std.", weekday: 400, weekend: 550 },
  { name: "Romantic SPA", slug: "romantic-spa-experience", content: "Privater Whirlpool und Sauna für zwei", duration: "4 Std.", weekday: 180, weekend: 250 },
  { name: "Romantic Night", content: "Paarpaket mit SPA und Übernachtung", duration: "1 Nacht", weekday: 300, weekend: 400 },
  { name: "Kids Birthday", content: "Platz für Kindergeburtstage mit Sportanlagen", duration: "5 Std.", weekday: 300, weekend: 400 },
];

export const seasonPrices: SeasonRow[] = [
  { name: "Luxury & SPA Experience", slug: "luxury-spa-experience", winterWeekday: 550, winterWeekend: 700, summerWeekday: 750, summerWeekend: 950 },
  { name: "Private Villa Experience", slug: "private-villa-experience", winterWeekday: 400, winterWeekend: 550, summerWeekday: 600, summerWeekend: 750 },
  { name: "Pool & Celebration Experience", slug: "pool-celebration-experience", winterWeekday: 250, winterWeekend: 350, summerWeekday: 450, summerWeekend: 600 },
];

export const extraServices: ExtraRow[] = [
  { name: "Standard-Frühstück", note: "pro Person", price: 20 },
  { name: "Premium-Frühstück", note: "pro Person", price: 30 },
  { name: "Spanferkel-Service", note: "+ Zutaten", price: 150, from: true },
  { name: "Grillservice", note: "+ Zutaten", price: 100, from: true },
  { name: "Dekoration der Räume", price: 150, from: true },
  { name: "Zusätzliche Stunde", note: "pro Stunde", price: 50 },
  { name: "Zusätzliche Nutzung des SPA-Bereichs", price: 150 },
  { name: "Früher Check-in", price: 50 },
  { name: "Später Check-out", price: 70 },
  { name: "Kaution", note: "wird zurückerstattet", price: 300 },
];

/** Niedrigster Preis für einen Paket-Slug (für „ab X KM“ auf den Karten) */
export const priceFrom = (slug: string) => {
  const all = [...basePackages, ...extraPackages].filter((r) => r.slug === slug).map((r) => r.weekday);
  const season = seasonPrices.filter((r) => r.slug === slug).map((r) => r.winterWeekday);
  const list = [...all, ...season];
  return list.length ? Math.min(...list) : undefined;
};
