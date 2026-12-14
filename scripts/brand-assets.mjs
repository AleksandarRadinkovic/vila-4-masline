/**
 * Ikonice i slike za dijeljenje linka, iz loga (logo/export/*.png) i fotografija (public/images).
 *   npm run brand
 *
 * Pravi:
 *   app/favicon.ico            16/32/48 (tab u browseru)
 *   app/icon.png               192, providna pozadina
 *   app/apple-icon.png         180, krem pozadina (iOS "Dodaj na početni ekran")
 *   public/icons/*.png         192/512 + "maskable" za Android (manifest)
 *   app/opengraph-image.jpg    1200x630, slika kad se link šalje (Viber, WhatsApp, Facebook…)
 *   app/en/opengraph-image.jpg isto, engleski tekst
 *   app/de/opengraph-image.jpg isto, njemački tekst
 *   public/og/paketi/*.jpg     posebna slika za svaki paket
 *
 * JPEG ~100 KB: WhatsApp ne prikazuje preview ako je slika prevelika (~300 KB+).
 */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const LOGO = path.join(ROOT, "logo", "export");
const APP = path.join(ROOT, "app");
const PUB = path.join(ROOT, "public");
const CREAM = "#f6f2ea";
const PINE = "#1d2b21";
const GOLD = "#e3c77e";
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };
const W = 1200;
const H = 630;

