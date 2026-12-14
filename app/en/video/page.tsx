import type { Metadata } from "next";
import { ViewTransition } from "react";
import { VideoPage } from "@/components/pages/VideoPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Video — Villa Four Olives from above",
  description: "Watch the Villa Four Olives & Spa video: the house, pool, summer house, SPA zone and sports courts, 15 minutes from Banja Luka.",
  alternates: alternates("/video", "/en/video", "en"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <VideoPage lang="en" />
    </ViewTransition>
  );
}
