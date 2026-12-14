import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PackagesPage } from "@/components/pages/PackagesPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Pakete — Villenmiete, Wochenendurlaub, Feiern und SPA",
  description:
    "Sechs Pakete der Vila 4 Masline & Spa: Luxury & Spa, Private Villa, Pool & Celebration, Weekend Escape, Day Retreat und Romantic Spa — 15 Min. von Banja Luka.",
  alternates: alternates("packages", "de"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PackagesPage lang="de" />
    </ViewTransition>
  );
}