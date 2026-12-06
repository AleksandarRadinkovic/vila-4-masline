import type { MetadataRoute } from "next";
import { packages } from "@/content/sr/packages";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/paketi`, changeFrequency: "monthly", priority: 0.8 },
    ...packages.map((p) => ({
      url: `${site.url}/paketi/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
