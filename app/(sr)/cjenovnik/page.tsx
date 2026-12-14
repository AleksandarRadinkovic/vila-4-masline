import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PricesPage } from "@/components/pages/PricesPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Cjenovnik — cijene najma vile, SPA i proslava",
  description:
    "Cijene paketa Vile 4 Masline & Spa u KM: Luxury & SPA, Private Villa, Pool & Celebration, vikend paketi, Romantic SPA, dječiji rođendani i dodatne usluge.",
  alternates: alternates("/cjenovnik", "/en/prices", "sr"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PricesPage lang="sr" />
    </ViewTransition>
  );
}
