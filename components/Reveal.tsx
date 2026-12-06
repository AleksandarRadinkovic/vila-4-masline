"use client";

import { useEffect } from "react";

/**
 * Suptilno pojavljivanje elemenata sa [data-reveal] pri skrolu.
 * Jedan IntersectionObserver za cijelu stranicu (jeftinije od CSS scroll-timeline animacija).
 * Bez JavaScripta i uz "reduce motion" sadržaj je odmah vidljiv.
 */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    const vh = window.innerHeight;
    // Ono što je već na ekranu ostaje vidljivo (bez treptanja)
    for (const el of els) if (el.getBoundingClientRect().top < vh) el.classList.add("is-in");
    document.documentElement.classList.add("reveal-on");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    for (const el of els) if (!el.classList.contains("is-in")) io.observe(el);
    return () => io.disconnect();
  }, []);

  return null;
}
