"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { type Lang, ui } from "@/lib/i18n";
import type { SiteImage } from "@/lib/images";
import { ChevronIcon, CloseIcon } from "./Icons";

export type Room = { name: string; bed: string; features: string[] };

/**
 * Spavaće sobe: svaka soba je kartica sa nazivom (Spavaća soba 1–4), glavnom fotografijom i dvije manje.
 * Klik na bilo koju fotografiju otvara pregled svih fotografija soba, sa nazivom sobe u natpisu.
 */
export function Rooms({ rooms, photos, lang }: { rooms: Room[]; photos: SiteImage[][]; lang: Lang }) {
  const t = ui[lang].gallery;
  const all = rooms.flatMap((room, r) => (photos[r] ?? []).map((image) => ({ image, room: room.name })));
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + all.length) % all.length)), [all.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialogRef.current?.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const current = index !== null ? all[index] : null;
  /** Indeks prve fotografije svake sobe u zajedničkom pregledu */
  const starts = rooms.map((_, r) => photos.slice(0, r).reduce((n, list) => n + list.length, 0));

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {rooms.map((room, r) => {
          const imgs = photos[r] ?? [];
          const start = starts[r];
          return (
            <article key={room.name} data-reveal className="bg-sand">
              <div className="grid grid-cols-2 gap-1.5">
                {imgs.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => open(start + i)}
                    aria-label={`${t.open}: ${room.name} — ${img.alt}`}
                    className={`group relative block overflow-hidden bg-sand ${i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-[3/2]"}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes={i === 0 ? "(min-width: 768px) 45vw, 100vw" : "(min-width: 768px) 22vw, 50vw"}
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.05]"
                    />
                    {i === 0 && (
                      <span className="absolute left-3 top-3 bg-pine-900/85 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream">
                        {room.name}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <div className="p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="h-display text-3xl text-pine-800">{room.name}</h3>
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-ink">{room.bed}</span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {room.features.map((f) => (
                    <li key={f} className="border border-stone px-3 py-1.5 text-sm text-ink-soft">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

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
              <Image key={current.image.src} src={current.image.src} alt={current.image.alt} fill sizes="94vw" className="gallery-photo object-contain" />
            </div>
            <p className="absolute bottom-6 left-0 right-0 px-16 text-center text-sm text-cream/80">
              <span className="mr-3 font-semibold uppercase tracking-[0.16em] text-gold-soft">{current.room}</span>
              {current.image.alt.replace(/^[^—]+—\s*/, "")}
              <span className="ml-3 text-cream/50">
                {index! + 1} / {all.length}
              </span>
            </p>
            <button type="button" onClick={close} aria-label={t.close} className="absolute right-3 top-3 p-3 text-cream">
              <CloseIcon className="h-7 w-7" />
            </button>
            <button type="button" onClick={() => go(-1)} aria-label={t.prev} className="absolute left-1 top-1/2 -translate-y-1/2 p-3 text-cream md:left-4">
              <ChevronIcon className="h-8 w-8 rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.next} className="absolute right-1 top-1/2 -translate-y-1/2 p-3 text-cream md:right-4">
              <ChevronIcon className="h-8 w-8" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
