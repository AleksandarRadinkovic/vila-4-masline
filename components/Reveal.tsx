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
    // Kaskada: susjedni [data-reveal] elementi (npr. kartice u mreži) kreću jedan za drugim
    for (const el of els) {
      const siblings = Array.from(el.parentElement?.children ?? []).filter((c) => c.hasAttribute("data-reveal"));
      const i = siblings.indexOf(el);
      if (i > 0) el.style.setProperty("--stagger", `${Math.min(i % 6, 5) * 90}ms`);
    }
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
