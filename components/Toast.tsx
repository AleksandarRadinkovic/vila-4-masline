"use client";

import { useEffect, useState } from "react";

const EVENT = "v4m:toast";

/** Kratko obavještenje na dnu ekrana (npr. "Poruka je kopirana"). Poziva se sa `showToast(tekst)`. */
export function showToast(text: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: text }));
}

export function Toast() {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    let t = 0;
    const on = (e: Event) => {
      setText((e as CustomEvent<string>).detail);
      window.clearTimeout(t);
      t = window.setTimeout(() => setText(null), 6000);
    };
    window.addEventListener(EVENT, on);
    return () => {
      window.removeEventListener(EVENT, on);
      window.clearTimeout(t);
    };
  }, []);
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[60] flex justify-center px-4 transition-[opacity,translate] duration-300 md:bottom-8 ${
        text ? "opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {text && <p className="max-w-md rounded-full bg-pine-900 px-5 py-3 text-center text-sm text-cream shadow-xl">{text}</p>}
    </div>
  );
}
