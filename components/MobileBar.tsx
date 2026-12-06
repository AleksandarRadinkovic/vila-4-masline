import Link from "next/link";
import { site } from "@/lib/site";
import { MailIcon, PhoneIcon, ViberIcon } from "./Icons";

/** Sticky traka na dnu ekrana na mobilnom: Pozovi / Viber / Upit */
export function MobileBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em]";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-pine-900 pb-[env(safe-area-inset-bottom)] text-cream md:hidden">
      <div className="flex divide-x divide-cream/10">
        <a href={site.phone.tel} className={item}>
          <PhoneIcon className="h-5 w-5 text-gold-soft" />
          Pozovi
        </a>
        <a href={site.phone.viber} className={item}>
          <ViberIcon className="h-5 w-5 text-gold-soft" />
          Viber
        </a>
        <Link href="/#upit" className={item}>
          <MailIcon className="h-5 w-5 text-gold-soft" />
          Upit
        </Link>
      </div>
    </div>
  );
}
