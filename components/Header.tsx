"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { homeHref, type Lang, langMeta, langs, navHref, sectionHref, switchLangPath, ui } from "@/lib/i18n";
import { logo } from "@/lib/images";
import { mapsUrl, site, whatsappLink } from "@/lib/site";
import { PhoneIcon, PinIcon, ViberIcon, WhatsAppIcon } from "./Icons";
import { ViberLink } from "./ViberLink";

/** Prekidač jezika: SR / EN / DE — vodi na istu stranicu na drugom jeziku. */
function LangSwitch({ lang, className = "", onNavigate }: { lang: Lang; className?: string; onNavigate?: () => void }) {
  const pathname = usePathname() || "/";
  return (
    <div role="group" aria-label={ui[lang].langLabel} className={`flex items-center gap-1 ${className}`}>
      {langs.map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            href={switchLangPath(pathname, l)}
            hrefLang={langMeta[l].hreflang}
            lang={langMeta[l].html}
            title={langMeta[l].name}
            aria-current={active ? "true" : undefined}
            onClick={onNavigate}
            className={`rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
              active ? "bg-current/15" : "opacity-60 hover:opacity-100"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Puna pozadina nakon skrola (meni je uvijek vidljiv)
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty("--scroll", String(max > 0 ? Math.min(1, y / max) : 0));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.classList.remove("menu-open");
    };
  }, [open]);

  // Zaključavanje skrola se skida odmah (prije navigacije), da bi Next mogao skrolovati na vrh nove stranice
  const close = () => {
    document.documentElement.classList.remove("menu-open");
    setOpen(false);
  };
  const solid = scrolled && !open;
  const nav = t.nav.map((n) => ({ href: navHref(lang, n), label: n.label }));

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-[var(--ease-soft)] ${
        solid ? "text-ink" : "text-cream"
      }`}
    >
      {/* Pozadina je poseban sloj koji se samo pretapa (neprovidna, da sadržaj ispod ne prosijava kroz logo) */}
      <span
        aria-hidden
        className={`absolute inset-0 bg-cream shadow-[0_1px_0_rgb(0_0_0/0.06),0_8px_24px_-12px_rgb(29_43_33/0.18)] transition-opacity duration-500 ${
          solid ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className={`container-x relative flex h-16 items-center justify-between gap-6 transition-[height] duration-500 ease-[var(--ease-soft)] ${solid ? "md:h-[4.25rem]" : "md:h-20"}`}>
        <Link
          href={homeHref(lang)}
          onClick={close}
          aria-label={`${site.name} — ${t.homeAria}`}
          className="relative z-10 block h-9 w-[190px] sm:w-[204px] md:h-11 md:w-[249px]"
        >
          {/* Obje verzije loga se učitaju odmah i samo se pretapaju — zamjena src-a bi na sporoj
              mreži ostavila prazno mjesto dok se druga slika ne preuzme */}
          <Image
            src={logo.horizontalLight.src}
            alt={site.name}
            fill
            unoptimized
            preload
            sizes="250px"
            className={`object-contain object-left transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src={logo.horizontal.src}
            alt=""
            aria-hidden
            fill
            unoptimized
            loading="eager"
            sizes="250px"
            className={`object-contain object-left transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`}
          />
        </Link>

        <nav aria-label={t.navMain} className="hidden lg:block">
          <ul className="flex items-center gap-[1.1rem] whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.14em] xl:gap-6 xl:text-[0.74rem] xl:tracking-[0.16em]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline pb-1">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LangSwitch lang={lang} className="hidden lg:flex" />
          <a
            href={site.phone.tel}
            className={`hidden items-center gap-2 whitespace-nowrap text-sm font-semibold tracking-wide 2xl:flex ${solid ? "text-pine-800" : ""}`}
          >
            <PhoneIcon className="h-4 w-4" />
            {site.phone.display}
          </a>
          <Link
            href={sectionHref(lang, "upit")}
            onClick={close}
            className={`btn hidden min-h-0 py-2.5 sm:inline-flex ${solid ? "btn-primary" : "btn-ghost-light"}`}
          >
            {t.inquiry}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobilni-meni"
            aria-label={open ? t.closeMenu : t.openMenu}
            className="burger relative z-10 -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            data-open={open || undefined}
          >
            <span aria-hidden className="relative block h-3 w-6">
              <span className="burger-line top-0" />
              <span className="burger-line bottom-0" />
            </span>
          </button>
        </div>
      </div>

      {/* Linija napretka skrola */}
      <span
        aria-hidden
        className={`scroll-progress absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gold transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`}
      />

      {/* Mobilni meni */}
      <div
        id="mobilni-meni"
        className="mobile-menu fixed inset-0 -z-10 flex flex-col bg-pine-900 text-cream lg:hidden"
        data-open={open || undefined}
        inert={!open}
        aria-hidden={!open}
      >
        <div aria-hidden className="mobile-menu-glow pointer-events-none absolute inset-0" />
        <nav
          aria-label={t.navMobile}
          className="container-x relative flex flex-1 flex-col overflow-y-auto pb-[calc(2rem+env(safe-area-inset-bottom))] pt-24"
        >
          <ul className="my-auto">
            {[...nav, { href: sectionHref(lang, "upit"), label: t.sendInquiry }].map((item, i) => (
              <li key={item.href} className="menu-item border-b border-cream/10" style={{ "--i": i } as CSSProperties}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="group flex items-baseline gap-4 py-3.5 text-cream/95 transition-colors active:text-gold-soft"
                >
                  <span className="w-6 text-[0.65rem] font-semibold tracking-[0.2em] text-gold-soft/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-display text-[2.1rem] leading-none transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-x-2 sm:text-5xl">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="menu-item mt-10" style={{ "--i": nav.length + 1 } as CSSProperties}>
            <div className="grid grid-cols-3 gap-2">
              <a href={site.phone.tel} className="menu-chip">
                <PhoneIcon className="h-5 w-5 text-gold-soft" />
                {t.call}
              </a>
              <ViberLink lang={lang} className="menu-chip">
                <ViberIcon className="h-5 w-5 text-viber-soft" />
                Viber
              </ViberLink>
              <a href={whatsappLink(t.wa.msg(site.name))} target="_blank" rel="noopener" className="menu-chip">
                <WhatsAppIcon className="h-5 w-5 text-wa" />
                WhatsApp
              </a>
            </div>
            <div className="mt-6 flex items-center justify-between gap-4 text-sm text-cream/70">
              <a href={mapsUrl} target="_blank" rel="noopener" className="flex items-center gap-2">
                <PinIcon className="h-4 w-4 shrink-0 text-gold-soft" />
                {site.location.village}, {site.location.municipality}
              </a>
              <LangSwitch lang={lang} onNavigate={close} className="text-cream" />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
