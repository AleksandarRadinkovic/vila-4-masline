import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PackagesPage } from "@/components/pages/PackagesPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Packages — villa rental, weekend breaks, parties and spa",
  description:
    "Six packages at Villa Four Olives & Spa: Luxury & Spa, Private Villa, Pool & Celebration, Weekend Escape, Day Retreat and Romantic Spa — 15 min from Banja Luka.",
  alternates: alternates("/paketi", "/en/packages", "en"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PackagesPage lang="en" />
    </ViewTransition>
  );
}
