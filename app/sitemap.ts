import type { MetadataRoute } from "next";
import { packages } from "@/content/sr/packages";
import { homeHref, packageHref, packagesHref, pricesHref, privacyHref, videoHref } from "@/lib/i18n";
import { site } from "@/lib/site";

const abs = (p: string) => `${site.url}${p === "/" ? "" : p}`;

/** Svaka stranica u oba jezika, sa hreflang alternativama. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { sr: string; en: string; priority: number }[] = [
    { sr: homeHref("sr"), en: homeHref("en"), priority: 1 },
    { sr: packagesHref("sr"), en: packagesHref("en"), priority: 0.8 },
    ...packages.map((p) => ({ sr: packageHref("sr", p.slug), en: packageHref("en", p.slug), priority: 0.7 })),
    { sr: pricesHref("sr"), en: pricesHref("en"), priority: 0.8 },
    { sr: videoHref("sr"), en: videoHref("en"), priority: 0.5 },
    { sr: privacyHref("sr"), en: privacyHref("en"), priority: 0.2 },
  ];
  return pages.flatMap(({ sr, en, priority }) => {
    const alternates = { languages: { "sr-BA": abs(sr), en: abs(en) } };
    return [
      { url: abs(sr), changeFrequency: "monthly" as const, priority, alternates },
      { url: abs(en), changeFrequency: "monthly" as const, priority: Math.round(priority * 90) / 100, alternates },
    ];
  });
}
