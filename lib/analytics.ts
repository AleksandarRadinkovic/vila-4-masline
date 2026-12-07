/**
 * Google Analytics 4 + Consent Mode v2.
 *
 * - Measurement ID je u NEXT_PUBLIC_GA_ID (na Vercelu postavljen samo za Production),
 *   a GA radi samo u produkcijskom build-u → preview i lokalni razvoj se ne mjere.
 * - Podrazumijevano je sve "denied" (inline skripta u root layoutu, prije bilo čega).
 * - gtag.js se učitava tek kad gost klikne "Prihvatam"; izbor se pamti u localStorage.
 * - Konverzije (u GA4 ih označiti kao "Key events"): phone_click, viber_click, whatsapp_click, generate_lead.
 */

export const GA_ID = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();
export const GA_ENABLED = GA_ID !== "" && process.env.NODE_ENV === "production";

export const CONSENT_KEY = "v4m-consent";
export const CONSENT_EVENT = "v4m:consent";
export const CONSENT_OPEN_EVENT = "v4m:consent-open";
export type Consent = "granted" | "denied" | null;

/** Izvršava se odmah u <body>, prije hidratacije: Consent Mode v2 default = denied. */
export const consentDefaultsScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem('${CONSENT_KEY}')==='granted')gtag('consent','update',{analytics_storage:'granted'})}catch(e){}`;

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
  }
}

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: Exclude<Consent, null>) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* privatni režim — izbor važi samo za ovu posjetu */
  }
  window.gtag?.("consent", "update", { analytics_storage: value });
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Šalje event samo ako je GA uključen i gost je pristao. */
export function track(name: string, params: Record<string, string | undefined> = {}) {
  if (!GA_ENABLED || readConsent() !== "granted" || typeof window.gtag !== "function") return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v));
  window.gtag("event", name, clean);
}
