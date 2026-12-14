import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowIcon, CheckIcon, MinusIcon, PhoneIcon } from "@/components/Icons";
import { InquiryLink } from "@/components/InquiryLink";
import { ViberButton } from "@/components/ViberButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { getContent } from "@/lib/content";
import { alternates, homeHref, type Lang, packageHref, packagesHref, ui } from "@/lib/i18n";
import { packageImages } from "@/lib/images";
import { breadcrumbJsonLd, JsonLdScript } from "@/lib/jsonld";
import { site } from "@/lib/site";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function packageStaticParams() {
  return getContent("sr").packages.map((p) => ({ slug: p.slug }));
}

export function packageMetadata(lang: Lang, slug: string): Metadata {
  const pkg = getContent(lang).getPackage(slug);
  if (!pkg) return {};
  return {
    title: pkg.seoTitle,
    description: pkg.seoDescription,
    alternates: alternates(packageHref("sr", pkg.slug), packageHref("en", pkg.slug), lang),
    openGraph: {
      title: `${pkg.name} | ${site.name}`,
      description: pkg.seoDescription,
      url: packageHref(lang, pkg.slug),
      locale: lang === "en" ? "en_GB" : site.locale,
      // Slika paketa za preview linka (pravi je `npm run brand`, public/og/paketi/)
      images: [{ url: `/og/paketi/${pkg.slug}.jpg`, width: 1200, height: 630, alt: `${pkg.name} — ${site.name}` }],
    },
  };
}

export function PackageDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const t = ui[lang];
  const { packages, getPackage, specialServices } = getContent(lang);
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const others = packages.filter((p) => p.slug !== pkg.slug).slice(0, 3);
  const image = packageImages[pkg.slug];

  return (
    <>
      <Reveal />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: t.home, path: homeHref(lang) },
          { name: t.packages, path: packagesHref(lang) },
          { name: pkg.name, path: packageHref(lang, pkg.slug) },
        ])}
      />

      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-pine-900 text-cream">
        <ViewTransition name={`pkg-${pkg.slug}`} share="morph" default="none">
          <div className="absolute inset-0">
            <Photo image={image} sizes="100vw" preload className="absolute inset-0" imgClassName="hero-zoom" />
          </div>
        </ViewTransition>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(29_43_33/0.6)_0%,rgb(29_43_33/0.15)_40%,rgb(20_28_22/0.88)_100%)]"
        />
        <div className="container-x relative pb-16 pt-32 md:pb-20">
          <nav aria-label={t.breadcrumb} className="text-xs uppercase tracking-[0.18em] text-cream/70">
            <Link href={homeHref(lang)} className="hover:text-cream" transitionTypes={["nav-back"]}>
              {t.home}
            </Link>
            <span className="mx-2">/</span>
            <Link href={packagesHref(lang)} className="hover:text-cream" transitionTypes={["nav-back"]}>
              {t.packages}
            </Link>
          </nav>
          <p className="hero-in h-display mt-6 text-3xl text-gold-soft">{pkg.number}</p>
          <h1 className="hero-in h-display mt-1 max-w-4xl text-[2.7rem] sm:text-5xl md:text-7xl" style={delay(120)}>{pkg.name}</h1>
          <p className="hero-in mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-cream/80" style={delay(240)}>{pkg.subtitle}</p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {pkg.intro.map((p) => (
              <p key={p.slice(0, 20)} data-reveal className="mb-6 text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">
                {p}
              </p>
            ))}
            <p className="text-lg leading-relaxed text-ink-soft">{pkg.idealFor}</p>
            {pkg.closing && <p className="h-display mt-10 text-3xl text-pine-800 md:text-4xl">{pkg.closing}</p>}
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-sand p-7 md:p-10 lg:sticky lg:top-28">
              <h2 className="eyebrow text-gold-ink">
                {pkg.includesType === "fixed" ? t.packageIncludes : t.packageMayInclude}
              </h2>
              <ul className="mt-5 space-y-3">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-ink">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-pine-600" />
                    {item}
                  </li>
                ))}
              </ul>
              {pkg.includesType === "flexible" && (
                <p className="mt-4 text-sm text-ink-soft">{t.flexibleNote}</p>
              )}
              {pkg.notIncluded.length > 0 && (
                <>
                  <h2 className="eyebrow mt-8 text-ink-soft">{t.notIncluded}</h2>
                  <ul className="mt-4 space-y-3">
                    {pkg.notIncluded.map((item) => (
                      <li key={item} className="flex gap-3 text-ink-soft">
                        <MinusIcon className="mt-0.5 h-5 w-5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mt-9 flex flex-col gap-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <WhatsAppButton lang={lang} pkg={pkg.name} label="WhatsApp" />
                  <ViberButton lang={lang} pkg={pkg.name} label="Viber" />
                </div>
                <InquiryLink lang={lang} slug={pkg.slug} className="btn btn-primary">
                  {t.sendInquiryPackage}
                </InquiryLink>
                <a href={site.phone.tel} className="btn btn-ghost">
                  <PhoneIcon className="h-4 w-4" /> {site.phone.display}
                </a>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-ink-soft">
                {t.pricesOnRequest} {specialServices.note}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-stone py-20 md:py-28">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <h2 className="h-display text-4xl text-pine-800 md:text-5xl">{t.otherPackages}</h2>
            <Link
              href={packagesHref(lang)}
              transitionTypes={["nav-back"]}
              className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-pine-800 sm:inline-flex"
            >
              {t.allPackages} <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <PackageCard key={p.slug} pkg={p} lang={lang} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
