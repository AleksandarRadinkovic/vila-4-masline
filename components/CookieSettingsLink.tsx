"use client";

import { CONSENT_OPEN_EVENT, GA_ENABLED } from "@/lib/analytics";

const open = () => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));

/**
 * Ponovo otvara baner za kolačiće (promjena saglasnosti u bilo kom trenutku).
 * "footer" — mali link u dnu stranice; "button" — dugme na stranici privatnosti.
 */
export function CookieSettingsLink({ label, variant = "footer" }: { label: string; variant?: "footer" | "button" }) {
  if (!GA_ENABLED) return null;
  if (variant === "button")
    return (
      <button type="button" onClick={open} className="btn btn-ghost">
        {label}
      </button>
    );
  return (
    <>
      <span className="mx-2 text-cream/30">·</span>
      <button type="button" onClick={open} className="underline-offset-4 hover:text-cream hover:underline">
        {label}
      </button>
    </>
  );
}
