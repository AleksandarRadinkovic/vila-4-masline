/**
 * Paketi — prenijeto iz `paketi.docx` (vidi content/source/paketi.md).
 * Za izmjenu paketa mijenja se samo ovaj fajl; kartice, podstranice /paketi/[slug],
 * sitemap i padajuća lista u formi se generišu automatski.
 */

export type Package = {
  slug: string;
  number: string;
  name: string;
  /** Podnaslov iz dokumenta, npr. "Kompletan paket – 24 sata" */
  subtitle: string;
  /** Kratka oznaka trajanja za karticu */
  duration: string;
  /** Jedna rečenica za karticu */
  teaser: string;
  /** Uvodni pasusi za podstranicu */
  intro: string[];
  /**
   * "fixed"  → paket tačno obuhvata navedeno
   * "flexible" → paket "može obuhvatiti" navedeno, prema dogovoru
   */
  includesType: "fixed" | "flexible";
  includes: string[];
  notIncluded: string[];
  idealFor: string;
  closing?: string;
  seoTitle: string;
  seoDescription: string;
};

export const packages: Package[] = [
  {
    slug: "luxury-spa-experience",
    number: "01",
    name: "Luxury & Spa Experience",
    subtitle: "Kompletan paket – 24 sata",
    duration: "24 sata · sve uključeno",
    teaser:
      "Najviši nivo udobnosti i privatnosti uz ekskluzivno korištenje svih sadržaja vile, uključujući privatnu SPA zonu.",
    intro: [
      "Doživite najviši nivo udobnosti i privatnosti uz ekskluzivno korištenje svih sadržaja vile. Ovaj paket namijenjen je gostima koji žele potpuno iskustvo odmora, bez kompromisa.",
    ],
    includesType: "fixed",
    includes: [
      "Kuća za odmor sa četiri spavaće sobe",
      "Dnevni boravak i kuhinja",
      "Tri kupatila",
      "Privatna SPA zona sa jacuzzijem i saunom",
      "Bazen",
      "Pečenjara i ljetnikovac",
      "Sportski i rekreativni sadržaji",
    ],
    notIncluded: [],
    idealFor:
      "Idealan izbor za luksuzan odmor, posebne proslave, wellness druženja i trenutke koje želite učiniti nezaboravnim.",
    seoTitle: "Luxury & Spa Experience — vila sa jacuzzijem i saunom, 24h",
    seoDescription:
      "Kompletan 24-časovni najam vile sa bazenom, privatnom SPA zonom (jacuzzi i sauna), pečenjarom i sportskim terenima u Laktašima, 15 min od Banje Luke.",
  },
  {
    slug: "private-villa-experience",
    number: "02",
    name: "Private Villa Experience",
    subtitle: "Najam vile – 24 sata",
    duration: "24 sata · bez SPA zone",
    teaser:
      "Udobnost privatne rezidencije za porodične odmore, druženja sa prijateljima i obilježavanje posebnih prilika.",
    intro: [
      "Uživajte u udobnosti privatne rezidencije koja pruža savršen ambijent za porodične odmore, druženja sa prijateljima i obilježavanje posebnih prilika.",
    ],
    includesType: "fixed",
    includes: [
      "Kuća za odmor sa četiri spavaće sobe",
      "Dnevni boravak i kuhinja",
      "Tri kupatila",
      "Bazen",
      "Pečenjara i ljetnikovac",
      "Sportski i rekreativni sadržaji",
    ],
    notIncluded: ["SPA zona"],
    idealFor:
      "Savršena kombinacija udobnosti, privatnosti i zabave, uz mogućnost da svaki trenutak organizujete prema vlastitim željama.",
    seoTitle: "Private Villa Experience — najam vile sa bazenom kod Banje Luke",
    seoDescription:
      "Najam privatne vile sa bazenom na 24 sata: četiri spavaće sobe, tri kupatila, pečenjara, ljetnikovac i sportski tereni. Šušnjari, Laktaši.",
  },
  {
    slug: "pool-celebration-experience",
    number: "03",
    name: "Pool & Celebration Experience",
    subtitle: "Dnevni najam za proslave i druženja",
    duration: "Dnevni najam",
    teaser:
      "Bazen, pečenjara i prostor za zabavu na otvorenom — za proslave koje se dugo pamte.",
    intro: [
      "Pretvorite svoju posebnu priliku u događaj koji će se dugo pamtiti. Uživajte u atraktivnom ambijentu, bazenu, gastronomskim sadržajima i prostoru za zabavu na otvorenom.",
    ],
    includesType: "fixed",
    includes: [
      "Bazen",
      "Pečenjara i ljetnikovac",
      "Sportski i rekreativni sadržaji",
      "Prostor za druženje i organizaciju proslava",
    ],
    notIncluded: ["Kuća za odmor", "SPA zona"],
    idealFor:
      "Idealan za dječije rođendane, porodična okupljanja, privatne proslave, team building događaje i druženja sa prijateljima.",
    seoTitle: "Pool & Celebration — prostor za proslave i rođendane, Banja Luka",
    seoDescription:
      "Dnevni najam bazena, pečenjare i ljetnikovca za rođendane, dječije rođendane, porodična okupljanja i team building, 15 min od Banje Luke.",
  },
  {
    slug: "weekend-escape",
    number: "04",
    name: "Weekend Escape",
    subtitle: "Ekskluzivni vikend paket",
    duration: "Vikend",
    teaser:
      "Vikend daleko od svakodnevnih obaveza i gradske gužve — mirna jutra, popodneva uz bazen i večeri uz wellness rituale.",
    intro: [
      "Priuštite sebi vikend daleko od svakodnevnih obaveza i gradske gužve. Provedite dragocjeno vrijeme sa porodicom, prijateljima ili voljenom osobom u ambijentu koji pruža osjećaj privatnosti, udobnosti i potpunog opuštanja.",
      "Zamislite mirna jutra, opuštena popodneva pored bazena i večeri ispunjene druženjem i wellness ritualima.",
    ],
    includesType: "flexible",
    includes: [
      "Boravak u vili",
      "Bazen",
      "Privatna SPA zona sa jacuzzijem i saunom",
      "Sportske aktivnosti",
      "Druženje uz gastronomske specijalitete iz pečenjare",
    ],
    notIncluded: [],
    idealFor: "Savršen izbor za sve koji žele više od običnog vikenda.",
    seoTitle: "Weekend Escape — vikend odmor kod Banje Luke",
    seoDescription:
      "Ekskluzivni vikend u privatnoj vili sa bazenom, jacuzzijem i saunom u Laktašima — odmor za porodicu, prijatelje ili parove, 15 min od Banje Luke.",
  },
  {
    slug: "day-retreat",
    number: "05",
    name: "Day Retreat",
    subtitle: "Paket za dnevni odmor",
    duration: "Jedan dan · bez noćenja",
    teaser:
      "Ponekad je dovoljan samo jedan dan da obnovite energiju i posvetite se sebi — bez noćenja, nadomak grada.",
    intro: [
      "Ponekad je dovoljan samo jedan dan da obnovite energiju, zaboravite na svakodnevne obaveze i posvetite se sebi.",
      "Paket dnevnog odmora namijenjen je gostima koji žele uživati u sadržajima vile bez noćenja, prema odabranom aranžmanu.",
    ],
    includesType: "flexible",
    includes: ["Bazen", "SPA zona", "Prostor za opuštanje", "Rekreativni sadržaji"],
    notIncluded: ["Noćenje"],
    idealFor:
      "Idealan za miran dan u prirodi, wellness druženje, odmor sa prijateljima ili jednostavan bijeg od gradske svakodnevice.",
    closing: "Vaš mali odmor, nadomak grada.",
    seoTitle: "Day Retreat — dnevni odmor sa bazenom i SPA zonom",
    seoDescription:
      "Dnevni odmor bez noćenja: bazen, SPA zona i prostor za opuštanje u privatnoj vili u Šušnjarima, 15 minuta od Banje Luke.",
  },
  {
    slug: "romantic-spa-experience",
    number: "06",
    name: "Romantic Spa Experience",
    subtitle: "Ekskluzivni paket za parove",
    duration: "Za parove",
    teaser:
      "Vrijeme koje pripada samo vama dvoma — privatni jacuzzi i sauna, romantično uređen prostor i doručak prema dogovoru.",
    intro: [
      "Poklonite sebi i voljenoj osobi vrijeme koje pripada samo vama. Uživajte u intimnoj atmosferi, privatnosti i pažljivo odabranim sadržajima koji stvaraju savršen ambijent za romantičan odmor.",
    ],
    includesType: "flexible",
    includes: [
      "Privatna SPA zona sa jacuzzijem i saunom",
      "Boravak u vili",
      "Opuštanje uz bazen",
      "Romantično uređenje prostora",
      "Posebno pripremljen doručak",
    ],
    notIncluded: [],
    idealFor:
      "Idealan izbor za godišnjice, posebne datume, romantična iznenađenja ili jednostavno uživanje u zajedničkim trenucima.",
    closing: "Jer najljepši poklon koji možete pružiti jedno drugom jeste vrijeme provedeno zajedno.",
    seoTitle: "Romantic Spa Experience — romantični odmor sa jacuzzijem",
    seoDescription:
      "Paket za parove: privatni jacuzzi i sauna, romantično uređen prostor i doručak u vili kod Banje Luke. Idealno za godišnjice i iznenađenja.",
  },
];

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export const specialServices = {
  title: "Posebne usluge",
  subtitle: "Personalizovano iskustvo prema vašim željama",
  intro:
    "Kako bi vaš boravak bio još ugodniji i sadržajniji, nudimo organizaciju dodatnih usluga, prilagođenih vašim potrebama i posebnom povodu.",
  note: "Sve dodatne usluge moguće je organizovati uz prethodni dogovor.",
  items: [
    {
      key: "breakfast",
      name: "Breakfast Experience",
      label: "Organizovani doručak",
      text: [
        "Započnite dan bez žurbe, uz pažljivo pripremljen doručak i omiljenu jutarnju kafu. Prepustite organizaciju nama, a svoje vrijeme posvetite odmoru i uživanju.",
        "Doručak se može organizovati za parove, porodice i grupe gostiju, prema prethodnom dogovoru i individualnim željama.",
      ],
    },
    {
      key: "bbq",
      name: "Private BBQ & Gastro Experience",
      label: "Organizovano pečenje",
      text: [
        "Uživajte u autentičnom gastronomskom iskustvu bez brige o pripremi hrane i organizaciji. Nudimo organizovano pečenje i pripremu specijaliteta u pečenjari, prema vašim željama i broju gostiju.",
        "Savršena dopuna porodičnim okupljanjima, rođendanskim proslavama, privatnim događajima i vikend odmorima.",
      ],
    },
  ],
} as const;
