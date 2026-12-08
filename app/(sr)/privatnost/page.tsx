import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Politika privatnosti i kolačića",
  description:
    "Kako Vila 4 Masline & Spa koristi podatke iz upita, poruka i statistike posjeta, koje kolačiće sajt koristi i kako da promijenite saglasnost.",
  alternates: alternates("/privatnost", "/en/privacy", "sr"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PrivacyPage lang="sr" />
    </ViewTransition>
  );
}