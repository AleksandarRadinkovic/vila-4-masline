import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PricesPage } from "@/components/pages/PricesPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Prices — villa rental, spa and party packages",
  description:
    "Package prices at Villa Four Olives & Spa in KM: Luxury & SPA, Private Villa, Pool & Celebration, weekend stays, Romantic SPA, kids' parties and extra services.",
  alternates: alternates("/cjenovnik", "/en/prices", "en"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PricesPage lang="en" />
    </ViewTransition>
  );
}
