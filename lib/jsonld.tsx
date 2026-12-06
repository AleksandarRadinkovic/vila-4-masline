import { packages } from "@/content/sr/packages";
import { images } from "./images";
import { site } from "./site";

const abs = (path: string) => `${site.url}${path}`;

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LodgingBusiness", "LocalBusiness"],
    "@id": `${site.url}/#vila`,
    name: site.name,
    alternateName: site.altName,
    description: site.description,
    slogan: site.tagline,
    url: site.url,
    telephone: site.phone.e164,
    image: [abs(images.hero.src.replace(".webp", "-1600.webp")), abs(images.aerial.src.replace(".webp", "-1600.webp"))],
    logo: abs("/logo/logo-stacked.webp"),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.location.village,
      addressLocality: site.location.municipality,
      addressRegion: "Republika Srpska",
      addressCountry: site.location.countryCode,
    },
    areaServed: ["Banja Luka", "Laktaši"],
    numberOfRooms: 4,
    amenityFeature: [
      "Privatna SPA zona",
      "Jacuzzi",
      "Sauna",
      "Bazen",
      "Pečenjara i ljetnikovac",
      "Sportski tereni",
      "Kuhinja",
      "Tri kupatila",
    ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    makesOffer: packages.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.teaser,
      url: abs(`/paketi/${p.slug}`),
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
