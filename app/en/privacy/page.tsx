import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Privacy and cookie policy",
  description:
    "How Villa Four Olives & Spa uses enquiry, message and visit-statistics data, which cookies the site uses and how to change your consent.",
  alternates: alternates("/privatnost", "/en/privacy", "en"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PrivacyPage lang="en" />
    </ViewTransition>
  );
}