import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PackagesPage } from "@/components/pages/PackagesPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Paketi — najam vile, vikend odmor, proslave i SPA",
  description:
    "Šest paketa Vile 4 Masline & Spa: Luxury & Spa, Private Villa, Pool & Celebration, Weekend Escape, Day Retreat i Romantic Spa — 15 min od Banje Luke.",
  alternates: alternates("/paketi", "/en/packages", "sr"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PackagesPage lang="sr" />
    </ViewTransition>
  );
}
