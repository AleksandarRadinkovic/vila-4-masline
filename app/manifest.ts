import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Web manifest: ikonica i boje kad se sajt doda na početni ekran telefona (Android/Chrome). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    lang: site.lang,
    start_url: "/",
    display: "standalone",
    background_color: "#f6f2ea",
    theme_color: "#1d2b21",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
