import Link from "next/link";
import { type Lang, sectionHref, ui } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";
import { MailIcon, PhoneIcon, ViberIcon, WhatsAppIcon } from "./Icons";
import { ViberLink } from "./ViberLink";

/** Plutajuća traka na dnu ekrana na mobilnom: Pozovi / WhatsApp / Viber / Upit */
export function MobileBar({ lang }: { lang: Lang }) {
  const t = ui[lang].mobileBar;
  const wa = ui[lang].wa;
  const item =
    "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] transition-colors active:bg-cream/10";
  return (
    <div className="mobile-bar fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-pine-900/95 pb-[env(safe-area-inset-bottom)] text-cream backdrop-blur-md md:hidden">
      <div className="flex divide-x divide-cream/10">
        <a href={site.phone.tel} className={item}>
          <PhoneIcon className="h-5 w-5 text-gold-soft" />
          {t.call}
        </a>
        <a href={whatsappLink(wa.msg(site.name))} target="_blank" rel="noopener" className={item}>
          <WhatsAppIcon className="h-5 w-5 text-wa" />
          {wa.short}
        </a>
        <ViberLink lang={lang} className={item}>
          <ViberIcon className="h-5 w-5 text-viber-soft" />
          {t.viber}
        </ViberLink>
        <Link href={sectionHref(lang, "upit")} className={`${item} bg-gold/15`}>
          <MailIcon className="h-5 w-5 text-gold-soft" />
          {t.inquiry}
        </Link>
      </div>
    </div>
  );
}
