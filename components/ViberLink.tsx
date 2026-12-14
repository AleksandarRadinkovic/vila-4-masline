"use client";

import type { ReactNode } from "react";
import { type Lang, ui } from "@/lib/i18n";
import { site } from "@/lib/site";
import { showToast } from "./Toast";

/**
 * Link koji otvara Viber razgovor sa vilom.
 * Viber (za razliku od WhatsApp-a) ne prima tekst poruke u linku, pa se poruka prvo kopira
 * u clipboard (gost je samo zalijepi), a zatim se otvara razgovor.
 * Ako se Viber ne otvori (npr. nije instaliran na računaru), prikaže se broj.
 */
export function ViberLink({
  lang,
  pkg,
  message,
  className,
  ariaLabel,
  title,
  children,
}: {
  lang: Lang;
  /** Naziv paketa za poruku */
  pkg?: string;
  /** Gotova poruka (npr. iz forme); bez nje se koristi standardna poruka za rezervaciju */
  message?: () => string;
  className?: string;
  ariaLabel?: string;
  title?: string;
  children: ReactNode;
}) {
  const t = ui[lang];

  async function open() {
    const text = message ? message() : t.wa.msg(site.name, pkg);
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      /* clipboard nije dostupan — samo otvaramo Viber */
    }
    if (copied) showToast(t.viber.copied);

    let left = false;
    const onLeave = () => (left = true);
    window.addEventListener("blur", onLeave, { once: true });
    document.addEventListener("visibilitychange", onLeave, { once: true });
    window.location.href = site.phone.viber;
    window.setTimeout(() => {
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("visibilitychange", onLeave);
      if (!left && document.visibilityState === "visible") showToast(t.viber.notOpened(site.phone.display));
    }, 2000);
  }

  return (
    <a
      href={site.phone.viber}
      data-package={pkg}
      aria-label={ariaLabel}
      title={title}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        open();
      }}
    >
      {children}
    </a>
  );
}
