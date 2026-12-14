"use client";

import { useEffect, useState } from "react";
import { type Lang, ui } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";
import { ViberIcon, WhatsAppIcon } from "./Icons";
import { ViberLink } from "./ViberLink";

/**
 * Plutajuća dugmad za WhatsApp i Viber (desktop/tablet; na mobilnom su u donjoj traci).
 * Pojavljuje se tek kad se prođe hero, da ne prekriva kontrole slidera.
 */
export function WhatsAppFloat({ lang }: { lang: Lang }) {
  const t = ui[lang].wa;
  const v = ui[lang].viber;
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setShow(window.scrollY > window.innerHeight * 0.6));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const pill =
    "group flex items-center gap-3 rounded-full p-3.5 shadow-[0_14px_34px_-10px_rgb(29_43_33/0.55)] transition-colors duration-300";
  const label =
    "max-w-0 overflow-hidden whitespace-nowrap text-[0.74rem] font-semibold uppercase tracking-[0.14em] transition-[max-width,margin] duration-500 ease-[var(--ease-soft)] group-hover:mr-2 group-hover:max-w-[16rem] group-focus-visible:mr-2 group-focus-visible:max-w-[16rem]";

  return (
    <div
      data-wa-float
      inert={!show}
      aria-hidden={show ? undefined : true}
      className={`fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 transition-[opacity,translate] duration-500 ease-[var(--ease-soft)] md:flex ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ViberLink lang={lang} ariaLabel={v.float} className={`${pill} bg-viber text-white hover:bg-[#8576f5]`}>
        <ViberIcon className="h-7 w-7" />
        <span className={label}>{v.float}</span>
      </ViberLink>
      <a
        href={whatsappLink(t.msg(site.name))}
        target="_blank"
        rel="noopener"
        aria-label={t.float}
        className={`${pill} bg-wa text-pine-900 hover:bg-[#4be083]`}
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className={label}>{t.float}</span>
      </a>
    </div>
  );
}
