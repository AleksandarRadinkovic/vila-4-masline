import Link from "next/link";
import { ViewTransition } from "react";
import type { Package } from "@/content/sr/packages";
import { type Lang, packageHref, ui } from "@/lib/i18n";
import { packageImages } from "@/lib/images";
import { site, whatsappLink } from "@/lib/site";
import { ArrowIcon, CheckIcon, MinusIcon, ViberIcon, WhatsAppIcon } from "./Icons";
import { ViberLink } from "./ViberLink";
import { InquiryLink } from "./InquiryLink";
import { Photo } from "./Photo";

export function PackageCard({ pkg, lang }: { pkg: Package; lang: Lang }) {
  const t = ui[lang];
  const href = packageHref(lang, pkg.slug);
  return (
    <article data-reveal className="group flex flex-col overflow-hidden rounded-[2px] bg-cream shadow-[0_1px_0_rgb(0_0_0/0.04)] ring-1 ring-stone/60 transition-[box-shadow,transform] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgb(29_43_33/0.45)]">
      <Link href={href} transitionTypes={["nav-forward"]} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
        <ViewTransition name={`pkg-${pkg.slug}`} share="morph" default="none">
          <div className="absolute inset-0">
        <Photo lang={lang}
          image={packageImages[pkg.slug]}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full"
          imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.06]"
        />
          </div>
        </ViewTransition>
        <span className="absolute left-5 top-5 rounded-full bg-pine-900/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cream">
          {pkg.duration}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="h-display text-2xl text-gold-ink">{pkg.number}</p>
        <h3 className="h-display mt-1 text-[1.9rem] text-pine-800">
          <Link href={href} transitionTypes={["nav-forward"]} className="hover:text-pine-600">
            {pkg.name}
          </Link>
        </h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">{pkg.subtitle}</p>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{pkg.teaser}</p>

        <div className="mt-5 border-t border-stone/70 pt-5">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            {pkg.includesType === "fixed" ? t.included : t.mayInclude}
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-ink">
            {pkg.includes.map((item) => (
              <li key={item} className="flex gap-2.5">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine-600" />
                {item}
              </li>
            ))}
            {pkg.notIncluded.map((item) => (
              <li key={item} className="flex gap-2.5 text-ink-soft/80">
                <MinusIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {item} <span className="text-xs">— {t.notIncludedShort}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
          <InquiryLink lang={lang} slug={pkg.slug} className="btn btn-primary">
            {t.sendInquiry}
          </InquiryLink>
          <a
            href={whatsappLink(t.wa.msg(site.name, pkg.name))}
            target="_blank"
            rel="noopener"
            aria-label={`${t.wa.book}: ${pkg.name}`}
            data-package={pkg.name}
            title={t.wa.book}
            className="btn btn-wa -ml-3 aspect-square min-h-0 w-12 p-0"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <ViberLink
            lang={lang}
            pkg={pkg.name}
            ariaLabel={`${t.viber.book}: ${pkg.name}`}
            title={t.viber.book}
            className="btn btn-viber -ml-4 aspect-square min-h-0 w-12 p-0"
          >
            <ViberIcon className="h-5 w-5" />
          </ViberLink>
          <Link
            href={href}
            transitionTypes={["nav-forward"]}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-pine-800"
          >
            {t.details} <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            <span className="sr-only">{t.aboutPackage} {pkg.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
