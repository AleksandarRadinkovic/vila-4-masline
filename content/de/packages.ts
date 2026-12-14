/**
 * Deutsche Pakete — übersetzt aus content/sr/packages.ts (gleiche Slugs und Reihenfolge).
 * Paketnamen bleiben wie im Original (Markennamen).
 */
import type { Package } from "@/content/sr/packages";

export const packages: Package[] = [
  {
    slug: "luxury-spa-experience",
    number: "01",
    name: "Luxury & Spa Experience",
    subtitle: "All-inclusive-Paket – 24 Stunden",
    duration: "24 Stunden · alles inklusive",
    teaser:
      "Höchster Komfort und volle Privatsphäre — mit exklusiver Nutzung aller Angebote der Villa, inklusive privatem SPA-Bereich.",
    intro: [
      "Erleben Sie höchsten Komfort und volle Privatsphäre mit exklusiver Nutzung aller Einrichtungen der Villa. Dieses Paket ist für Gäste gedacht, die die komplette Auszeit wollen — ohne Kompromisse.",
    ],
    includesType: "fixed",
    includes: [
      "Ferienhaus mit vier Schlafzimmern",
      "Wohnzimmer und Küche",
      "Drei Badezimmer",
      "Privater SPA-Bereich mit Whirlpool und Sauna",
      "Swimmingpool",
      "Grill und Sommerhaus",
      "Sport- und Freizeitanlagen",
    ],
    notIncluded: [],
    idealFor:
      "Die ideale Wahl für eine luxuriöse Auszeit, besondere Feiern, Wellness-Treffen und Momente, die unvergesslich werden sollen.",
    seoTitle: "Luxury & Spa Experience — Villa mit Whirlpool und Sauna, 24 Std.",
    seoDescription:
      "Private Villa 24 Stunden komplett mieten: Pool, privater SPA-Bereich (Whirlpool und Sauna), Grill und Sportplätze in Laktaši, 15 Minuten von Banja Luka.",
  },
  {
    slug: "private-villa-experience",
    number: "02",
    name: "Private Villa Experience",
    subtitle: "Villenmiete – 24 Stunden",
    duration: "24 Stunden · ohne SPA",
    teaser:
      "Der Komfort einer privaten Residenz für Familienurlaub, Zeit mit Freunden und besondere Anlässe.",
    intro: [
      "Genießen Sie den Komfort einer privaten Residenz — der perfekte Rahmen für Familienurlaub, Zeit mit Freunden und das Feiern besonderer Anlässe.",
    ],
    includesType: "fixed",
    includes: [
      "Ferienhaus mit vier Schlafzimmern",
      "Wohnzimmer und Küche",
      "Drei Badezimmer",
      "Swimmingpool",
      "Grill und Sommerhaus",
      "Sport- und Freizeitanlagen",
    ],
    notIncluded: ["SPA-Bereich"],
    idealFor:
      "Die perfekte Mischung aus Komfort, Privatsphäre und Spaß — mit der Freiheit, jeden Moment genau so zu planen, wie Sie möchten.",
    seoTitle: "Private Villa Experience — Villa mit Pool bei Banja Luka",
    seoDescription:
      "Private Villa mit Pool für 24 Stunden mieten: vier Schlafzimmer, drei Bäder, Grill, Sommerhaus und Sportplätze. Šušnjari, Laktaši.",
  },
  {
    slug: "pool-celebration-experience",
    number: "03",
    name: "Pool & Celebration Experience",
    subtitle: "Tagesmiete für Feiern und Treffen",
    duration: "Tagesmiete",
    teaser: "Pool, Grill und viel Platz im Freien — für Feiern, an die man sich noch Jahre erinnert.",
    intro: [
      "Machen Sie Ihren besonderen Anlass zu einem Erlebnis, das in Erinnerung bleibt. Genießen Sie die schöne Umgebung, den Pool, gutes Essen und viel Platz im Freien.",
    ],
    includesType: "fixed",
    includes: [
      "Swimmingpool",
      "Grill und Sommerhaus",
      "Sport- und Freizeitanlagen",
      "Platz für Treffen und Feiern",
    ],
    notIncluded: ["Ferienhaus", "SPA-Bereich"],
    idealFor:
      "Ideal für Kindergeburtstage, Familientreffen, private Partys, Teambuilding und Zeit mit Freunden.",
    seoTitle: "Pool & Celebration — Location für Feiern und Geburtstage bei Banja Luka",
    seoDescription:
      "Pool, Grill und Sommerhaus tageweise mieten — für Geburtstage, Kinderfeiern, Familientreffen und Teambuilding, 15 Minuten von Banja Luka.",
  },
  {
    slug: "weekend-escape",
    number: "04",
    name: "Weekend Escape",
    subtitle: "Exklusives Wochenendpaket",
    duration: "Wochenende",
    teaser:
      "Ein Wochenende fern von Alltag und Stadttrubel — entspannte Morgen, Nachmittage am Pool und Abende voller Wellness-Rituale.",
    intro: [
      "Gönnen Sie sich ein Wochenende fern von Alltagspflichten und Stadttrubel. Verbringen Sie kostbare Zeit mit Familie, Freunden oder Ihrem Lieblingsmenschen an einem Ort, der Privatsphäre, Komfort und völlige Entspannung bietet.",
      "Stellen Sie sich ruhige Morgen vor, entspannte Nachmittage am Pool und Abende in guter Gesellschaft und mit Wellness-Ritualen.",
    ],
    includesType: "flexible",
    includes: [
      "Aufenthalt in der Villa",
      "Swimmingpool",
      "Privater SPA-Bereich mit Whirlpool und Sauna",
      "Sportliche Aktivitäten",
      "Beisammensein bei Grillspezialitäten",
    ],
    notIncluded: [],
    idealFor: "Die perfekte Wahl für alle, die mehr wollen als ein gewöhnliches Wochenende.",
    seoTitle: "Weekend Escape — Wochenendurlaub bei Banja Luka",
    seoDescription:
      "Ein exklusives Wochenende in einer privaten Villa mit Pool, Whirlpool und Sauna in Laktaši — für Familien, Freunde oder Paare, 15 Minuten von Banja Luka.",
  },
  {
    slug: "day-retreat",
    number: "05",
    name: "Day Retreat",
    subtitle: "Tagesausflug-Paket",
    duration: "Ein Tag · ohne Übernachtung",
    teaser:
      "Manchmal reicht ein Tag, um neue Energie zu tanken und sich auf sich selbst zu konzentrieren — ohne Übernachtung, direkt vor der Stadt.",
    intro: [
      "Manchmal reicht ein einziger Tag, um neue Energie zu tanken, den Alltag zu vergessen und sich auf sich selbst zu konzentrieren.",
      "Das Tagespaket ist für Gäste gedacht, die die Angebote der Villa ohne Übernachtung genießen möchten — je nach gewählter Vereinbarung.",
    ],
    includesType: "flexible",
    includes: ["Swimmingpool", "SPA-Bereich", "Ruhebereich", "Freizeitanlagen"],
    notIncluded: ["Übernachtung"],
    idealFor:
      "Ideal für einen ruhigen Tag in der Natur, ein Wellness-Treffen, eine Auszeit mit Freunden oder einfach, um der Stadtroutine zu entfliehen.",
    closing: "Ihre kleine Auszeit, direkt vor der Stadt.",
    seoTitle: "Day Retreat — Tagesauszeit mit Pool und SPA",
    seoDescription:
      "Eine Tagesauszeit ohne Übernachtung: Pool, SPA-Bereich und Ruhezone in einer privaten Villa in Šušnjari, 15 Minuten von Banja Luka.",
  },
  {
    slug: "romantic-spa-experience",
    number: "06",
    name: "Romantic Spa Experience",
    subtitle: "Exklusives Paket für Paare",
    duration: "Für Paare",
    teaser:
      "Zeit, die nur Ihnen beiden gehört — privater Whirlpool und Sauna, romantische Dekoration und Frühstück auf Wunsch.",
    intro: [
      "Schenken Sie sich und Ihrem Lieblingsmenschen Zeit, die nur Ihnen gehört. Genießen Sie eine intime Atmosphäre, Privatsphäre und sorgfältig ausgewählte Details, die den perfekten Rahmen für eine romantische Auszeit schaffen.",
    ],
    includesType: "flexible",
    includes: [
      "Privater SPA-Bereich mit Whirlpool und Sauna",
      "Aufenthalt in der Villa",
      "Entspannung am Pool",
      "Romantische Dekoration",
      "Besonders zubereitetes Frühstück",
    ],
    notIncluded: [],
    idealFor:
      "Die ideale Wahl für Jahrestage, besondere Dates, romantische Überraschungen oder einfach gemeinsame Zeit.",
    closing: "Denn das schönste Geschenk, das Sie einander machen können, ist gemeinsame Zeit.",
    seoTitle: "Romantic Spa Experience — romantische Auszeit mit Whirlpool",
    seoDescription:
      "Ein Paket für Paare: privater Whirlpool und Sauna, romantische Dekoration und Frühstück in einer Villa bei Banja Luka. Ideal für Jahrestage und Überraschungen.",
  },
];

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export const specialServices = {
  title: "Zusatzleistungen",
  subtitle: "Ein persönliches Erlebnis, ganz auf Sie abgestimmt",
  intro:
    "Damit Ihr Aufenthalt noch angenehmer und unvergesslicher wird, organisieren wir gern zusätzliche Leistungen — passend zu Ihren Wünschen und Ihrem Anlass.",
  note: "Alle Zusatzleistungen können im Voraus vereinbart werden.",
  items: [
    {
      key: "breakfast",
      name: "Breakfast Experience",
      label: "Frühstücksservice",
      text: [
        "Beginnen Sie den Tag ohne Eile, mit einem sorgfältig zubereiteten Frühstück und Ihrem Lieblingskaffee. Überlassen Sie die Organisation uns und nutzen Sie die Zeit zum Entspannen.",
        "Frühstück kann für Paare, Familien und Gruppen nach vorheriger Absprache und ganz nach Ihren Wünschen organisiert werden.",
      ],
    },
    {
      key: "bbq",
      name: "Private BBQ & Gastro Experience",
      label: "Privates Grillen",
      text: [
        "Genießen Sie ein authentisches kulinarisches Erlebnis, ohne sich um Kochen oder Organisation zu kümmern. Wir bieten privates Grillen und die Zubereitung von Spezialitäten im Grillhaus — nach Ihren Wünschen und der Anzahl der Gäste.",
        "Die perfekte Ergänzung zu Familientreffen, Geburtstagsfeiern, privaten Veranstaltungen und Wochenendaufenthalten.",
      ],
    },
  ],
} as const;
