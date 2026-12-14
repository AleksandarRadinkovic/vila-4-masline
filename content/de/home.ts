/**
 * Deutsche Texte der Startseite — übersetzt aus content/sr/home.ts.
 * Gleiche Struktur und Schlüssel wie die serbische Datei.
 */
import type { Amenity, EquipmentGroup } from "@/content/sr/home";

export const hero = {
  eyebrow: "Šušnjari · Laktaši · 15 Min. von Banja Luka",
  lead: "Eine private Villa mit Pool, Whirlpool und Sauna — für Auszeiten, Wellness und Feiern, die in Erinnerung bleiben.",
  primaryCta: "Anfrage senden",
  secondaryCta: "Anrufen",
  slides: ["Pool & Villa", "Das Anwesen von oben", "SPA — Whirlpool & Sauna", "Sommerhaus", "Pool & Sommerhaus"],
  slider: { pause: "Diashow anhalten", play: "Diashow abspielen", slide: "Foto" },
};

export const about = {
  eyebrow: "Die Villa",
  title: "Ihre private Oase aus Luxus, Ruhe und unvergesslichen Momenten",
  paragraphs: [
    "Nur 15 Autominuten von Banja Luka entfernt, fern von Stadttrubel und Alltagspflichten, liegt eine Villa, die Komfort, Eleganz, Privatsphäre und Genuss vereint — ein Ort zum Erholen, Entspannen, Zusammensein und zum Feiern besonderer Momente im Leben.",
    "Vom ruhigen Morgenkaffee über entspannte Nachmittage am Pool bis zum Abend in der Sauna oder einem geselligen Beisammensein bei Grillspezialitäten — jeder Teil des Tages bietet einen neuen Grund, innezuhalten und zu genießen.",
  ],
  quote: "Wahrer Luxus ist nicht nur der Ort, an dem Sie wohnen, sondern das Gefühl, das dieser Ort Ihnen gibt.",
  pillars: [
    { title: "Privatsphäre", text: "ohne Kompromisse" },
    { title: "Genuss", text: "ohne Eile" },
    { title: "Erinnerungen", text: "ohne Ablaufdatum" },
  ],
};

export const amenitiesIntro = {
  eyebrow: "Ausstattung",
  title: "Ein Ziel. Unendliche Möglichkeiten.",
  text: "Der Komfort einer privaten Residenz, die Atmosphäre eines Wellness-Retreats, Tage am Pool und die Freiheit, eigene Feiern ganz nach Ihren Vorstellungen zu gestalten — alles an einem Ort.",
};

export const amenities: Amenity[] = [
  {
    key: "spa",
    title: "Privater SPA-Bereich",
    detail: "Whirlpool & Sauna",
    text: "Entspannte Abende im Whirlpool und die Wärme der Sauna nach einem aktiven Tag — ein Wellness-Erlebnis in intimer Atmosphäre, nur für Sie.",
  },
  {
    key: "pool",
    title: "Swimmingpool",
    detail: "Das Herz des Sommers",
    text: "Ein sonniger Nachmittag am Pool, ein kühles Getränk, gute Musik und die Menschen, die Sie lieben — ohne Eile und ohne anderswo sein zu müssen.",
  },
  {
    key: "bbq",
    title: "Grill & Sommerhaus",
    detail: "Essen im Freien",
    text: "Zum Grillen Ihrer Lieblingsgerichte, für Familienessen, gesellige Abende und lange Gespräche in entspannter Atmosphäre.",
  },
  {
    key: "sports",
    title: "Sportplätze",
    detail: "Aktiver Urlaub",
    text: "Erholung und Spaß für jede Generation — während die Kleinen spielen, finden die Großen ihren Moment der Ruhe.",
  },
  {
    key: "house",
    title: "Ferienhaus",
    detail: "4 Schlafzimmer · 3 Bäder",
    text: "Vier komfortable Schlafzimmer, ein Wohnzimmer mit Küche und drei Badezimmer — der Komfort einer privaten Residenz für Familie und Freunde.",
  },
];

export const occasionsIntro = {
  eyebrow: "Anlässe",
  title: "Jeder Anlass verdient einen besonderen Rahmen",
  text: "Ob ein intimes Treffen, eine fröhliche Feier oder einfach ein paar Tage für sich — Sie gestalten den Aufenthalt nach Ihren Wünschen.",
};

export const occasions: { title: string; text: string; packageSlug: string }[] = [
  {
    title: "Geburtstage",
    text: "Pool, Grill und Platz im Freien für eine Feier, an die man sich noch lange erinnert.",
    packageSlug: "pool-celebration-experience",
  },
  {
    title: "Kindergeburtstage",
    text: "Spiele und Sport für die Kleinen, Schatten und Ruhe im Sommerhaus für die Erwachsenen.",
    packageSlug: "pool-celebration-experience",
  },
  {
    title: "Jahrestage",
    text: "Privater Whirlpool und Sauna, romantisch dekorierte Räume und Frühstück auf Wunsch.",
    packageSlug: "romantic-spa-experience",
  },
  {
    title: "Romantische Auszeit",
    text: "Abende im Whirlpool und kostbare Zeit zu zweit, fern vom Alltag.",
    packageSlug: "romantic-spa-experience",
  },
  {
    title: "Familientreffen",
    text: "Vier Schlafzimmer, gemeinsame Mahlzeiten vom Grill und ein Ort, an dem jeder seine eigene Ecke findet.",
    packageSlug: "private-villa-experience",
  },
  {
    title: "Teambuilding",
    text: "Sportplätze, Pool und gemeinsame Zeit bei gutem Essen — raus aus dem Büro, nah an der Stadt.",
    packageSlug: "pool-celebration-experience",
  },
];

