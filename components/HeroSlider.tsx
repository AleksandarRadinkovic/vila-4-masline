"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import type { SiteImage } from "@/lib/images";

export type HeroSlide = { image: SiteImage; label: string; position?: string };

const DURATION = 7000; // ms po slajdu (mora odgovarati CSS animaciji trake napretka)

/**
 * Hero sa fotografijama koje se smjenjuju (crossfade + blagi "Ken Burns" zum).
 * Prva slika se učitava odmah (LCP); ostale tek kad se stranica učita, da ne usporavaju prvi prikaz.
 * Tajmer je CSS animacija trake napretka — pauza je samo pauziranje animacije.
 * Uz "reduce motion" traka nema animaciju, pa nema ni automatske smjene (samo ručno).
 */
export function HeroSlider({
  slides,
  labels,
  children,
}: {
  slides: HeroSlide[];
  labels: { pause: string; play: string; slide: string };
  children: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  // Ostale slike učitaj tek kad je stranica spremna (ne takmiče se sa prvom slikom)
  useEffect(() => {
    let t = 0;
    const start = () => {
      t = window.setTimeout(() => setMounted(true), 800);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", start);
    };
  }, []);

  const go = (i: number) => {
    const n = (i + slides.length) % slides.length;
    if (n === active) return;
    setMounted(true);
    setPrev(active);
    setActive(n);
  };

  return (
    <section
      aria-roledescription="carousel"
      className="hero-slider relative flex min-h-[100svh] items-end overflow-hidden bg-pine-900 text-cream"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((s, i) => {
        if (i > 0 && !mounted) return null;
        const state = i === active ? "active" : i === prev ? "prev" : "idle";
        return (
          <div key={s.image.src} className="hero-slide absolute inset-0" data-state={state} aria-hidden={i !== active}>
            <Image
              src={s.image.src}
              alt={i === active ? s.image.alt : ""}
              fill
              sizes="100vw"
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "low"}
              loading="eager"
              className={`object-cover ${i === 0 ? "hero-zoom" : ""}`}
              style={s.position ? { objectPosition: s.position } : undefined}
            />
          </div>
        );
      })}
      <div
        aria-hidden
        className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgb(29_43_33/0.55)_0%,rgb(29_43_33/0.1)_35%,rgb(29_43_33/0.35)_60%,rgb(20_28_22/0.9)_100%)]"
      />

      <div className="relative z-20 w-full">{children}</div>

      {/* Kontrole: naziv prostora, trake napretka, pauza */}
      <div
        className="hero-in absolute bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-0 right-0 z-20 md:bottom-10"
        style={{ "--d": "1100ms" } as CSSProperties}
      >
        <div className="container-x flex items-end justify-end gap-5">
          <p aria-live="polite" className="mr-auto hidden min-w-0 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cream/80 md:block">
            <span className="text-gold-soft">{String(active + 1).padStart(2, "0")}</span>
            <span className="mx-2 text-cream/40">/</span>
            {String(slides.length).padStart(2, "0")}
            <span key={active} className="hero-caption ml-4 inline-block">
              {slides[active].label}
            </span>
          </p>
          <div className="flex items-center gap-2" data-paused={paused || undefined}>
            {slides.map((s, i) => (
              <button
                key={s.image.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`${labels.slide} ${i + 1}: ${s.label}`}
                aria-current={i === active ? "true" : undefined}
                className="group flex h-8 items-center"
              >
                <span className="relative block h-[2px] w-7 overflow-hidden rounded-full bg-cream/30 transition-[width] duration-500 group-hover:bg-cream/50 md:w-10">
                  {i === active && (
                    <span
                      key={active}
                      className="hero-progress absolute inset-0 origin-left bg-gold-soft"
                      style={{ animationDuration: `${DURATION}ms` }}
                      onAnimationEnd={() => go(active + 1)}
                    />
                  )}
                  {i < active && <span className="absolute inset-0 bg-cream/70" />}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? labels.play : labels.pause}
            className="-mr-2 flex h-8 w-8 items-center motion-reduce:hidden justify-center rounded-full text-cream/80 transition-colors hover:text-cream"
          >
            {paused ? (
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                <path d="M4 2.5v11l9-5.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
