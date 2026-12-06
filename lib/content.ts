import * as enHome from "@/content/en/home";
import * as enPackages from "@/content/en/packages";
import * as srHome from "@/content/sr/home";
import * as srPackages from "@/content/sr/packages";
import type { Lang } from "./i18n";

/** Sav sadržaj za jedan jezik (naslovna + paketi + posebne usluge). */
export function getContent(lang: Lang) {
  const home = lang === "en" ? enHome : srHome;
  const pk = lang === "en" ? enPackages : srPackages;
  return { ...home, packages: pk.packages, getPackage: pk.getPackage, specialServices: pk.specialServices };
}
