/**
 * Dvojezični sajt: srpski (podrazumijevani, bez prefiksa) i engleski (/en).
 * Rute: "/" ↔ "/en", "/paketi" ↔ "/en/packages", "/paketi/[slug]" ↔ "/en/packages/[slug]", "/cjenovnik" ↔ "/en/prices",
 * "/video" ↔ "/en/video", "/privatnost" ↔ "/en/privacy".
 * Svi tekstovi interfejsa (dugmad, meni, forma, footer) su u `ui` ispod; sadržaj stranica je u content/<lang>/.
 */

export type Lang = "sr" | "en";
export const langs: Lang[] = ["sr", "en"];

export function langFromPath(pathname: string | null | undefined): Lang {
  return pathname === "/en" || pathname?.startsWith("/en/") ? "en" : "sr";
}

/** Početna stranica jezika */
export const homeHref = (lang: Lang) => (lang === "en" ? "/en" : "/");
/** Lista paketa */
export const packagesHref = (lang: Lang) => (lang === "en" ? "/en/packages" : "/paketi");
/** Pojedinačni paket */
export const packageHref = (lang: Lang, slug: string) => `${packagesHref(lang)}/${slug}`;
/** Politika privatnosti i kolačića */
export const privacyHref = (lang: Lang) => (lang === "en" ? "/en/privacy" : "/privatnost");
/** Cjenovnik */
export const pricesHref = (lang: Lang) => (lang === "en" ? "/en/prices" : "/cjenovnik");
/** Video stranica (cijeli film o vili) */
export const videoHref = (lang: Lang) => (lang === "en" ? "/en/video" : "/video");
/** Sekcija na početnoj, npr. section(lang, "upit") */
export const sectionHref = (lang: Lang, id: string) => `${lang === "en" ? "/en" : "/"}#${id}`;

/** Link stavke glavnog menija: sekcija naslovne (`id`) ili posebna stranica (`page`) */
export function navHref(lang: Lang, item: { readonly id: string } | { readonly page: "prices" | "video" }) {
  if ("page" in item) return item.page === "prices" ? pricesHref(lang) : videoHref(lang);
  return sectionHref(lang, item.id);
}

/** Ista stranica na drugom jeziku (za prekidač SR / EN) */
export function switchLangPath(pathname: string, to: Lang): string {
  const from = langFromPath(pathname);
  if (from === to) return pathname;
  if (to === "en") {
    if (pathname === "/") return "/en";
    if (pathname.startsWith("/paketi")) return pathname.replace(/^\/paketi/, "/en/packages");
    if (pathname === "/privatnost") return "/en/privacy";
    if (pathname === "/cjenovnik") return "/en/prices";
    return `/en${pathname}`;
  }
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/packages")) return pathname.replace(/^\/en\/packages/, "/paketi");
  if (pathname === "/en/privacy") return "/privatnost";
  if (pathname === "/en/prices") return "/cjenovnik";
  return pathname.replace(/^\/en/, "") || "/";
}

/** hreflang za metadata (alternates.languages) */
export function alternates(srPath: string, enPath: string, lang: Lang) {
  return {
    canonical: lang === "en" ? enPath : srPath,
    languages: { "sr-BA": srPath, en: enPath, "x-default": srPath },
  };
}