/** Paketi → fotografija (isto kao packageImages u lib/images.ts). Nazivi su isti na oba jezika. */
const PACKAGES = [
  { slug: "luxury-spa-experience", number: "01", name: "Luxury & Spa Experience", photo: "vila/vila-dron-01" },
  { slug: "private-villa-experience", number: "02", name: "Private Villa Experience", photo: "vila/dnevni-boravak-01" },
  { slug: "pool-celebration-experience", number: "03", name: "Pool & Celebration Experience", photo: "bazen/bazen-ljetnikovac-01", position: "south" },
  { slug: "weekend-escape", number: "04", name: "Weekend Escape", photo: "bazen/bazen-dron-01" },
  { slug: "day-retreat", number: "05", name: "Day Retreat", photo: "vila/vrt-masline-01" },
  { slug: "romantic-spa-experience", number: "06", name: "Romantic Spa Experience", photo: "spa/spa-jacuzzi-01" },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`);
const write = async (file, buf) => {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, buf);
};

// ───────── Ikonice ─────────

async function squareEmblem(size, { background, padding }) {
  const inner = Math.round(size * (1 - padding * 2));
  const emblem = await sharp(path.join(LOGO, "emblem.png"))
    .resize({ width: inner, height: inner, fit: "contain", background: CLEAR })
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: emblem, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

await write(path.join(APP, "icon.png"), await squareEmblem(192, { background: CLEAR, padding: 0.02 }));
await write(path.join(APP, "apple-icon.png"), await squareEmblem(180, { background: CREAM, padding: 0.12 }));
await write(path.join(PUB, "icons", "icon-192.png"), await squareEmblem(192, { background: CREAM, padding: 0.1 }));
await write(path.join(PUB, "icons", "icon-512.png"), await squareEmblem(512, { background: CREAM, padding: 0.1 }));
// Maskable: Android ga isijeca u krug/kvadrat — amblem mora biti u središnjih ~80 %
await write(path.join(PUB, "icons", "maskable-512.png"), await squareEmblem(512, { background: CREAM, padding: 0.2 }));

// favicon.ico sa PNG unosima 16/32/48
const icoSizes = [16, 32, 48];
const icoPngs = await Promise.all(icoSizes.map((s) => squareEmblem(s, { background: CLEAR, padding: 0 })));
const header = Buffer.alloc(6 + 16 * icoSizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = header.length;
icoSizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(icoPngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += icoPngs[i].length;
});
await write(path.join(APP, "favicon.ico"), Buffer.concat([header, ...icoPngs]));

// ───────── Slike za dijeljenje linka (1200x630) ─────────

const photo = (name, position = "centre") =>
  sharp(path.join(PUB, "images", `${name}-1600.webp`)).resize(W, H, { fit: "cover", position }).toBuffer();
const jpeg = (img, layers) => sharp(img).composite(layers).jpeg({ quality: 80, mozjpeg: true }).toBuffer();

/** Naslovna: kuća i bazen jasno vidljivi, logo i lokacija dolje na tamnom prelivu. */
async function homeOg(line) {
  const shade = svg(
    W,
    H,
    `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${PINE}" stop-opacity="0.15"/>
      <stop offset="0.38" stop-color="${PINE}" stop-opacity="0"/>
      <stop offset="0.62" stop-color="${PINE}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${PINE}" stop-opacity="0.93"/>
    </linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>`
  );
  const logoW = 600;
  const logo = await sharp(path.join(LOGO, "logo-horizontal-light.png")).resize({ width: logoW }).toBuffer();
  const logoH = (await sharp(logo).metadata()).height;
  const text = svg(
    W,
    50,
    `<text x="50%" y="34" text-anchor="middle" font-family="Georgia, serif" font-size="27" fill="${CREAM}" letter-spacing="1.5">${esc(line)}</text>`
  );
  return jpeg(await photo("hero/vila-bazen-hero", "centre"), [
    { input: shade },
    { input: logo, top: H - 78 - logoH - 16, left: Math.round((W - logoW) / 2) },
    { input: text, top: H - 78, left: 0 },
  ]);
}

await write(path.join(APP, "opengraph-image.jpg"), await homeOg("Šušnjari, Laktaši · 15 min od Banje Luke"));
await write(path.join(APP, "en", "opengraph-image.jpg"), await homeOg("Šušnjari, Laktaši · 15 min from Banja Luka"));
await write(path.join(APP, "de", "opengraph-image.jpg"), await homeOg("Šušnjari, Laktaši · 15 Min. von Banja Luka"));

/** Paket: fotografija paketa, logo gore lijevo, broj i naziv paketa dolje lijevo. */
async function packageOg(p) {
  const shade = svg(
    W,
    H,
    `<defs>
      <linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.35" stop-color="${PINE}" stop-opacity="0"/>
        <stop offset="1" stop-color="${PINE}" stop-opacity="0.92"/>
      </linearGradient>
      <linearGradient id="t" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${PINE}" stop-opacity="0.6"/>
        <stop offset="0.3" stop-color="${PINE}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#b)"/><rect width="100%" height="100%" fill="url(#t)"/>`
  );
  const logo = await sharp(path.join(LOGO, "logo-horizontal-light.png")).resize({ width: 330 }).toBuffer();
  const size = p.name.length > 26 ? 58 : 66;
  const text = svg(
    W,
    200,
    `<text x="64" y="52" font-family="Georgia, serif" font-size="24" fill="${GOLD}" letter-spacing="5">${p.number}</text>
     <line x1="104" y1="44" x2="164" y2="44" stroke="${GOLD}" stroke-opacity="0.7" stroke-width="1.5"/>
     <text x="64" y="${52 + size + 18}" font-family="Georgia, serif" font-size="${size}" fill="${CREAM}">${esc(p.name)}</text>
     <text x="64" y="${52 + size + 70}" font-family="Georgia, serif" font-size="25" fill="${CREAM}" fill-opacity="0.85" letter-spacing="1">Vila 4 Masline &amp; Spa · Šušnjari, Laktaši</text>`
  );
  return jpeg(await photo(p.photo, p.position), [
    { input: shade },
    { input: logo, top: 44, left: 56 },
    { input: text, top: H - 200 - 34, left: 0 },
  ]);
}

for (const p of PACKAGES) await write(path.join(PUB, "og", "paketi", `${p.slug}.jpg`), await packageOg(p));

console.log("✓ favicon.ico, icon.png, apple-icon.png, public/icons/*, opengraph-image.jpg (sr/en/de), public/og/paketi/*");
