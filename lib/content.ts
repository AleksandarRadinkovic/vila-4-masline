import * as deHome from "@/content/de/home";
import * as dePackages from "@/content/de/packages";
import * as dePrices from "@/content/de/prices";
import { privacy as dePrivacy } from "@/content/de/privacy";
import * as enHome from "@/content/en/home";
import * as enPackages from "@/content/en/packages";
import * as enPrices from "@/content/en/prices";
import { privacy as enPrivacy } from "@/content/en/privacy";
import * as srHome from "@/content/sr/home";
import * as srPackages from "@/content/sr/packages";
import * as srPrices from "@/content/sr/prices";
import { privacy as srPrivacy } from "@/content/sr/privacy";
import type { Lang } from "./i18n";

const home = { sr: srHome, en: enHome, de: deHome } satisfies Record<Lang, unknown>;
const pk = { sr: srPackages, en: enPackages, de: dePackages } satisfies Record<Lang, unknown>;
const prices = { sr: srPrices, en: enPrices, de: dePrices } satisfies Record<Lang, unknown>;
const privacy = { sr: srPrivacy, en: enPrivacy, de: dePrivacy } satisfies Record<Lang, unknown>;

/** Sav sadržaj za jedan jezik (naslovna + paketi + posebne usluge). */
export function getContent(lang: Lang) {
  const p = pk[lang];
  return { ...home[lang], packages: p.packages, getPackage: p.getPackage, specialServices: p.specialServices };
}

/** Cjenovnik za jedan jezik (content/<lang>/prices.ts). */
export function getPrices(lang: Lang) {
  return prices[lang];
}

/** Politika privatnosti za jedan jezik (content/<lang>/privacy.ts). */
export function getPrivacy(lang: Lang) {
  return privacy[lang];
}
