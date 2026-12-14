import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PricesPage } from "@/components/pages/PricesPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Preise — Villenmiete, SPA- und Partypakete",
  description:
    "Preise der Pakete der Vila 4 Masline & Spa in KM: Luxury & SPA, Private Villa, Pool & Celebration, Wochenenden, Romantic SPA, Kindergeburtstage und Zusatzleistungen.",
  alternates: alternates("prices", "de"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PricesPage lang="de" />
    </ViewTransition>
  );
}