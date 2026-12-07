"use client";

import { useEffect, useState } from "react";
import { type Lang, ui } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

/**
 * Plutajuće WhatsApp dugme (desktop/tablet; na mobilnom je WhatsApp u donjoj traci).
 * Pojavljuje se tek kad se prođe hero, da ne prekriva kontrole slidera.
 */
export function WhatsAppFloat({ lang }: { lang: Lang }) {
  const t = ui[lang].wa;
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

  return (
    <a
      href={whatsappLink(t.msg(site.name))}
      target="_blank"
      rel="noopener"
      aria-label={t.float}
      data-wa-float
      tabIndex={show ? undefined : -1}
      aria-hidden={show ? undefined : true}
      className={`group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-[#25d366] p-3.5 text-pine-900 shadow-[0_14px_34px_-10px_rgb(29_43_33/0.55)] transition-[opacity,translate,background-color] duration-500 ease-[var(--ease-soft)] hover:bg-[#4be083] md:flex ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[0.74rem] font-semibold uppercase tracking-[0.14em] transition-[max-width,margin] duration-500 ease-[var(--ease-soft)] group-hover:mr-2 group-hover:max-w-[16rem] group-focus-visible:mr-2 group-focus-visible:max-w-[16rem]">
        {t.float}
      </span>
    </a>
  );
}
