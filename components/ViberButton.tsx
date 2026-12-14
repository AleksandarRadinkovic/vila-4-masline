import { type Lang, ui } from "@/lib/i18n";
import { ViberIcon } from "./Icons";
import { ViberLink } from "./ViberLink";

/** Dugme "Pišite na Viber" — par dugmetu WhatsAppButton (iste varijante). */
export function ViberButton({
  lang,
  pkg,
  variant = "solid",
  label,
  className = "",
}: {
  lang: Lang;
  pkg?: string;
  variant?: "solid" | "ghost-light" | "ghost";
  label?: string;
  className?: string;
}) {
  const t = ui[lang].viber;
  const cls = variant === "solid" ? "btn-viber" : variant === "ghost" ? "btn-ghost" : "btn-ghost-light";
  return (
    <ViberLink lang={lang} pkg={pkg} className={`btn ${cls} ${className}`}>
      <ViberIcon className={`h-[1.15rem] w-[1.15rem] ${variant === "solid" ? "" : variant === "ghost" ? "text-viber" : "text-viber-soft"}`} />
      {label ?? t.book}
    </ViberLink>
  );
}
