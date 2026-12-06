/**
 * Custom loader za next/image: slike su unaprijed obrađene skriptom
 * `npm run images` u fiksne širine, pa se biraju gotovi fajlovi umjesto
 * Vercel Image Optimization-a (nula troška optimizacije, brz CDN keš).
 *
 * "/images/bazen/bazen-01.webp" + width 900 → "/images/bazen/bazen-01-1080.webp"
 */
const WIDTHS = [640, 1080, 1600];
const HERO_WIDTHS = [640, 1080, 1600, 1920];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/images/") || !src.endsWith(".webp")) return src;
  const widths = src.startsWith("/images/hero/") ? HERO_WIDTHS : WIDTHS;
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  return src.replace(/\.webp$/, `-${w}.webp`);
}
