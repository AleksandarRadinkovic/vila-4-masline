/**
 * Favicon set + Open Graph slika iz loga (logo/export/*.png) i hero fotografije.
 *   npm run brand
 */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const LOGO = path.join(ROOT, "logo", "export");
const APP = path.join(ROOT, "app");
const CREAM = "#f6f2ea";
const PINE = "#1d2b21";

async function squareEmblem(size, { background, padding }) {
  const inner = Math.round(size * (1 - padding * 2));
  const emblem = await sharp(path.join(LOGO, "emblem.png"))
    .resize({ width: inner, height: inner, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: emblem, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

// icon.png (transparentan) i apple-icon.png (krem pozadina, iOS ne podržava providnost)
await fs.writeFile(path.join(APP, "icon.png"), await squareEmblem(192, { background: { r: 0, g: 0, b: 0, alpha: 0 }, padding: 0.02 }));
await fs.writeFile(path.join(APP, "apple-icon.png"), await squareEmblem(180, { background: CREAM, padding: 0.1 }));

// favicon.ico sa PNG unosima 16/32/48
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => squareEmblem(s, { background: { r: 0, g: 0, b: 0, alpha: 0 }, padding: 0 })));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
await fs.writeFile(path.join(APP, "favicon.ico"), Buffer.concat([header, ...pngs]));

// Open Graph 1200x630: hero fotografija + tamni preliv + svijetli logo
const W = 1200, H = 630;
const photo = await sharp(path.join(ROOT, "public/images/hero/vila-bazen-hero-1600.webp"))
  .resize(W, H, { fit: "cover", position: "centre" })
  .toBuffer();
const shade = Buffer.from(
  `<svg width="${W}" height="${H}"><defs><radialGradient id="g" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="${PINE}" stop-opacity="0.72"/><stop offset="1" stop-color="${PINE}" stop-opacity="0.45"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`
);
const logo = await sharp(path.join(LOGO, "logo-horizontal-light.png")).resize({ width: 860 }).toBuffer();
const lineSvg = Buffer.from(
  `<svg width="${W}" height="60"><text x="50%" y="38" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="${CREAM}" letter-spacing="2">Šušnjari, Laktaši · 15 min od Banje Luke</text></svg>`
);
await sharp(photo)
  .composite([
    { input: shade },
    { input: logo, gravity: "center", top: Math.round(H / 2 - 120), left: Math.round((W - 860) / 2) },
    { input: lineSvg, top: H - 130, left: 0 },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(APP, "opengraph-image.jpg"));

console.log("✓ icon.png, apple-icon.png, favicon.ico, opengraph-image.jpg");
