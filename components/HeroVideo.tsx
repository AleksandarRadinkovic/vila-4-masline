"use client";

import { getImageProps } from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

/** Uspravni telefon dobija uspravni video; sve ostalo (desktop, tablet, položen telefon) 16:9. */
const MOBILE_MQ = "(orientation: portrait) and (max-width: 767px)";

const VIDEO = { desktop: "/video/hero-desktop.mp4", mobile: "/video/hero-mobile.mp4" };

/** ms poslije `load` prije pokretanja videa */
const START_DELAY = 2500;

/**
 * Da li uopšte preuzimati video. Bez videa (ostaje samo poster) kad gost traži manje animacija,
 * ima uključenu uštedu podataka ili je na sporoj (2G) vezi.
 */
function videoAllowed() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (c?.saveData) return false;
  if (c?.effectiveType === "2g" || c?.effectiveType === "slow-2g") return false;
  return true;
}

/**
 * Hero sa videom u pozadini.
 * - Poster (prvi kadar, .webp) je obična slika u HTML-u sa fetchPriority="high" → on je LCP.
 * - Video se dodaje tek poslije `load` događaja, pa ne usporava prvi prikaz; pretopi se preko postera kad krene.
 * - Verzija se bira preko matchMedia (radi i u starijim browserima koji ignorišu `media` na <source> za video).
 * - Pauzira se kad hero nije na ekranu ili je tab sakriven; dugme za pauzu (WCAG 2.2.2).
 */
export function HeroVideo({
  alt,
  labels,
  scrollTo,
  children,
}: {
  alt: string;
  labels: { pause: string; play: string; scroll: string };
  /** id sekcije ispod hero-a za indikator skrola */
  scrollTo: string;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  // Video tek kad je stranica učitana i interaktivna: poslije `load`, kratke pauze i kad je glavni thread slobodan.
  // Poster je isti kao prvi kadar, pa gost ne primijeti čekanje, a hidratacija i prvi klikovi ostaju brzi.
  useEffect(() => {
    if (!videoAllowed()) return;
    let t = 0;
    let idle = 0;
    const pick = () => setSrc(window.matchMedia(MOBILE_MQ).matches ? VIDEO.mobile : VIDEO.desktop);
    const start = () => {
      t = window.setTimeout(() => {
        if ("requestIdleCallback" in window) idle = window.requestIdleCallback(pick, { timeout: 2000 });
        else pick();
      }, START_DELAY);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.clearTimeout(t);
      if (idle) window.cancelIdleCallback(idle);
      window.removeEventListener("load", start);
    };
  }, []);

  // Pušta se samo dok je hero vidljiv i tab aktivan (štedi bateriju i procesor)
  useEffect(() => {
    const v = videoRef.current;
    const section = sectionRef.current;
    if (!src || !v || !section) return;
    v.muted = true; // za autoplay mora biti utišan i kao property, ne samo atribut
    let inView = true;
    const sync = () => {
      if (inView && !document.hidden && !userPausedRef.current) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [src]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    const pause = !userPausedRef.current;
    userPausedRef.current = pause;
    setUserPaused(pause);
    if (pause) v.pause();
    else v.play().catch(() => {});
  };

  // Poster: uspravni za telefon, 16:9 za ostalo (art direction preko <picture>)
  const common = { alt, fill: true, unoptimized: true, sizes: "100vw" } as const;
  const { props: mobile } = getImageProps({ ...common, src: "/video/hero-mobile-poster.webp" });
  const { props: desktop } = getImageProps({ ...common, src: "/video/hero-desktop-poster.webp", fetchPriority: "high", loading: "eager" });

  return (
    <section ref={sectionRef} className="relative flex min-h-[100svh] items-end overflow-hidden bg-pine-900 text-cream">
      <picture>
        <source media={MOBILE_MQ} srcSet={mobile.srcSet ?? mobile.src} />
        <img {...desktop} alt={alt} className="object-cover" />
      </picture>

      {src && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}

      {/* Tamni preliv za čitljiv tekst (snimak je svijetao — bijela fasada); na desktopu i s lijeve strane, iza naslova */}
      <div
        aria-hidden
        className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgb(29_43_33/0.55)_0%,rgb(29_43_33/0.15)_30%,rgb(29_43_33/0.5)_58%,rgb(20_28_22/0.92)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 z-10 hidden bg-[linear-gradient(90deg,rgb(20_28_22/0.55)_0%,rgb(20_28_22/0.2)_50%,transparent_75%)] md:block"
      />

      <div className="relative z-20 w-full [text-shadow:0_1px_20px_rgb(20_28_22/0.45)]">{children}</div>

      {/* Diskretan indikator za skrol (desktop) */}
      <a
        href={`#${scrollTo}`}
        aria-label={labels.scroll}
        className="hero-in absolute bottom-8 left-1/2 z-20 hidden h-14 w-8 -translate-x-1/2 justify-center rounded-full border border-cream/40 pt-2 md:flex"
        style={{ "--d": "1200ms" } as CSSProperties}
      >
        <span className="scroll-dot block h-2 w-1 rounded-full bg-cream" />
      </a>

      {src && (
        <button
          type="button"
          onClick={toggle}
          aria-label={userPaused ? labels.play : labels.pause}
          className="absolute bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-pine-900/50 text-cream/85 ring-1 ring-cream/30 transition-colors hover:bg-pine-900/70 hover:text-cream md:bottom-8 md:right-8"
        >
          {userPaused ? (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
              <path d="M4.5 2.5v11l9-5.5z" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
              <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" />
            </svg>
          )}
        </button>
      )}
    </section>
  );
}
