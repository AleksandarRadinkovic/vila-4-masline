import type { Metadata } from "next";
import { SiteChrome } from "@/components/SiteChrome";
import { alternates } from "@/lib/i18n";
import { site } from "@/lib/site";

const title = `${site.altName} — private villa with a pool and spa near Banja Luka`;
const description =
  "A private villa with a pool, jacuzzi and sauna in Šušnjari near Laktaši, 15 minutes from Banja Luka. Luxury villa rental, weekend getaways, wellness and a venue for parties and birthdays.";

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${site.name}` },
  description,
  alternates: alternates("home", "en"),
  openGraph: { type: "website", locale: "en_GB", siteName: site.name, url: "/en", title, description },
};

export default function EnLayout({ children }: LayoutProps<"/en">) {
  return <SiteChrome lang="en">{children}</SiteChrome>;
}
