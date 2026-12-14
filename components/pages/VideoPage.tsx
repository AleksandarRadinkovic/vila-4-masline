import { InquiryLink } from "@/components/InquiryLink";
import { Reveal } from "@/components/Reveal";
import { ViberButton } from "@/components/ViberButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { homeHref, type Lang, ui, videoHref } from "@/lib/i18n";
import { film } from "@/lib/images";
import { breadcrumbJsonLd, JsonLdScript } from "@/lib/jsonld";

/**
 * Cijeli film o vili (uspravni dron snimak, sa zvukom), sa kontrolama: gost ga sam pušta.
 * Ništa se ne preuzima dok se ne pritisne play (preload="none"), osim postera.
 */
export function VideoPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <>
      <Reveal />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: t.home, path: homeHref(lang) },
          { name: t.video.eyebrow, path: videoHref(lang) },
        ])}
      />
      <section className="bg-pine-900 pb-20 pt-28 text-cream md:pb-28 md:pt-36">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="hero-in eyebrow text-gold-soft">{t.video.eyebrow}</p>
            <h1 className="hero-in h-display mt-4 text-4xl md:text-5xl lg:text-[3.4rem]">{t.video.title}</h1>
            <p className="hero-in mt-5 max-w-md text-base leading-relaxed text-cream/75 md:text-lg">{t.video.lead}</p>
            <div className="hero-in mt-9 flex flex-wrap gap-3">
              <InquiryLink lang={lang} className="btn btn-gold btn-shine">
                {t.sendInquiry}
              </InquiryLink>
              <WhatsAppButton lang={lang} variant="ghost-light" />
              <ViberButton lang={lang} variant="ghost-light" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="mx-auto w-full max-w-[min(26rem,calc(80svh*9/16))] overflow-hidden bg-black shadow-2xl">
              <video
                controls
                playsInline
                preload="none"
                poster={film.poster}
                width={film.width}
                height={film.height}
                aria-label={t.video.label}
                className="block aspect-[9/16] h-auto w-full"
              >
                <source src={film.src} type="video/mp4" />
                {t.video.fallback}{" "}
                <a href={film.src} className="underline">
                  {t.video.download}
                </a>
              </video>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
