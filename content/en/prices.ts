/**
 * Price list — English version of content/sr/prices.ts (same rows and prices, in BAM/KM).
 */

export type PriceRow = { name: string; slug?: string; content: string; duration: string; weekday: number; weekend: number };
export type SeasonRow = { name: string; slug?: string; winterWeekday: number; winterWeekend: number; summerWeekday: number; summerWeekend: number };
export type ExtraRow = { name: string; note?: string; price: number; from?: boolean };

export const pricesPage = {
  eyebrow: "Prices",
  title: "Package and extra service prices",
  lead: "All prices are in convertible marks (KM / BAM). We send an exact quote for your dates and group size on request.",
  currency: "KM",
  from: "from",
  sections: {
    base: { number: "01", title: "Core packages" },
    extra: { number: "02", title: "More packages" },
    season: { number: "03", title: "Seasonal prices", text: "Core package prices in winter and summer." },
    services: { number: "04", title: "Extra services" },
  },
  head: {
    package: "Package",
    content: "Includes",
    duration: "Duration",
    weekday: "Mon–Thu",
    weekend: "Fri–Sun",
    winter: "Winter",
    summer: "Summer",
    service: "Service",
    price: "Price",
  },
  details: "Package details",
  note: "The security deposit is refundable. Organised spit roast and BBQ prices do not include ingredients.",
  cta: "Send an enquiry for your dates",
};

export const basePackages: PriceRow[] = [
  {
    name: "Luxury & SPA Experience",
    slug: "luxury-spa-experience",
    content: "The whole villa, pool, jacuzzi, sauna, BBQ house and sports courts",
    duration: "24 h",
    weekday: 650,
    weekend: 850,
  },
  {
    name: "Private Villa Experience",
    slug: "private-villa-experience",
    content: "The whole villa, pool, BBQ house and sports courts, without the SPA zone",
    duration: "24 h",
    weekday: 500,
    weekend: 650,
  },
  {
    name: "Pool & Celebration Experience",
    slug: "pool-celebration-experience",
    content: "Pool, outdoor area, BBQ house and sports courts",
    duration: "Day hire",
    weekday: 350,
    weekend: 500,
  },
];

export const extraPackages: PriceRow[] = [
  { name: "Weekend Luxury & SPA", slug: "weekend-escape", content: "The whole villa with all amenities", duration: "2 nights", weekday: 1150, weekend: 1500 },
  { name: "Weekend Private Villa", slug: "weekend-escape", content: "The whole villa without the SPA zone", duration: "2 nights", weekday: 900, weekend: 1200 },
  { name: "Daily Escape", slug: "day-retreat", content: "A day of rest and relaxation", duration: "8 h", weekday: 400, weekend: 550 },
  { name: "Romantic SPA", slug: "romantic-spa-experience", content: "Private jacuzzi and sauna for two", duration: "4 h", weekday: 180, weekend: 250 },
  { name: "Romantic Night", content: "Couples package with SPA and an overnight stay", duration: "1 night", weekday: 300, weekend: 400 },
  { name: "Kids Birthday", content: "Space for kids' birthday parties with sports facilities", duration: "5 h", weekday: 300, weekend: 400 },
];

export const seasonPrices: SeasonRow[] = [
  { name: "Luxury & SPA Experience", slug: "luxury-spa-experience", winterWeekday: 550, winterWeekend: 700, summerWeekday: 750, summerWeekend: 950 },
  { name: "Private Villa Experience", slug: "private-villa-experience", winterWeekday: 400, winterWeekend: 550, summerWeekday: 600, summerWeekend: 750 },
  { name: "Pool & Celebration Experience", slug: "pool-celebration-experience", winterWeekday: 250, winterWeekend: 350, summerWeekday: 450, summerWeekend: 600 },
];

export const extraServices: ExtraRow[] = [
  { name: "Standard breakfast", note: "per person", price: 20 },
  { name: "Premium breakfast", note: "per person", price: 30 },
  { name: "Organised spit roast", note: "+ ingredients", price: 150, from: true },
  { name: "Organised BBQ", note: "+ ingredients", price: 100, from: true },
  { name: "Venue decoration", price: 150, from: true },
  { name: "Extra hour", note: "per hour", price: 50 },
  { name: "Extra use of the SPA zone", price: 150 },
  { name: "Early arrival", price: 50 },
  { name: "Late departure", price: 70 },
  { name: "Refundable security deposit", note: "refundable", price: 300 },
];

/** Lowest price for a package slug (for the "from X KM" label on cards) */
export const priceFrom = (slug: string) => {
  const all = [...basePackages, ...extraPackages].filter((r) => r.slug === slug).map((r) => r.weekday);
  const season = seasonPrices.filter((r) => r.slug === slug).map((r) => r.winterWeekday);
  const list = [...all, ...season];
  return list.length ? Math.min(...list) : undefined;
};
