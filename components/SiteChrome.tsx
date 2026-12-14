import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { langMeta, ui } from "@/lib/i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HtmlLang } from "./HtmlLang";
import { MobileBar } from "./MobileBar";
import { Toast } from "./Toast";
import { WhatsAppFloat } from "./WhatsAppFloat";

/** Header + footer + mobilna traka za jedan jezik. */
export function SiteChrome({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <>
      <HtmlLang lang={langMeta[lang].html} />
      <a
        href="#sadrzaj"
        className="sr-only z-[60] bg-pine-900 px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {ui[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="sadrzaj" className="flex-1" lang={lang === "sr" ? undefined : langMeta[lang].html}>
        {children}
      </main>
      <Footer lang={lang} />
      <MobileBar lang={lang} />
      <WhatsAppFloat lang={lang} />
      <Toast />
    </>
  );
}
