import Link from "next/link";
import type { Package } from "@/content/sr/packages";
import { packageImages } from "@/lib/images";
import { ArrowIcon, CheckIcon, MinusIcon } from "./Icons";
import { InquiryLink } from "./InquiryLink";
import { Photo } from "./Photo";

export function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <article data-reveal className="group flex flex-col overflow-hidden rounded-[2px] bg-cream shadow-[0_1px_0_rgb(0_0_0/0.04)] ring-1 ring-stone/60">
      <Link href={`/paketi/${pkg.slug}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
        <Photo
          image={packageImages[pkg.slug]}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full"
          imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-5 top-5 rounded-full bg-pine-900/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cream">
          {pkg.duration}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="h-display text-2xl text-gold-ink">{pkg.number}</p>
        <h3 className="h-display mt-1 text-[1.9rem] text-pine-800">
          <Link href={`/paketi/${pkg.slug}`} className="hover:text-pine-600">
            {pkg.name}
          </Link>
        </h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">{pkg.subtitle}</p>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{pkg.teaser}</p>

        <div className="mt-5 border-t border-stone/70 pt-5">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            {pkg.includesType === "fixed" ? "Uključeno" : "Može obuhvatiti, prema dogovoru"}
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
                  {item} <span className="text-xs">— nije uključeno</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
          <InquiryLink slug={pkg.slug} className="btn btn-primary">
            Pošaljite upit
          </InquiryLink>
          <Link
            href={`/paketi/${pkg.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-pine-800"
          >
            Detalji <ArrowIcon className="h-4 w-4" />
            <span className="sr-only">o paketu {pkg.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
