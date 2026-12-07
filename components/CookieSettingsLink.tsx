"use client";

import { CONSENT_OPEN_EVENT, GA_ENABLED } from "@/lib/analytics";

/** Footer: ponovo otvara baner za kolačiće (promjena saglasnosti u bilo kom trenutku). */
export function CookieSettingsLink({ label }: { label: string }) {
  if (!GA_ENABLED) return null;
  return (
    <>
      <span className="mx-2 text-cream/30">·</span>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
        className="underline-offset-4 hover:text-cream hover:underline"
      >
        {label}
      </button>
    </>
  );
}
