/**
 * Centralni podaci o brendu i kontaktu.
 * Sve što se pojavljuje na više mjesta (header, footer, JSON-LD, forme) mijenja se ovdje.
 */

const PHONE_E164 = "+38765510369";

/** Primarna adresa sajta (apex vila4masline.com preusmjerava 308 na www). */
export const PRODUCTION_URL = "https://www.vila4masline.com";

/**
 * Apsolutna adresa za metadataBase, canonical, sitemap, robots, OG i JSON-LD.
 * Uvijek produkcijski domen (i na preview deploy-u), da canonical nikad ne pokazuje na *.vercel.app.
 * NEXT_PUBLIC_SITE_URL može privremeno da je zamijeni (npr. lokalno testiranje).
 */
function resolveSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL).replace(/\/$/, "");
}

export const site = {
  name: "Vila 4 Masline & Spa",
  shortName: "Vila 4 Masline",
  /** Engleski naziv iz paketi.docx — koristi se kao alternateName u JSON-LD. */
  altName: "Villa Four Olives & Spa",
  url: resolveSiteUrl(),
  locale: "sr_BA",
  lang: "sr-Latn",

  tagline: "Discover privacy. Experience luxury. Create memories.",
  taglineLocal: "Privatnost bez kompromisa. Uživanje bez žurbe. Uspomene bez roka trajanja.",
  bookingLine: "Ne rezervišite samo prostor. Rezervišite doživljaj.",

  description:
    "Privatna vila sa bazenom, jacuzzijem i saunom u Šušnjarima kod Laktaša, 15 minuta od Banje Luke. Luksuzni najam vile, vikend odmor, wellness i prostor za proslave i rođendane.",

  location: {
    village: "Šušnjari",
    municipality: "Laktaši",
    country: "Bosna i Hercegovina",
    countryCode: "BA",
    distance: "15 minuta vožnje od Banje Luke",
    mapsQuery: "Šušnjari, Laktaši",
  },

  phone: {
    display: "+387 65 510 369",
    local: "065 510 369",
    e164: PHONE_E164,
    tel: `tel:${PHONE_E164}`,
    whatsapp: `https://wa.me/${PHONE_E164.replace("+", "")}`,
    viber: `viber://chat?number=${encodeURIComponent(PHONE_E164)}`,
  },

  /** Popuniti kad stignu linkovi — prazni se ne prikazuju. */
  social: {
    instagram: "",
    facebook: "",
  },
} as const;

export function whatsappLink(text?: string) {
  return text ? `${site.phone.whatsapp}?text=${encodeURIComponent(text)}` : site.phone.whatsapp;
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.location.mapsQuery)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.location.mapsQuery)}&z=13&output=embed`;
