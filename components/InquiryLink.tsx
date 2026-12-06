"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export const INQUIRY_EVENT = "inquiry:select-package";

/**
 * Dugme koje otvara formu za upit sa unaprijed izabranim paketom.
 * Na naslovnoj samo skroluje do forme; sa podstranica vodi na /?paket=slug#upit.
 */
export function InquiryLink({ slug, className, children }: { slug?: string; className?: string; children: ReactNode }) {
  const href = slug ? `/?paket=${slug}#upit` : "/#upit";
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
          window.history.replaceState(null, "", `/?paket=${slug}#upit`);
        }
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </Link>
  );
}
