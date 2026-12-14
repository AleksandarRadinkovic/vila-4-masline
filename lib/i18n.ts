/**
 * Trojezični sajt: srpski (podrazumijevani, bez prefiksa), engleski (/en) i njemački (/de).
 * Rute (sr ↔ en ↔ de):
 *   "/"            ↔ "/en"          ↔ "/de"
 *   "/paketi/…"    ↔ "/en/packages/…" ↔ "/de/pakete/…"
 *   "/cjenovnik"   ↔ "/en/prices"   ↔ "/de/preise"
 *   "/video"       ↔ "/en/video"    ↔ "/de/video"
 *   "/privatnost"  ↔ "/en/privacy"  ↔ "/de/datenschutz"
 * Svi tekstovi interfejsa (dugmad, meni, forma, footer) su u `ui` ispod; sadržaj stranica je u content/<lang>/.
 * Novi jezik: dodaj ga u `langs`, `prefix`, `segments`, `langMeta`, `ui` i content/<lang>/ — TypeScript javlja šta fali.
 */

export type Lang = "sr" | "en" | "de";
export const langs: Lang[] = ["sr", "en", "de"];

/** Oznake jezika: <html lang>, hreflang, og:locale, naziv u prekidaču */
export const langMeta = {
  sr: { html: "sr-Latn", hreflang: "sr-BA", ogLocale: "sr_BA", name: "Srpski" },
  en: { html: "en", hreflang: "en", ogLocale: "en_GB", name: "English" },
  de: { html: "de", hreflang: "de", ogLocale: "de_DE", name: "Deutsch" },
} as const satisfies Record<Lang, { html: string; hreflang: string; ogLocale: string; name: string }>;

const prefix: Record<Lang, string> = { sr: "", en: "/en", de: "/de" };

