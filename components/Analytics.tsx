"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  CONSENT_EVENT,
  CONSENT_OPEN_EVENT,
  type Consent,
  GA_ENABLED,
  GA_ID,
  readConsent,
  saveConsent,
  track,
} from "@/lib/analytics";
import { type Lang, langFromPath, privacyHref } from "@/lib/i18n";

const subscribe = (cb: () => void) => {
  window.addEventListener(CONSENT_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};

const texts = {
  sr: {
    title: "Kolačići",
    text: "Koristimo Google Analytics da vidimo kako se sajt koristi i da ga poboljšamo. Analitika se uključuje samo uz vašu saglasnost.",
    accept: "Prihvatam",
    decline: "Odbijam",
    more: "Više o kolačićima",
  },
  en: {
    title: "Cookies",
    text: "We use Google Analytics to understand how the site is used and to improve it. Analytics is only enabled with your consent.",
    accept: "Accept",
    decline: "Decline",
    more: "More about cookies",
  },
  de: {
    title: "Cookies",
    text: "Wir verwenden Google Analytics, um zu verstehen, wie die Website genutzt wird, und um sie zu verbessern. Die Analyse wird nur mit Ihrer Einwilligung aktiviert.",
    accept: "Akzeptieren",
    decline: "Ablehnen",
    more: "Mehr über Cookies",
  },
} satisfies Record<Lang, Record<string, string>>;

/** Gdje je kliknut link (za izvještaje: header, mobilna traka, forma…). */
function linkLocation(a: Element) {
  if (a.closest("header")) return "header";
  if (a.closest(".mobile-bar")) return "mobile_bar";
  if (a.closest("footer")) return "footer";
  if (a.closest("form")) return "inquiry_form";
  if (a.closest("[data-wa-float]")) return "floating_button";
  return a.closest("section[id]")?.id || "page";
}

/** GA4 sa Consent Mode v2: baner za pristanak, učitavanje gtag.js tek nakon "Prihvatam", klik-eventi. */
export function Analytics() {
  const consent = useSyncExternalStore<Consent | "unknown">(subscribe, readConsent, () => "unknown");
  const [reopened, setReopened] = useState(false);
  const pathname = usePathname() || "/";
  const lang = langFromPath(pathname);
  const t = texts[lang];

  // Klikovi na telefon, Viber i WhatsApp (jedan osluškivač za cijeli sajt)
  useEffect(() => {
    if (!GA_ENABLED || consent !== "granted") return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const name = href.startsWith("tel:")
        ? "phone_click"
        : href.startsWith("viber:")
          ? "viber_click"
          : href.includes("wa.me/")
            ? "whatsapp_click"
            : null;
      if (!name) return;
      track(name, {
        link_location: linkLocation(a),
        package_name: (a as HTMLElement).dataset.package,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [consent]);

  // Footer link "Kolačići" ponovo otvara baner
  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  if (!GA_ENABLED) return null;
  const showBanner = consent === null || reopened;

  const choose = (v: "granted" | "denied") => {
    saveConsent(v);
    setReopened(false);
  };

  return (
    <>
      {consent === "granted" && <GoogleAnalytics gaId={GA_ID} />}
      {showBanner && (
        <div
          role="region"
          aria-label={t.title}
          className="cookie-banner fixed inset-x-3 bottom-[calc(4.6rem+env(safe-area-inset-bottom))] z-[45] mx-auto max-w-xl rounded-[3px] bg-pine-900 p-5 text-cream shadow-[0_20px_50px_-15px_rgb(0_0_0/0.5)] ring-1 ring-cream/10 md:bottom-6 md:left-6 md:right-auto md:mx-0 md:p-6"
        >
          <p className="eyebrow text-gold-soft">{t.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-cream/80">
            {t.text}{" "}
            <Link
              href={`${privacyHref(lang)}#kolacici`}
              className="whitespace-nowrap text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
            >
              {t.more}
            </Link>
          </p>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => choose("granted")} className="btn btn-gold min-h-0 flex-1 py-2.5">
              {t.accept}
            </button>
            <button type="button" onClick={() => choose("denied")} className="btn btn-ghost-light min-h-0 flex-1 py-2.5">
              {t.decline}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
