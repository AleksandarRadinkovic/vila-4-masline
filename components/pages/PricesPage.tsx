import Link from "next/link";
import { InquiryLink } from "@/components/InquiryLink";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ViberButton } from "@/components/ViberButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getPrices } from "@/lib/content";
import { homeHref, type Lang, packageHref, pricesHref, ui } from "@/lib/i18n";
import { images } from "@/lib/images";
import { breadcrumbJsonLd, JsonLdScript } from "@/lib/jsonld";

const fmt = (n: number) => n.toLocaleString("de-DE");

function Price({ value, currency, from }: { value: number; currency: string; from?: string }) {
  return (
    <span className="whitespace-nowrap">
      {from && <span className="mr-1 text-xs font-normal uppercase tracking-[0.12em] text-ink-soft">{from}</span>}
      <span className="h-display text-2xl text-pine-800">{fmt(value)}</span>
      <span className="ml-1 text-xs font-semibold text-ink-soft">{currency}</span>
    </span>
  );
}

function SectionTitle({ number, title, text }: { number: string; title: string; text?: string }) {
  return (
    <div data-reveal className="flex items-baseline gap-4 border-b border-stone pb-4">
      <span className="text-xs font-semibold tracking-[0.2em] text-gold-ink">{number}</span>
      <div>
        <h2 className="h-display text-3xl text-pine-800 md:text-4xl">{title}</h2>
        {text && <p className="mt-1 text-sm text-ink-soft">{text}</p>}
      </div>
    </div>
  );
}

const th = "py-3 pr-4 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-soft";

