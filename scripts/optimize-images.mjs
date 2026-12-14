/**
 * Obrada fotografija: originali iz `slike/` → WebP u `public/images/<kategorija>/`.
 *
 *   npm run images
 *
 * - svaka slika se pravi u nekoliko širina (640/1080/1600, hero i 1920),
 *   pa Vercel ne mora ništa da optimizuje (nema troška Image Optimization-a);
 * - EXIF/GPS se uklanja (sharp po defaultu ne prenosi metapodatke);
 * - u `lib/image-manifest.json` se upisuju dimenzije (next/image bez layout shift-a).
 *
 * Nova slika: dodaj red u LIST ispod, pokreni skriptu, pa je mapiraj u lib/images.ts.
 */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "slike");
const OUT = path.join(ROOT, "public", "images");
const MANIFEST = path.join(ROOT, "lib", "image-manifest.json");

const WIDTHS = [640, 1080, 1600];
const HERO_WIDTHS = [640, 1080, 1600, 1920];
const QUALITY = 72;

/** [izvorni fajl, izlazna putanja bez ekstenzije] */
const LIST = [
  ["AKIG1381-HDR.jpg", "hero/vila-bazen-hero"],
  ["AKIG1423-HDR.jpg", "pecenjara/ljetnikovac-01"],
  ["AKIG1459-HDR.jpg", "pecenjara/ljetnikovac-enterijer-01"],
  ["AKIG1450-HDR.jpg", "pecenjara/pecenjara-01"],
  ["AKIG1468-HDR.jpg", "pecenjara/ljetnikovac-detalj-01"],
  ["AKIG1411-HDR.jpg", "vila/vrt-masline-01"],
  ["AKIG1747-HDR.jpg", "vila/vrt-masline-02"],
  ["AKIG1396-HDR.jpg", "vila/terasa-01"],
  ["AKIG1513-HDR.jpg", "vila/dnevni-boravak-01"],
  ["AKIG1561-HDR.jpg", "vila/kuhinja-01"],
  ["dron/DJI_20261108130731_0012_D.jpg", "vila/vila-dron-01"],
  ["dron/DJI_20261108130434_0004_D.jpg", "vila/vila-dron-02"],
  ["dron/DJI_20261108131246_0023_D.jpg", "bazen/bazen-dron-01"],
  ["AKIG1402-HDR.jpg", "bazen/bazen-01"],
  ["AKIG1369-HDR.jpg", "bazen/bazen-02"],
  ["AKIG1405-HDR.jpg", "bazen/bazen-ljetnikovac-01"],
  ["AKIG1576-HDR.jpg", "spa/spa-jacuzzi-sauna-01"],
  ["AKIG1588-HDR.jpg", "spa/spa-jacuzzi-01"],
  ["AKIG1615-HDR.jpg", "spa/spa-sauna-01"],
  ["AKIG1606-HDR.jpg", "spa/spa-kupatilo-01"],
  ["AKIG1318-HDR.jpg", "tereni/teren-kosarka-01"],
  ["AKIG1324-HDR.jpg", "tereni/stoni-tenis-01"],
  ["AKIG1714-HDR.jpg", "sobe/soba-01"],
  ["AKIG1729-HDR.jpg", "sobe/soba-02"],
  // Spavaće sobe (svaka soba posebno: 1 = smeđi prekrivač, balkon i kupatilo, 2 = dječija, 3 = toaletni sto, 4 = balkon)
  ["AKIG1645-HDR.jpg", "sobe/soba-1-01"],
  ["AKIG1663-HDR.jpg", "sobe/soba-1-02"],
  ["AKIG1660-HDR.jpg", "sobe/soba-1-kupatilo"],
  ["AKIG1669-HDR.jpg", "sobe/soba-2-01"],
  ["AKIG1672-HDR.jpg", "sobe/soba-2-02"],
  ["AKIG1693-HDR.jpg", "sobe/soba-2-03"],
  ["AKIG1708-HDR.jpg", "sobe/soba-3-02"],
  ["AKIG1726-HDR.jpg", "sobe/soba-3-03"],
  ["AKIG1732-HDR.jpg", "sobe/soba-4-02"],
  ["AKIG1738-HDR.jpg", "sobe/soba-4-03"],
  // Oprema
  ["AKIG1546-HDR.jpg", "oprema/aparat-za-kafu"],
  ["AKIG1552-HDR.jpg", "oprema/kuhinja-rerna-mikrotalasna"],
  ["AKIG1564-HDR.jpg", "oprema/frizider-side-by-side"],
  ["AKIG1519-HDR.jpg", "oprema/dnevni-boravak-tv"],
  ["AKIG1510-HDR.jpg", "oprema/kamin"],
  ["AKIG1477-HDR.jpg", "oprema/ljetnikovac-kuhinja"],
  ["AKIG1612-HDR.jpg", "oprema/sauna-harvia"],
  ["AKIG1609-HDR.jpg", "oprema/jacuzzi-detalj"],
  ["AKIG1624-HDR.jpg", "oprema/kupatilo-prizemlje"],
];

const manifest = {};
let total = 0;

for (const [file, out] of LIST) {
  const input = path.join(SRC, file);
  const widths = out.startsWith("hero/") ? HERO_WIDTHS : WIDTHS;
  const dir = path.join(OUT, path.dirname(out));
  await fs.mkdir(dir, { recursive: true });

  const base = sharp(input).rotate(); // poštuj EXIF orijentaciju, metapodaci se ne prenose
  const meta = await base.metadata();
  const ratio = meta.height / meta.width;

  for (const w of widths) {
    const dest = path.join(OUT, `${out}-${w}.webp`);
    const info = await sharp(input)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5, smartSubsample: true })
      .toFile(dest);
    total += info.size;
  }

  manifest[`/images/${out}.webp`] = {
    width: widths.at(-1),
    height: Math.round(widths.at(-1) * ratio),
    widths,
  };
  console.log("✓", out);
}

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n${LIST.length} slika, ukupno ${(total / 1024 / 1024).toFixed(1)} MB`);
