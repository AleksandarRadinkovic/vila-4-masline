import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/Analytics";
import { consentDefaultsScript, GA_ENABLED } from "@/lib/analytics";
import { businessJsonLd, JsonLdScript } from "@/lib/jsonld";
import { site } from "@/lib/site";
import "./globals.css";

/*
 * Fontovi su self-hostovani (app/fonts, OFL licenca, podskup latin + latin-ext za š đ č ć ž):
 * brže učitavanje i build bez pristupa Google Fonts-u.
 */
const serif = localFont({
  src: "./fonts/gilda.woff2",
  variable: "--font-serif-display",
  weight: "400",
  display: "swap",
  preload: true,
});

const sans = localFont({
  src: "./fonts/manrope.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — vila sa bazenom i SPA zonom kod Banje Luke`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "vila sa bazenom Banja Luka",
    "vila sa jacuzzijem Laktaši",
    "vila sa spa zonom",
    "prostor za proslave Banja Luka",
    "prostor za rođendane Banja Luka",
    "vikend odmor kod Banje Luke",
    "Vila 4 Masline",
    "Villa Four Olives",
  ],
  alternates: { canonical: "/", languages: { "sr-BA": "/", en: "/en", "x-default": "/" } },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: "/",
    title: `${site.name} — vila sa bazenom i SPA zonom kod Banje Luke`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1d2b21",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.lang} className={`${serif.variable} ${sans.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        {/* Consent Mode v2: sve "denied" dok gost ne prihvati kolačiće (samo u produkciji, kad postoji GA ID) */}
        {GA_ENABLED && <script dangerouslySetInnerHTML={{ __html: consentDefaultsScript }} />}
        {children}
        <JsonLdScript data={businessJsonLd()} />
        <Analytics />
      </body>
    </html>
  );
}
