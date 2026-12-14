import type { MetadataRoute } from "next";
import { packages } from "@/content/sr/packages";
import { type Lang, langMeta, langs, type PageKey, pageHref } from "@/lib/i18n";
import { site } from "@/lib/site";

const abs = (p: string) => `${site.url}${p === "/" ? "" : p}`;

/** Prioritet srpske verzije; ostali jezici malo niže */
const langWeight: Record<Lang, number> = { sr: 1, en: 0.9, de: 0.9 };

/** Svaka stranica na svim jezicima, sa hreflang alternativama. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { page: PageKey; slug?: string; priority: number }[] = [
    { page: "home", priority: 1 },
    { page: "packages", priority: 0.8 },
    ...packages.map((p) => ({ page: "packages" as const, slug: p.slug, priority: 0.7 })),
    { page: "prices", priority: 0.8 },
    { page: "video", priority: 0.5 },
    { page: "privacy", priority: 0.2 },
  ];
  return pages.flatMap(({ page, slug, priority }) => {
    const alternates = {
      languages: Object.fromEntries(langs.map((l) => [langMeta[l].hreflang, abs(pageHref(l, page, slug))])),
    };
    return langs.map((l) => ({
      url: abs(pageHref(l, page, slug)),
      changeFrequency: "monthly" as const,
      priority: Math.round(priority * langWeight[l] * 100) / 100,
      alternates,
    }));
  });
}
