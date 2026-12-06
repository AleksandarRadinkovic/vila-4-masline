"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { homeHref, type Lang } from "@/lib/i18n";

export const INQUIRY_EVENT = "inquiry:select-package";

/**
 * Dugme koje otvara formu za upit sa unaprijed izabranim paketom.
 * Na naslovnoj samo skroluje do forme; sa podstranica vodi na /?paket=slug#upit.
 */
export function InquiryLink({
  lang = "sr",
  slug,
  className,
  children,
}: {
  lang?: Lang;
  slug?: string;
  className?: string;
  children: ReactNode;
}) {
  const base = homeHref(lang);
  const href = slug ? `${base}?paket=${slug}#upit` : `${base}#upit`;
  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        const form = document.getElementById("upit");
        if (!form) return; // nismo na naslovnoj — obična navigacija
        e.preventDefault();
        if (slug) {
          window.dispatchEvent(new CustomEvent(INQUIRY_EVENT, { detail: slug }));
          window.history.replaceState(null, "", href);
        }
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </Link>
  );
}