/** Prvi dio putanje svake stranice, po jeziku */
const segments = {
  packages: { sr: "paketi", en: "packages", de: "pakete" },
  prices: { sr: "cjenovnik", en: "prices", de: "preise" },
  video: { sr: "video", en: "video", de: "video" },
  privacy: { sr: "privatnost", en: "privacy", de: "datenschutz" },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = "home" | keyof typeof segments;

export function langFromPath(pathname: string | null | undefined): Lang {
  for (const l of langs) {
    if (l !== "sr" && (pathname === prefix[l] || pathname?.startsWith(`${prefix[l]}/`))) return l;
  }
  return "sr";
}

/** Putanja stranice na datom jeziku (`slug` za pojedinačni paket) */
export function pageHref(lang: Lang, page: PageKey, slug?: string): string {
  if (page === "home") return prefix[lang] || "/";
  return `${prefix[lang]}/${segments[page][lang]}${slug ? `/${slug}` : ""}`;
}

/** Početna stranica jezika */
export const homeHref = (lang: Lang) => pageHref(lang, "home");
/** Lista paketa */
export const packagesHref = (lang: Lang) => pageHref(lang, "packages");
/** Pojedinačni paket */
export const packageHref = (lang: Lang, slug: string) => pageHref(lang, "packages", slug);
/** Politika privatnosti i kolačića */
export const privacyHref = (lang: Lang) => pageHref(lang, "privacy");
/** Cjenovnik */
export const pricesHref = (lang: Lang) => pageHref(lang, "prices");
/** Video stranica (cijeli film o vili) */
export const videoHref = (lang: Lang) => pageHref(lang, "video");
/** Sekcija na početnoj, npr. section(lang, "upit") */
export const sectionHref = (lang: Lang, id: string) => `${prefix[lang] || "/"}#${id}`;

/** Link stavke glavnog menija: sekcija naslovne (`id`) ili posebna stranica (`page`) */
export function navHref(lang: Lang, item: { readonly id: string } | { readonly page: "prices" | "video" }) {
  if ("page" in item) return pageHref(lang, item.page);
  return sectionHref(lang, item.id);
}

/** Ista stranica na drugom jeziku (za prekidač SR / EN / DE) */
export function switchLangPath(pathname: string, to: Lang): string {
  if (pathname.startsWith("/_")) return homeHref(to); // interne rute (npr. /_not-found)
  const from = langFromPath(pathname);
  if (from === to) return pathname;
  const rest = from === "sr" ? pathname : pathname.slice(prefix[from].length);
  const [first, ...more] = rest.split("/").filter(Boolean);
  if (!first) return homeHref(to);
  const page = (Object.keys(segments) as (keyof typeof segments)[]).find((k) => segments[k][from] === first);
  if (!page) return homeHref(to);
  return pageHref(to, page, more.join("/") || undefined);
}

/** canonical + hreflang za metadata (alternates) */
export function alternates(page: PageKey, lang: Lang, slug?: string) {
  return {
    canonical: pageHref(lang, page, slug),
    languages: {
      ...Object.fromEntries(langs.map((l) => [langMeta[l].hreflang, pageHref(l, page, slug)])),
      "x-default": pageHref("sr", page, slug),
    },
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
    /** Kratki tekstovi o mjestu i brendu (footer, lokacija, citat) */
    place: { distance: "15 minuta vožnje od Banje Luke", country: "Bosna i Hercegovina" },
    villaName: "Vila 4 Masline & Spa",
    taglineLocal: "Privatnost bez kompromisa. Uživanje bez žurbe. Uspomene bez roka trajanja.",
    bookingLine: "Ne rezervišite samo prostor. Rezervišite doživljaj.",
    quote: (s: string) => `„${s}“`,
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
    place: { distance: "15 minutes from Banja Luka", country: "Bosnia and Herzegovina" },
    villaName: "Villa Four Olives & Spa",
    taglineLocal: "",
    bookingLine: "Don't just book a place. Book an experience.",
    quote: (s: string) => `“${s}”`,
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
  de: {
    skip: "Zum Inhalt springen",
    homeAria: "Startseite",
    nav: [
      { id: "o-vili", label: "Die Villa" },
      { id: "sobe", label: "Zimmer" },
      { id: "paketi", label: "Pakete" },
      { page: "prices", label: "Preise" },
      { id: "galerija", label: "Galerie" },
      { page: "video", label: "Video" },
      { id: "lokacija", label: "Lage" },
    ],
    navMain: "Hauptnavigation",
    navMobile: "Mobile Navigation",
    inquiry: "Anfrage",
    sendInquiry: "Anfrage senden",
    sendInquiryPackage: "Anfrage für dieses Paket",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    call: "Anrufen",
    langLabel: "Sprache",
    place: { distance: "15 Minuten von Banja Luka", country: "Bosnien und Herzegowina" },
    villaName: "Vila 4 Masline & Spa",
    taglineLocal: "Privatsphäre ohne Kompromisse. Genuss ohne Eile. Erinnerungen ohne Ablaufdatum.",
    bookingLine: "Buchen Sie nicht nur einen Ort. Buchen Sie ein Erlebnis.",
    quote: (s: string) => `„${s}“`,
    mobileBar: { call: "Anrufen", viber: "Viber", inquiry: "Anfrage" },
    wa: {
      book: "Per WhatsApp buchen",
      short: "WhatsApp",
      float: "Per WhatsApp buchen",
      msg: (villa: string, pkg?: string) =>
        `Hallo! Ich möchte ${pkg ? `das Paket „${pkg}“` : "einen Aufenthalt"} in der ${villa} buchen.\n\nDatum: \nAnzahl der Gäste: `,
    },
    viber: {
      book: "Schreiben Sie uns auf Viber",
      short: "Viber",
      float: "Schreiben Sie uns auf Viber",
      copied: "Nachricht kopiert — fügen Sie sie in den Viber-Chat ein.",
      notOpened: (phone: string) => `Viber hat sich nicht geöffnet? Fügen Sie ${phone} in Viber hinzu und schreiben Sie uns.`,
    },
    footer: { packages: "Pakete", contact: "Kontakt", privacy: "Datenschutz", cookies: "Cookies" },
    home: "Startseite",
    packages: "Pakete",
    allPackages: "Alle Pakete",
    otherPackages: "Weitere Pakete",
    details: "Details",
    aboutPackage: "zum Paket",
    included: "Inklusive",
    mayInclude: "Kann auf Wunsch enthalten",
    notIncludedShort: "nicht inklusive",
    packageIncludes: "Das Paket umfasst",
    packageMayInclude: "Das Paket kann umfassen",
    flexibleNote: "Den Inhalt des Pakets stimmen wir auf Ihre Wünsche ab.",
    notIncluded: "Nicht inklusive",
    pricesOnRequest: "Preise und freie Termine auf Anfrage.",
    pricesOnRequestLong: "Preise und freie Termine senden wir Ihnen auf Anfrage — je nach Paket, Datum und Anzahl der Gäste.",
    pricesLead: "Die Preise hängen vom Paket, vom Wochentag und von der Saison ab. Freie Termine auf Anfrage.",
    seePrices: "Zur Preisliste",
    prices: "Preise",
    video: {
      title: "Vila 4 Masline von oben",
      eyebrow: "Video",
      lead: "Sehen Sie das ganze Anwesen — Haus, Pool, Sommerhaus, SPA-Bereich und Sportplätze.",
      label: "Video: Vila 4 Masline & Spa von oben",
      fallback: "Ihr Browser kann dieses Video nicht abspielen.",
      download: "Video öffnen",
    },
    arrangeService: "Service vereinbaren",
    openMaps: "In Google Maps öffnen",
    callOrWrite: "Rufen Sie uns an oder schreiben Sie uns auf Viber und WhatsApp.",
    breadcrumb: "Brotkrümelnavigation",
    allPackagesSr: "Alle Pakete",
    packagesHeroTitle: "Exklusive Pakete für Erholung, Genuss und besondere Momente",
    servicesJoin: " und ",
    mapLoading: "Karte wird geladen…",
    mapTitle: "Karte",
    gallery: {
      open: "Foto öffnen",
      dialog: "Galerie",
      close: "Schließen",
      prev: "Vorheriges Foto",
      next: "Nächstes Foto",
    },
    form: {
      name: "Vor- und Nachname *",
      phone: "Telefon *",
      email: "E-Mail",
      package: "Paket",
      undecided: "Noch nicht entschieden",
      packagesGroup: "Pakete",
      servicesGroup: "Zusatzleistungen",
      date: "Wunschdatum",
      guests: "Anzahl der Gäste",
      message: "Nachricht",
      messagePlaceholder: "Anlass, Anzahl der Nächte, besondere Wünsche (Frühstück, privates Grillen…)",
      sending: "Wird gesendet…",
      submit: "Anfrage senden",
      or: "oder",
      copied: "Nachricht kopiert — fügen Sie sie in den Viber-Chat ein.",
      hint: "WhatsApp und Viber öffnen eine Nachricht mit den Angaben aus dem Formular. Preise und Verfügbarkeit auf Anfrage.",
      privacy: "Ihre Angaben verwenden wir nur, um Ihnen zu antworten.",
      privacyLink: "Datenschutzerklärung",
      sentEyebrow: "Anfrage gesendet",
      thanks: "Vielen Dank!",
      urgent: (phone: string) => `Wenn es eilig ist, rufen Sie uns an: ${phone}.`,
      msgHello: (name: string) => `Hallo, ich interessiere mich für eine Buchung in der ${name}.`,
      msgPackage: "Paket",
      msgDate: "Datum",
      msgGuests: "Anzahl der Gäste",
    },
    notFound: {
      title: "Diese Seite gibt es nicht",
      text: "Der Link ist vielleicht veraltet. Zurück zur Startseite oder sehen Sie sich unsere Pakete an.",
    },
  },
} as const;

export type Ui = (typeof ui)[Lang];
