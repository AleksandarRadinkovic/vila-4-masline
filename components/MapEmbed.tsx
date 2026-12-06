"use client";

import { useEffect, useRef, useState } from "react";
import { mapsEmbedUrl } from "@/lib/site";

/** Google Maps se učitava tek kad je mapa blizu ekrana (ne opterećuje prvi prikaz). */
export function MapEmbed({ title, loadingText }: { title: string; loadingText: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-full min-h-[22rem] w-full bg-sand">
      {show ? (
        <iframe
          src={mapsEmbedUrl}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-ink-soft">{loadingText}</div>
      )}
    </div>
  );
}
