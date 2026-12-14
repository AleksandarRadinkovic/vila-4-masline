import type { Metadata } from "next";
import { ViewTransition } from "react";
import { VideoPage } from "@/components/pages/VideoPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Video — Vila 4 Masline von oben",
  description: "Sehen Sie das Video der Vila 4 Masline & Spa: Haus, Pool, Sommerhaus, SPA-Bereich und Sportplätze, 15 Minuten von Banja Luka.",
  alternates: alternates("video", "de"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <VideoPage lang="de" />
    </ViewTransition>
  );
}