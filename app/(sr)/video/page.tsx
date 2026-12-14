import type { Metadata } from "next";
import { ViewTransition } from "react";
import { VideoPage } from "@/components/pages/VideoPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Video — Vila 4 Masline iz zraka",
  description: "Pogledajte video Vile 4 Masline & Spa: kuća, bazen, ljetnikovac, SPA zona i sportski tereni u Šušnjarima, 15 minuta od Banje Luke.",
  alternates: alternates("/video", "/en/video", "sr"),
};

export default function Page() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <VideoPage lang="sr" />
    </ViewTransition>
  );
}
