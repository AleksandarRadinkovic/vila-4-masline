import type { Metadata } from "next";
import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { packagesIntro } from "@/content/sr/home";
import { packages, specialServices } from "@/content/sr/packages";
import { images } from "@/lib/images";
import { breadcrumbJsonLd, JsonLdScript } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Paketi — najam vile, vikend odmor, proslave i SPA",
  description:
    "Šest paketa Vile 4 Masline & Spa: Luxury & Spa, Private Villa, Pool & Celebration, Weekend Escape, Day Retreat i Romantic Spa — 15 min od Banje Luke.",
  alternates: { canonical: "/paketi" },
};

export default function PackagesPage() {
  return (
    <>
      <Reveal />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Naslovna", path: "/" },
          { name: "Paketi", path: "/paketi" },
        ])}
      />
      <section className="relative flex min-h-[56svh] items-end overflow-hidden bg-pine-900 text-cream">
        <Photo image={images.poolAerial} sizes="100vw" preload className="absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(29_43_33/0.6),rgb(20_28_22/0.85))]" />
        <div className="container-x relative pb-16 pt-32">
          <SectionHeading as="h1" tone="light" eyebrow={packagesIntro.eyebrow} title="Ekskluzivni paketi odmora, uživanja i posebnih doživljaja" />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <h2 className="sr-only">Svi paketi</h2>
          <p className="max-w-3xl text-lg leading-relaxed text-ink-soft">{packagesIntro.text}</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
          </div>
          <p className="mt-12 text-sm text-ink-soft">
            {specialServices.items.map((s) => `${s.name} (${s.label.toLowerCase()})`).join(" i ")} — {specialServices.note.toLowerCase()}
          </p>
        </div>
      </section>
    </>
  );
}
