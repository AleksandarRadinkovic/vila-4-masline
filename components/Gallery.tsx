"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { type Lang, ui } from "@/lib/i18n";
import type { SiteImage } from "@/lib/images";
import { ChevronIcon, CloseIcon } from "./Icons";

/* Raspored mozaika: neke slike zauzimaju dvije kolone/reda na većim ekranima */
const span = (i: number) =>
  ["md:col-span-2 md:row-span-2", "", "", "md:row-span-2", "", "md:col-span-2", "", ""][i % 8];

export function Gallery({ items, lang }: { items: SiteImage[]; lang: Lang }) {
  const t = ui[lang].gallery;
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialogRef.current?.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const current = index !== null ? items[index] : null;

  return (
    <>
      <ul className="grid auto-rows-[44vw] grid-cols-2 gap-2 sm:auto-rows-[30vw] md:auto-rows-[15vw] md:grid-cols-4 md:gap-3 xl:auto-rows-[12.5rem]">
        {items.map((img, i) => (
          <li key={img.src} className={span(i)} data-reveal="fade">
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block h-full w-full overflow-hidden bg-sand"
              aria-label={`${t.open}: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={span(i).includes("col-span-2") ? "(min-width: 768px) 50vw, 50vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.05]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-pine-900/95"
        aria-label={t.dialog}
      >
        {current && (
          <div
            className="relative flex h-full w-full items-center justify-center"
            onClick={(e) => e.target === e.currentTarget && close()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="relative h-[78vh] w-[94vw] md:w-[86vw]">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="94vw"
                className="gallery-photo object-contain"
              />
            </div>
            <p className="absolute bottom-6 left-0 right-0 px-16 text-center text-sm text-cream/80">
              {current.alt}
              <span className="ml-3 text-cream/50">
                {index! + 1} / {items.length}
              </span>
            </p>
            <button type="button" onClick={close} aria-label={t.close} className="absolute right-3 top-3 p-3 text-cream">
              <CloseIcon className="h-7 w-7" />
            </button>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.prev}
              className="absolute left-1 top-1/2 -translate-y-1/2 p-3 text-cream md:left-4"
            >
              <ChevronIcon className="h-8 w-8 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.next}
              className="absolute right-1 top-1/2 -translate-y-1/2 p-3 text-cream md:right-4"
            >
              <ChevronIcon className="h-8 w-8" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
