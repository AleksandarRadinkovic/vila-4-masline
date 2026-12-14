import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Datenschutz- und Cookie-Erklärung",
  description:
    "Wie die Vila 4 Masline & Spa Daten aus Anfragen, Nachrichten und der Besucherstatistik verwendet, welche Cookies die Website nutzt und wie Sie Ihre Einwilligung ändern.",
  alternates: alternates("privacy", "de"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PrivacyPage lang="de" />
    </ViewTransition>
  );
}