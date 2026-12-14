import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { getContent } from "@/lib/content";
import { homeHref, type Lang, packagesHref, ui } from "@/lib/i18n";
import { images } from "@/lib/images";
import { breadcrumbJsonLd, JsonLdScript } from "@/lib/jsonld";

export function PackagesPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const { packagesIntro, packages, specialServices } = getContent(lang);
  return (
    <>
      <Reveal />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: t.home, path: homeHref(lang) },
          { name: t.packages, path: packagesHref(lang) },
        ])}
      />
      <section className="relative flex min-h-[56svh] items-end overflow-hidden bg-pine-900 text-cream">
        <Photo lang={lang} image={images.poolAerial} sizes="100vw" preload className="absolute inset-0" imgClassName="hero-zoom" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(29_43_33/0.6),rgb(20_28_22/0.85))]" />
        <div className="container-x relative pb-16 pt-32">
          <SectionHeading as="h1" tone="light" eyebrow={packagesIntro.eyebrow} title={t.packagesHeroTitle} />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <h2 className="sr-only">{t.allPackages}</h2>
          <p data-reveal className="max-w-3xl text-lg leading-relaxed text-ink-soft">{packagesIntro.text}</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.slug} pkg={p} lang={lang} />
            ))}
          </div>
          <p className="mt-12 text-sm text-ink-soft">
            {specialServices.items.map((s) => `${s.name} (${s.label.toLowerCase()})`).join(t.servicesJoin)} — {specialServices.note.toLowerCase()}
          </p>
        </div>
      </section>
    </>
  );
}
