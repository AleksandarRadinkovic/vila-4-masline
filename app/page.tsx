import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { ArrowIcon, CourtIcon, GrillIcon, HouseIcon, PhoneIcon, PinIcon, PoolIcon, SpaIcon } from "@/components/Icons";
import { InquiryForm } from "@/components/InquiryForm";
import { InquiryLink } from "@/components/InquiryLink";
import { MapEmbed } from "@/components/MapEmbed";
import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  about,
  amenities,
  amenitiesIntro,
  galleryIntro,
  hero,
  inquiryIntro,
  locationIntro,
  occasions,
  occasionsIntro,
  packagesIntro,
} from "@/content/sr/home";
import { packages, specialServices } from "@/content/sr/packages";
import { amenityImages, gallery, images, serviceImages } from "@/lib/images";
import { mapsUrl, site } from "@/lib/site";

const amenityIcons = { spa: SpaIcon, pool: PoolIcon, bbq: GrillIcon, sports: CourtIcon, house: HouseIcon };

export default function HomePage() {
  return (
    <>
      <Reveal />
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-pine-900 text-cream">
        <Photo
          image={images.hero}
          sizes="100vw"
          preload
          position="62% 60%"
          className="absolute inset-0"
         
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(29_43_33/0.55)_0%,rgb(29_43_33/0.1)_35%,rgb(29_43_33/0.35)_60%,rgb(20_28_22/0.9)_100%)]"
        />
        <div className="container-x relative pb-28 pt-32 md:pb-24">
          <p className="eyebrow text-gold-soft">{hero.eyebrow}</p>
          <h1 className="h-display mt-5 max-w-4xl text-[2.6rem] sm:text-6xl lg:text-[5.2rem]">
            Vila 4 Masline <span className="text-gold-soft">&amp;</span> Spa
          </h1>
          <p className="h-display mt-4 text-2xl text-cream/90 md:text-3xl">{site.tagline}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg">{hero.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <InquiryLink className="btn btn-gold">{hero.primaryCta}</InquiryLink>
            <a href={site.phone.tel} className="btn btn-ghost-light">
              <PhoneIcon className="h-4 w-4" />
              {hero.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* O VILI */}
      <section id="o-vili" className="py-24 md:py-36">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={about.eyebrow} title={about.title} />
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} data-reveal className="mt-6 text-lg leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <dl data-reveal className="mt-10 grid grid-cols-3 gap-4 border-t border-stone pt-8">
              {about.pillars.map((p) => (
                <div key={p.title}>
                  <dt className="h-display text-2xl text-pine-800 md:text-3xl">{p.title}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative lg:col-span-7 lg:pl-8">
            <Photo
              image={images.summerHouse}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="aspect-[4/5] w-full sm:aspect-[5/4]"
            />
            <div data-reveal className="absolute -bottom-10 -left-2 w-[46%] border-[6px] border-cream shadow-xl sm:-left-6 lg:-left-10">
              <Photo image={images.oliveGarden} sizes="(min-width: 1024px) 25vw, 45vw" className="aspect-[4/5] w-full" />
            </div>
          </div>
        </div>
        <figure data-reveal className="container-x mt-28 text-center md:mt-36">
          <blockquote className="h-display mx-auto max-w-4xl text-3xl text-pine-800 md:text-5xl">
            „{about.quote}“
          </blockquote>
        </figure>
      </section>

      {/* SADRŽAJI */}
      <section id="sadrzaji" className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeading {...amenitiesIntro} />
          <div className="mt-14 grid gap-5 md:grid-cols-6">
            {amenities.map((a, i) => {
              const Icon = amenityIcons[a.key];
              const wide = i < 2;
              return (
                <article
                  key={a.key}
                  data-reveal
                  className={`group flex flex-col bg-cream ${wide ? "md:col-span-3" : "md:col-span-2"}`}
                >
                  <Photo
                    image={amenityImages[a.key]}
                    sizes={wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                    className={wide ? "aspect-[16/10]" : "aspect-[4/3]"}
                    imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.04]"
                  />
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <div className="flex items-center gap-3 text-gold">
                      <Icon className="h-7 w-7" />
                      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">{a.detail}</span>
                    </div>
                    <h3 className="h-display mt-4 text-3xl text-pine-800">{a.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink-soft">{a.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PAKETI */}
      <section id="paketi" className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading {...packagesIntro} />
            <p data-reveal className="max-w-xs text-sm leading-relaxed text-ink-soft md:text-right">
              Cijene i dostupne termine šaljemo na upit, prema paketu, datumu i broju gostiju.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
          </div>
        </div>
      </section>

      {/* POSEBNE USLUGE */}
      <section className="bg-pine-900 py-24 text-cream md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow={specialServices.title} title={specialServices.subtitle} text={specialServices.intro} tone="light" />
          <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-10">
            {specialServices.items.map((s) => (
              <article key={s.key} data-reveal>
                <Photo image={serviceImages[s.key]} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[3/2]" />
                <p className="eyebrow mt-7 text-gold-soft">{s.label}</p>
                <h3 className="h-display mt-2 text-3xl md:text-4xl">{s.name}</h3>
                {s.text.map((t) => (
                  <p key={t.slice(0, 20)} className="mt-4 leading-relaxed text-cream/75">
                    {t}
                  </p>
                ))}
                <InquiryLink slug={s.key} className="btn btn-ghost-light mt-7">
                  Dogovorite uslugu
                </InquiryLink>
              </article>
            ))}
          </div>
          <p data-reveal className="mt-14 border-t border-cream/10 pt-6 text-sm text-cream/70">
            {specialServices.note}
          </p>
        </div>
      </section>

      {/* PRILIKE */}
      <section id="prilike" className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading {...occasionsIntro} />
          <ul className="mt-14 grid border-t border-stone sm:grid-cols-2 lg:grid-cols-3">
            {occasions.map((o, i) => {
              const pkg = packages.find((p) => p.slug === o.packageSlug)!;
              return (
                <li key={o.title} data-reveal className="border-b border-stone py-8 sm:px-2 lg:px-6 lg:[&:nth-child(3n+1)]:pl-0">
                  <span className="text-xs font-semibold tracking-[0.2em] text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h-display mt-2 text-3xl text-pine-800">{o.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{o.text}</p>
                  <Link
                    href={`/paketi/${pkg.slug}`}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-pine-600"
                  >
                    {pkg.name} <ArrowIcon className="h-4 w-4" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* GALERIJA */}
      <section id="galerija" className="pb-24 md:pb-32">
        <div className="container-x">
          <SectionHeading {...galleryIntro} />
          <div className="mt-12">
            <Gallery items={gallery} />
          </div>
        </div>
      </section>

      {/* LOKACIJA */}
      <section id="lokacija" className="bg-sand">
        <div className="grid lg:grid-cols-2">
          <div className="px-5 py-24 md:px-10 md:py-32 lg:pl-[max(2.5rem,calc(50vw-38.5rem))] lg:pr-16">
            <SectionHeading {...locationIntro} />
            <ul data-reveal className="mt-10 space-y-4 text-ink">
              <li className="flex gap-3">
                <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>
                  {site.location.village}, {site.location.municipality}, {site.location.country}
                </span>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <a href={site.phone.tel} className="link-underline">
                  {site.phone.display}
                </a>
              </li>
            </ul>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <a href={mapsUrl} target="_blank" rel="noopener" className="btn btn-primary">
                Otvori u Google Maps
              </a>
              <InquiryLink className="btn btn-ghost">Pošaljite upit</InquiryLink>
            </div>
            <Photo image={images.aerialWide} sizes="(min-width: 1024px) 40vw, 100vw" className="mt-14 aspect-[16/9]" />
          </div>
          <MapEmbed title={`Mapa — ${site.name}, ${site.location.village}`} />
        </div>
      </section>

      {/* UPIT */}
      <section id="upit" className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading {...inquiryIntro} />
            <div data-reveal className="mt-10 space-y-3">
              <a href={site.phone.tel} className="h-display block text-4xl text-pine-800 hover:text-pine-600">
                {site.phone.display}
              </a>
              <p className="text-sm text-ink-soft">Pozovite ili pišite na Viber i WhatsApp.</p>
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <InquiryForm
              packageOptions={packages.map((p) => ({ value: p.slug, label: p.name }))}
              serviceOptions={specialServices.items.map((s) => ({ value: s.key, label: `${s.name} — ${s.label}` }))}
            />
          </div>
        </div>
      </section>
    </>
  );
}
