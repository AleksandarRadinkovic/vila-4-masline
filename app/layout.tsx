import type { Metadata, Viewport } from "next";
import { Gilda_Display, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { businessJsonLd, JsonLdScript } from "@/lib/jsonld";
import { site } from "@/lib/site";
import "./globals.css";

const serif = Gilda_Display({
  variable: "--font-serif-display",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  display: "swap",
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
  alternates: { canonical: "/" },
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
        <a
          href="#sadrzaj"
          className="sr-only z-[60] bg-pine-900 px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Preskoči na sadržaj
        </a>
        <Header />
        <main id="sadrzaj" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBar />
        <JsonLdScript data={businessJsonLd()} />
      </body>
    </html>
  );
}