export const packagesIntro = {
  eyebrow: "Pakete",
  title: "Wählen Sie das Erlebnis, das am besten zu Ihnen passt",
  text: "Von exklusiven Wellness-Auszeiten und romantischen Wochenenden bis zu Familientreffen und unvergesslichen Feiern — jeder Aufenthalt wird auf Ihren Anlass und Ihre Art der Erholung abgestimmt.",
};

export const galleryIntro = {
  eyebrow: "Galerie",
  title: "Stellen Sie sich Morgen voller Ruhe vor",
};

export const locationIntro = {
  eyebrow: "Lage",
  title: "Nah an der Stadt, fern vom Trubel",
  text: "Die Villa liegt in Šušnjari, in der Stadt Laktaši — nur 15 Autominuten von Banja Luka. Sie ist schnell und einfach zu erreichen und fühlt sich doch weit weg vom Alltagsstress an.",
};

export const inquiryIntro = {
  eyebrow: "Buchungsanfrage",
  title: "Buchen Sie nicht nur einen Ort. Buchen Sie ein Erlebnis.",
  text: "Senden Sie uns eine Anfrage für Ihren Wunschtermin und Ihr Paket — wir melden uns mit der Verfügbarkeit und allen Details. Schneller geht es per Anruf oder über Viber und WhatsApp.",
};

export const roomsIntro = {
  eyebrow: "Zimmer",
  title: "Vier Schlafzimmer, jedes mit eigenem Charakter",
  text: "Im Obergeschoss des Hauses liegen vier Schlafzimmer, alle mit Klimaanlage. Tippen Sie auf ein Foto, um es zu vergrößern.",
};

/** Schlafzimmer — in derselben Reihenfolge wie die Fotos in `roomImages` (lib/images.ts) */
export const rooms: { name: string; bed: string; features: string[] }[] = [
  {
    name: "Schlafzimmer 1",
    bed: "Doppelbett",
    features: ["Zugang zum Balkon", "Eigenes Bad", "Kleiderschrank mit Spiegel", "Klimaanlage"],
  },
  {
    name: "Schlafzimmer 2",
    bed: "Bett",
    features: ["Gaming-Ecke mit Monitor", "Schreibtisch", "Klimaanlage"],
  },
  {
    name: "Schlafzimmer 3",
    bed: "Doppelbett",
    features: ["Schminktisch mit beleuchtetem Spiegel", "Schiebetürenschrank mit Spiegel", "Zugang zum Balkon", "Klimaanlage"],
  },
  {
    name: "Schlafzimmer 4",
    bed: "Doppelbett",
    features: ["Zugang zum Balkon", "Großer Kleiderschrank und Kommode", "Klimaanlage"],
  },
];

export const equipmentIntro = {
  eyebrow: "Ausstattung",
  title: "Alles, was Sie brauchen, ist schon da",
  text: "Ein voll ausgestattetes Haus, Sommerhaus und SPA-Bereich — bringen Sie nur Ihr Gepäck mit, der Rest wartet auf Sie.",
};

export const equipment: EquipmentGroup[] = [
  {
    key: "kitchen",
    title: "Küche im Haus",
    items: [
      "Kaffeevollautomat mit Milchsystem",
      "Einbaubackofen (Gorenje)",
      "Einbau-Mikrowelle (Gorenje)",
      "Induktionskochfeld",
      "Schräghaube",
      "Side-by-Side-Kühlschrank mit Wasser- und Eisspender",
      "Esstisch für sechs Personen",
    ],
  },
  {
    key: "living",
    title: "Wohnzimmer",
    items: ["Großer Wand-Fernseher", "Elektrischer Kamin", "Ledersofas", "Lautsprecher", "Klimaanlage"],
  },
  {
    key: "summer",
    title: "Sommerhaus & Grill",
    items: [
      "Gemauerter Grill",
      "Küche mit Backofen und Kochfeld",
      "Kühlschrank mit Wasserspender",
      "Getränkekühlschrank",
      "Soundsystem mit Lautsprechern",
      "Kücheninsel mit Spüle",
      "Langer Esstisch für größere Gruppen",
    ],
  },
  {
    key: "spa",
    title: "SPA-Bereich",
    items: ["Whirlpool mit Hydromassage", "Finnische Sauna (Harvia-Ofen)", "Dusche", "Bad mit beleuchtetem Spiegel", "Klimaanlage"],
  },
  {
    key: "rooms",
    title: "Schlafzimmer & Bäder",
    items: ["Vier klimatisierte Schlafzimmer", "Drei Bäder mit Dusche", "Kleiderschränke mit Spiegel", "Balkon bei drei Schlafzimmern"],
  },
  {
    key: "outdoor",
    title: "Außenbereich",
    items: [
      "Pool mit Sonnenliegen und Sonnenschirmen",
      "Rattan-Lounge und Esstisch auf der Terrasse",
      "Tischtennis unter der Pergola",
      "Basketballplatz",
      "Olivengarten",
      "Garage",
    ],
  },
];
