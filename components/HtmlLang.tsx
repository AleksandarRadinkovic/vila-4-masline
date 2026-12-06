"use client";

import { useEffect } from "react";

/** Usklađuje <html lang> sa jezikom stranice i pri klijentskoj navigaciji (SR ↔ EN). */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
