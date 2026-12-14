import * as enHome from "@/content/en/home";
import * as enPackages from "@/content/en/packages";
import * as enPrices from "@/content/en/prices";
import * as srHome from "@/content/sr/home";
import * as srPackages from "@/content/sr/packages";
import * as srPrices from "@/content/sr/prices";
import type { Lang } from "./i18n";

/** Sav sadržaj za jedan jezik (naslovna + paketi + posebne usluge). */
export function getContent(lang: Lang) {
  const home = lang === "en" ? enHome : srHome;
  const pk = lang === "en" ? enPackages : srPackages;
  return { ...home, packages: pk.packages, getPackage: pk.getPackage, specialServices: pk.specialServices };
}

/** Cjenovnik za jedan jezik (content/<lang>/prices.ts). */
export function getPrices(lang: Lang) {
  return lang === "en" ? enPrices : srPrices;
}
