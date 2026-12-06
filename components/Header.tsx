"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { logo } from "@/lib/images";
import { site } from "@/lib/site";
import { CloseIcon, PhoneIcon } from "./Icons";

const nav = [
  { href: "/#o-vili", label: "O vili" },
  { href: "/#sadrzaji", label: "Sadržaji" },
  { href: "/#paketi", label: "Paketi" },
  { href: "/#prilike", label: "Prilike" },
  { href: "/#galerija", label: "Galerija" },
  { href: "/#lokacija", label: "Lokacija" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        solid ? "bg-cream text-ink shadow-[0_1px_0_rgb(0_0_0/0.06)]" : "text-cream"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" aria-label={`${site.name} — naslovna`} className="relative block h-9 w-[204px] md:h-11 md:w-[249px]">
          <Image
            src={solid ? logo.horizontal.src : logo.horizontalLight.src}
            alt={site.name}
            fill
            unoptimized
            preload
            sizes="250px"
            className="object-contain object-left"
          />
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.78rem] font-semibold uppercase tracking-[0.18em]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline pb-1">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phone.tel}
            className={`hidden items-center gap-2 text-sm font-semibold tracking-wide md:flex ${solid ? "text-pine-800" : ""}`}
          >
            <PhoneIcon className="h-4 w-4" />
            {site.phone.display}
          </a>
          <Link href="/#upit" className={`btn hidden min-h-0 py-2.5 sm:inline-flex ${solid ? "btn-primary" : "btn-ghost-light"}`}>
            Upit
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobilni-meni"
            aria-label={open ? "Zatvori meni" : "Otvori meni"}
            className="relative z-10 -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            {open ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <span className="flex w-6 flex-col gap-[7px]" aria-hidden>
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobilni meni */}
      <div
        id="mobilni-meni"
        hidden={!open}
        className="fixed inset-0 -z-10 bg-pine-900 text-cream lg:hidden"
      >
        <nav aria-label="Mobilna navigacija" className="container-x flex h-full flex-col justify-center pb-24 pt-24">
          <ul className="space-y-5">
            {[...nav, { href: "/#upit", label: "Pošaljite upit" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="h-display block text-4xl text-cream/95 transition-colors hover:text-gold-soft"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 border-t border-cream/15 pt-8 text-sm text-cream/75">
            <a href={site.phone.tel} className="block text-lg text-cream">
              {site.phone.display}
            </a>
            <p className="mt-1">
              {site.location.village}, {site.location.municipality} · {site.location.distance}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