export function PricesPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const { pricesPage: p, basePackages, extraPackages, seasonPrices, extraServices } = getPrices(lang);
  const name = (n: string, slug?: string) =>
    slug ? (
      <Link href={packageHref(lang, slug)} className="link-underline font-semibold text-pine-800">
        {n}
      </Link>
    ) : (
      <span className="font-semibold text-pine-800">{n}</span>
    );

  return (
    <>
      <Reveal />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: t.home, path: homeHref(lang) },
          { name: t.prices, path: pricesHref(lang) },
        ])}
      />
      <section className="relative flex min-h-[52svh] items-end overflow-hidden bg-pine-900 text-cream">
        <Photo lang={lang} image={images.pool} sizes="100vw" preload className="absolute inset-0" imgClassName="hero-zoom" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(29_43_33/0.6),rgb(20_28_22/0.85))]" />
        <div className="container-x relative pb-16 pt-32">
          <SectionHeading as="h1" tone="light" eyebrow={p.eyebrow} title={p.title} text={p.lead} />
        </div>
      </section>

      <div className="container-x space-y-20 py-20 md:space-y-28 md:py-28">
        {/* 01 + 02: paketi (kartice na mobilnom, tabela na većim ekranima) */}
        {[
          { section: p.sections.base, rows: basePackages },
          { section: p.sections.extra, rows: extraPackages },
        ].map(({ section, rows }) => (
          <section key={section.number}>
            <SectionTitle {...section} />
            <table data-reveal className="mt-2 hidden w-full border-collapse text-left md:table">
              <thead>
                <tr className="border-b border-stone">
                  <th scope="col" className={th}>{p.head.package}</th>
                  <th scope="col" className={th}>{p.head.content}</th>
                  <th scope="col" className={th}>{p.head.duration}</th>
                  <th scope="col" className={`${th} text-right`}>{p.head.weekday}</th>
                  <th scope="col" className={`${th} text-right`}>{p.head.weekend}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name} className="border-b border-stone/70 align-baseline">
                    <th scope="row" className="py-5 pr-4 text-left font-normal">{name(r.name, r.slug)}</th>
                    <td className="py-5 pr-4 text-ink-soft">{r.content}</td>
                    <td className="whitespace-nowrap py-5 pr-4 text-sm text-ink-soft">{r.duration}</td>
                    <td className="py-5 pr-4 text-right"><Price value={r.weekday} currency={p.currency} /></td>
                    <td className="py-5 text-right"><Price value={r.weekend} currency={p.currency} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="mt-6 grid gap-4 md:hidden">
              {rows.map((r) => (
                <li key={r.name} data-reveal className="bg-sand p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    {name(r.name, r.slug)}
                    <span className="text-xs text-ink-soft">{r.duration}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{r.content}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-stone pt-3">
                    <div>
                      <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">{p.head.weekday}</dt>
                      <dd><Price value={r.weekday} currency={p.currency} /></dd>
                    </div>
                    <div>
                      <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">{p.head.weekend}</dt>
                      <dd><Price value={r.weekend} currency={p.currency} /></dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {/* 03: sezonske cijene */}
        <section>
          <SectionTitle {...p.sections.season} />
          <ul className="mt-6 grid gap-4 md:hidden">
            {seasonPrices.map((r) => (
              <li key={r.name} data-reveal className="bg-sand p-5">
                {name(r.name, r.slug)}
                {[
                  { label: p.head.winter, a: r.winterWeekday, b: r.winterWeekend },
                  { label: p.head.summer, a: r.summerWeekday, b: r.summerWeekend },
                ].map((row) => (
                  <dl key={row.label} className="mt-3 grid grid-cols-[4.5rem_1fr_1fr] items-baseline gap-3 border-t border-stone pt-3">
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-ink">{row.label}</dt>
                    <dd>
                      <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-ink-soft">{p.head.weekday}</span>
                      <Price value={row.a} currency={p.currency} />
                    </dd>
                    <dd>
                      <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-ink-soft">{p.head.weekend}</span>
                      <Price value={row.b} currency={p.currency} />
                    </dd>
                  </dl>
                ))}
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-2 hidden md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <td />
                  <th scope="colgroup" colSpan={2} className={`${th} border-b border-stone text-center`}>{p.head.winter}</th>
                  <th scope="colgroup" colSpan={2} className={`${th} border-b border-stone text-center`}>{p.head.summer}</th>
                </tr>
                <tr className="border-b border-stone">
                  <th scope="col" className={th}>{p.head.package}</th>
                  <th scope="col" className={`${th} text-right`}>{p.head.weekday}</th>
                  <th scope="col" className={`${th} text-right`}>{p.head.weekend}</th>
                  <th scope="col" className={`${th} text-right`}>{p.head.weekday}</th>
                  <th scope="col" className={`${th} text-right`}>{p.head.weekend}</th>
                </tr>
              </thead>
              <tbody>
                {seasonPrices.map((r) => (
                  <tr key={r.name} className="border-b border-stone/70">
                    <th scope="row" className="py-5 pr-4 text-left font-normal">{name(r.name, r.slug)}</th>
                    <td className="py-5 pr-4 text-right"><Price value={r.winterWeekday} currency={p.currency} /></td>
                    <td className="py-5 pr-4 text-right"><Price value={r.winterWeekend} currency={p.currency} /></td>
                    <td className="py-5 pr-4 text-right"><Price value={r.summerWeekday} currency={p.currency} /></td>
                    <td className="py-5 text-right"><Price value={r.summerWeekend} currency={p.currency} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 04: dodatne usluge */}
        <section>
          <SectionTitle {...p.sections.services} />
          <ul className="mt-2 grid gap-x-12 sm:grid-cols-2">
            {extraServices.map((s) => (
              <li key={s.name} data-reveal className="flex items-baseline justify-between gap-4 border-b border-stone/70 py-4">
                <span>
                  <span className="text-ink">{s.name}</span>
                  {s.note && <span className="ml-2 text-sm text-ink-soft">({s.note})</span>}
                </span>
                <Price value={s.price} currency={p.currency} from={s.from ? p.from : undefined} />
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-8 text-sm text-ink-soft">{p.note}</p>
        </section>

        <div data-reveal className="flex flex-wrap gap-3 border-t border-stone pt-10">
          <InquiryLink lang={lang} className="btn btn-primary">
            {p.cta}
          </InquiryLink>
          <WhatsAppButton lang={lang} />
          <ViberButton lang={lang} />
        </div>
      </div>
    </>
  );
}
