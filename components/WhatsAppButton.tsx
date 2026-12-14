import { type Lang, ui } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

/**
 * Rezervacija jednim klikom: otvara WhatsApp razgovor sa već napisanom porukom
 * (paket ako je zadat), gost samo dopiše datum i broj gostiju.
 * Na telefonu otvara aplikaciju, na računaru WhatsApp Web / Desktop.
 */
export function WhatsAppButton({
  lang,
  pkg,
  variant = "solid",
  label,
  className = "",
}: {
  lang: Lang;
  /** Naziv paketa za poruku */
  pkg?: string;
  variant?: "solid" | "ghost-light" | "ghost";
  label?: string;
  className?: string;
}) {
  const t = ui[lang].wa;
  return (
    <a
      href={whatsappLink(t.msg(site.name, pkg))}
      target="_blank"
      rel="noopener"
      data-package={pkg}
      className={`btn ${variant === "solid" ? "btn-wa" : variant === "ghost" ? "btn-ghost" : "btn-ghost-light"} ${className}`}
    >
      <WhatsAppIcon className={`h-[1.15rem] w-[1.15rem] ${variant === "solid" ? "" : "text-wa"}`} />
      {label ?? t.book}
    </a>
  );
}
