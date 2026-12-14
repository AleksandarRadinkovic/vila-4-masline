import type { Metadata } from "next";
import { SiteChrome } from "@/components/SiteChrome";
import { alternates } from "@/lib/i18n";
import { site } from "@/lib/site";

const title = `${site.name} — private Villa mit Pool und SPA bei Banja Luka`;
const description =
  "Private Villa mit Pool, Whirlpool und Sauna in Šušnjari bei Laktaši, 15 Minuten von Banja Luka. Luxuriöse Villenmiete, Wochenendurlaub, Wellness und eine Location für Feiern und Geburtstage.";

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${site.name}` },
  description,
  keywords: [
    "Villa mit Pool Banja Luka",
    "Ferienhaus mit Whirlpool Bosnien",
    "Villa mit Sauna Laktaši",
    "Ferienvilla Bosnien und Herzegowina",
    "Wochenendurlaub Banja Luka",
    "Vila 4 Masline",
  ],
  alternates: alternates("home", "de"),
  openGraph: { type: "website", locale: "de_DE", siteName: site.name, url: "/de", title, description },
};

export default function DeLayout({ children }: LayoutProps<"/de">) {
  return <SiteChrome lang="de">{children}</SiteChrome>;
}