export const ui = {
  sr: {
    skip: "Preskoči na sadržaj",
    homeAria: "naslovna",
    /** Glavni meni: `id` = sekcija na naslovnoj, `page` = posebna stranica */
    nav: [
      { id: "o-vili", label: "O vili" },
      { id: "sobe", label: "Sobe" },
      { id: "paketi", label: "Paketi" },
      { page: "prices", label: "Cjenovnik" },
      { id: "galerija", label: "Galerija" },
      { page: "video", label: "Video" },
      { id: "lokacija", label: "Lokacija" },
    ],
    navMain: "Glavna navigacija",
    navMobile: "Mobilna navigacija",
    inquiry: "Upit",
    sendInquiry: "Pošaljite upit",
    sendInquiryPackage: "Pošaljite upit za ovaj paket",
    openMenu: "Otvori meni",
    closeMenu: "Zatvori meni",
    call: "Pozovi",
    langLabel: "Jezik",
    mobileBar: { call: "Pozovi", viber: "Viber", inquiry: "Upit" },
    wa: {
      book: "Rezerviši na WhatsApp",
      short: "WhatsApp",
      float: "Rezervišite na WhatsApp",
      /** Poruka koja se odmah otvara u WhatsApp-u (gost samo dopuni datum i broj gostiju) */
      msg: (villa: string, pkg?: string) =>
        `Zdravo! Želio/la bih da rezervišem ${pkg ? `paket „${pkg}“` : "termin"} u vili ${villa}.\n\nDatum: \nBroj gostiju: `,
    },
    viber: {
      book: "Pišite na Viber",
      short: "Viber",
      float: "Pišite nam na Viber",
      /** Viber ne prima tekst u linku: poruka se kopira, gost je samo zalijepi */
      copied: "Poruka je kopirana — zalijepite je u Viber razgovor.",
      notOpened: (phone: string) => `Viber se nije otvorio? Dodajte broj ${phone} u Viber i pišite nam.`,
    },
    footer: { packages: "Paketi", contact: "Kontakt", privacy: "Privatnost", cookies: "Kolačići" },
    home: "Naslovna",
    packages: "Paketi",
    allPackages: "Svi paketi",
    otherPackages: "Ostali paketi",
    details: "Detalji",
    aboutPackage: "o paketu",
    included: "Uključeno",
    mayInclude: "Može obuhvatiti, prema dogovoru",
    notIncludedShort: "nije uključeno",
    packageIncludes: "Paket obuhvata",
    packageMayInclude: "Paket može obuhvatiti",
    flexibleNote: "Sadržaj paketa dogovaramo prema vašim željama.",
    notIncluded: "Nije uključeno",
    pricesOnRequest: "Cijene i dostupne termine šaljemo na upit.",
    pricesOnRequestLong: "Cijene i dostupne termine šaljemo na upit, prema paketu, datumu i broju gostiju.",
    pricesLead: "Cijene zavise od paketa, dana u sedmici i sezone. Dostupne termine šaljemo na upit.",
    seePrices: "Pogledajte cjenovnik",
    prices: "Cjenovnik",
    video: {
      title: "Vila 4 Masline iz zraka",
      eyebrow: "Video",
      lead: "Pogledajte cijelo imanje — kuću, bazen, ljetnikovac, SPA zonu i sportske terene.",
      label: "Video: Vila 4 Masline & Spa iz zraka",
      fallback: "Vaš preglednik ne može da pusti video.",
      download: "Otvorite video",
    },
    arrangeService: "Dogovorite uslugu",
    openMaps: "Otvori u Google Maps",
    callOrWrite: "Pozovite ili pišite na Viber i WhatsApp.",
    breadcrumb: "Putanja",
    allPackagesSr: "Svi paketi",
    packagesHeroTitle: "Ekskluzivni paketi odmora, uživanja i posebnih doživljaja",
    servicesJoin: " i ",
    mapLoading: "Učitavanje mape…",
    mapTitle: "Mapa",
    gallery: {
      open: "Otvori fotografiju",
      dialog: "Galerija",
      close: "Zatvori",
      prev: "Prethodna fotografija",
      next: "Sljedeća fotografija",
    },
    form: {
      name: "Ime i prezime *",
      phone: "Telefon *",
      email: "Email",
      package: "Paket",
      undecided: "Još nisam odlučio/la",
      packagesGroup: "Paketi",
      servicesGroup: "Posebne usluge",
      date: "Željeni datum",
      guests: "Broj gostiju",
      message: "Poruka",
      messagePlaceholder: "Povod, broj noćenja, posebne želje (doručak, organizovano pečenje…)",
      sending: "Šaljem…",
      submit: "Pošaljite upit",
      or: "ili",
      copied: "Poruka je kopirana — zalijepite je u Viber razgovor.",
      hint: "WhatsApp i Viber otvaraju poruku sa podacima iz forme. Cijene i dostupnost šaljemo na upit.",
      privacy: "Podatke iz upita koristimo samo da vam odgovorimo.",
      privacyLink: "Politika privatnosti",
      sentEyebrow: "Upit je poslat",
      thanks: "Hvala vam!",
      urgent: (phone: string) => `Ako je hitno, pozovite nas na ${phone}.`,
      msgHello: (name: string) => `Pozdrav, zanima me rezervacija u vili ${name}.`,
      msgPackage: "Paket",
      msgDate: "Datum",
      msgGuests: "Broj gostiju",
    },
    notFound: {
      title: "Ova stranica ne postoji",
      text: "Možda je link zastario. Vratite se na naslovnu ili pogledajte naše pakete.",
    },
  },
  en: {
    skip: "Skip to content",
    homeAria: "home",
    nav: [
      { id: "o-vili", label: "The villa" },
      { id: "sobe", label: "Bedrooms" },
      { id: "paketi", label: "Packages" },
      { page: "prices", label: "Prices" },
      { id: "galerija", label: "Gallery" },
      { page: "video", label: "Video" },
      { id: "lokacija", label: "Location" },
    ],
    navMain: "Main navigation",
    navMobile: "Mobile navigation",
    inquiry: "Enquire",
    sendInquiry: "Send an enquiry",
    sendInquiryPackage: "Enquire about this package",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    call: "Call",
    langLabel: "Language",
    mobileBar: { call: "Call", viber: "Viber", inquiry: "Enquire" },
    wa: {
      book: "Book on WhatsApp",
      short: "WhatsApp",
      float: "Book on WhatsApp",
      msg: (villa: string, pkg?: string) =>
        `Hello! I'd like to book ${pkg ? `the "${pkg}" package` : "a stay"} at ${villa}.\n\nDate: \nGuests: `,
    },
    viber: {
      book: "Message us on Viber",
      short: "Viber",
      float: "Message us on Viber",
      copied: "Message copied — paste it into the Viber chat.",
      notOpened: (phone: string) => `Viber didn't open? Add ${phone} in Viber and message us.`,
    },
    footer: { packages: "Packages", contact: "Contact", privacy: "Privacy", cookies: "Cookies" },
    home: "Home",
    packages: "Packages",
    allPackages: "All packages",
    otherPackages: "Other packages",
    details: "Details",
    aboutPackage: "about the package",
    included: "Included",
    mayInclude: "May include, on request",
    notIncludedShort: "not included",
    packageIncludes: "The package includes",
    packageMayInclude: "The package may include",
    flexibleNote: "We tailor the package to your wishes.",
    notIncluded: "Not included",
    pricesOnRequest: "Prices and availability on request.",
    pricesOnRequestLong: "Prices and available dates are sent on request, based on the package, date and number of guests.",
    pricesLead: "Prices depend on the package, day of the week and season. Available dates on request.",
    seePrices: "See the price list",
    prices: "Prices",
    video: {
      title: "Vila 4 Masline from above",
      eyebrow: "Video",
      lead: "See the whole estate — the house, pool, summer house, SPA zone and sports courts.",
      label: "Video: Vila 4 Masline & Spa from above",
      fallback: "Your browser can't play this video.",
      download: "Open the video",
    },
    arrangeService: "Arrange this service",
    openMaps: "Open in Google Maps",
    callOrWrite: "Call us or message us on Viber and WhatsApp.",
    breadcrumb: "Breadcrumb",
    allPackagesSr: "All packages",
    packagesHeroTitle: "Exclusive packages for rest, indulgence and special moments",
    servicesJoin: " and ",
    mapLoading: "Loading map…",
    mapTitle: "Map",
    gallery: {
      open: "Open photo",
      dialog: "Gallery",
      close: "Close",
      prev: "Previous photo",
      next: "Next photo",
    },
    form: {
      name: "Full name *",
      phone: "Phone *",
      email: "Email",
      package: "Package",
      undecided: "Not decided yet",
      packagesGroup: "Packages",
      servicesGroup: "Special services",
      date: "Preferred date",
      guests: "Number of guests",
      message: "Message",
      messagePlaceholder: "Occasion, number of nights, special wishes (breakfast, private BBQ…)",
      sending: "Sending…",
      submit: "Send enquiry",
      or: "or",
      copied: "Message copied — paste it into the Viber chat.",
      hint: "WhatsApp and Viber open a message with the details from the form. Prices and availability on request.",
      privacy: "We use the details you send only to reply to you.",
      privacyLink: "Privacy policy",
      sentEyebrow: "Enquiry sent",
      thanks: "Thank you!",
      urgent: (phone: string) => `If it's urgent, call us on ${phone}.`,
      msgHello: (name: string) => `Hello, I'm interested in a booking at ${name}.`,
      msgPackage: "Package",
      msgDate: "Date",
      msgGuests: "Guests",
    },
    notFound: {
      title: "This page doesn't exist",
      text: "The link may be out of date. Go back to the home page or browse our packages.",
    },
  },
} as const;

export type Ui = (typeof ui)[Lang];
