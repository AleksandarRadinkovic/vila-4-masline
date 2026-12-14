/**
 * Tekstovi naslovne strane — sažeto iz `tekst vila masline 2.docx` i
 * `tekst za vila masline.docx` (originali u content/source/).
 */

export const hero = {
  eyebrow: "Šušnjari · Laktaši · 15 min od Banje Luke",
  lead: "Privatna vila sa bazenom, jacuzzijem i saunom — za odmor, wellness i proslave koje se pamte.",
  primaryCta: "Pošaljite upit",
  secondaryCta: "Pozovite",
  /** Natpisi fotografija u slideru (redom kao u HomePage) */
  slides: ["Bazen i vila", "Imanje iz zraka", "SPA zona — jacuzzi i sauna", "Ljetnikovac", "Bazen i ljetnikovac"],
  slider: { pause: "Zaustavi smjenu fotografija", play: "Pokreni smjenu fotografija", slide: "Fotografija" },
};

export const about = {
  eyebrow: "O vili",
  title: "Vaša privatna oaza luksuza, mira i nezaboravnih trenutaka",
  paragraphs: [
    "Na samo 15 minuta vožnje od Banje Luke, daleko od gradske gužve i svakodnevnih obaveza, nalazi se vila koja spaja udobnost, eleganciju, privatnost i uživanje — mjesto za odmor, opuštanje, druženje i obilježavanje posebnih životnih trenutaka.",
    "Od jutarnje kafe u mirnom ambijentu, preko popodnevnog uživanja uz bazen, do večernjeg opuštanja u sauni ili druženja uz specijalitete iz pečenjare — svaki dio dana donosi novu priliku za uživanje.",
  ],
  quote:
    "Pravi luksuz nije samo u prostoru u kojem boravite, već u osjećaju koji vam taj prostor pruža.",
  pillars: [
    { title: "Privatnost", text: "bez kompromisa" },
    { title: "Uživanje", text: "bez žurbe" },
    { title: "Uspomene", text: "bez roka trajanja" },
  ],
};

export const amenitiesIntro = {
  eyebrow: "Sadržaji",
  title: "Jedna destinacija. Bezbroj mogućnosti.",
  text: "Udobnost privatne rezidencije, atmosfera wellness centra, odmor uz bazen i sloboda da posebne događaje organizujete po svojoj mjeri — sve na jednoj lokaciji.",
};

export type Amenity = {
  key: "spa" | "pool" | "bbq" | "sports" | "house";
  title: string;
  detail: string;
  text: string;
};

export const amenities: Amenity[] = [
  {
    key: "spa",
    title: "Privatna SPA zona",
    detail: "Jacuzzi i sauna",
    text: "Opuštajuće večeri u jacuzziju i toplina saune nakon aktivnog dana — wellness iskustvo u intimnom okruženju, samo za vas.",
  },
  {
    key: "pool",
    title: "Bazen",
    detail: "Srce ljetnog uživanja",
    text: "Sunčano popodne uz bazen, osvježavajuće piće, ugodna muzika i društvo dragih ljudi — bez žurbe i bez osjećaja da morate biti bilo gdje drugo.",
  },
  {
    key: "bbq",
    title: "Pečenjara i ljetnikovac",
    detail: "Gastronomija na otvorenom",
    text: "Za pripremu specijaliteta, porodične ručkove, večernja okupljanja i duge razgovore u prijatnom ambijentu.",
  },
  {
    key: "sports",
    title: "Sportski tereni",
    detail: "Aktivan odmor",
    text: "Rekreacija i zabava za sve generacije — dok najmlađi uživaju u igri, odrasli pronalaze svoj trenutak mira.",
  },
  {
    key: "house",
    title: "Kuća za odmor",
    detail: "4 spavaće sobe · 3 kupatila",
    text: "Četiri udobne spavaće sobe, dnevni boravak sa kuhinjom i tri kupatila — udobnost privatne rezidencije za porodicu i prijatelje.",
  },
];

export const occasionsIntro = {
  eyebrow: "Za koje prilike",
  title: "Svaki povod zaslužuje poseban ambijent",
  text: "Bilo da planirate intimno druženje, veselu proslavu ili jednostavno želite nekoliko dana posvetiti sebi — boravak prilagođavate svojim željama.",
};

export const occasions: { title: string; text: string; packageSlug: string }[] = [
  {
    title: "Rođendani",
    text: "Bazen, pečenjara i prostor za zabavu na otvorenom za proslavu koja se dugo pamti.",
    packageSlug: "pool-celebration-experience",
  },
  {
    title: "Dječiji rođendani",
    text: "Igra i sportske aktivnosti za najmlađe, mir i hlad u ljetnikovcu za odrasle.",
    packageSlug: "pool-celebration-experience",
  },
  {
    title: "Godišnjice",
    text: "Privatni jacuzzi i sauna, romantično uređen prostor i doručak prema dogovoru.",
    packageSlug: "romantic-spa-experience",
  },
  {
    title: "Romantični odmor",
    text: "Večeri u jacuzziju i dragocjeni trenuci udvoje, daleko od svakodnevice.",
    packageSlug: "romantic-spa-experience",
  },
  {
    title: "Porodična okupljanja",
    text: "Četiri sobe, zajednički ručkovi iz pečenjare i prostor u kojem svako nađe svoj kutak.",
    packageSlug: "private-villa-experience",
  },
  {
    title: "Team building",
    text: "Sportski tereni, bazen i druženje uz specijalitete — van kancelarije, nadomak grada.",
    packageSlug: "pool-celebration-experience",
  },
];

export const packagesIntro = {
  eyebrow: "Paketi",
  title: "Odaberite iskustvo koje vam najviše odgovara",
  text: "Od ekskluzivnog wellness odmora i romantičnih vikenda do porodičnih okupljanja i nezaboravnih proslava — svaki boravak prilagođen vašem povodu i načinu uživanja.",
};

export const galleryIntro = {
  eyebrow: "Galerija",
  title: "Zamislite jutra ispunjena mirom",
};

export const locationIntro = {
  eyebrow: "Lokacija",
  title: "Nadomak grada, daleko od gužve",
  text: "Vila se nalazi u Šušnjarima, na području Grada Laktaši — svega 15 minuta vožnje od Banje Luke. Blizina grada omogućava jednostavan i brz dolazak, a ambijent vile osjećaj udaljenosti od svakodnevne vreve.",
};

export const inquiryIntro = {
  eyebrow: "Upit za rezervaciju",
  title: "Ne rezervišite samo prostor. Rezervišite doživljaj.",
  text: "Pošaljite upit za željeni termin i paket — javićemo vam se sa dostupnošću i svim detaljima. Ako vam je brže, pozovite ili pišite na Viber i WhatsApp.",
};

export const roomsIntro = {
  eyebrow: "Spavaće sobe",
  title: "Četiri sobe, svaka sa svojim karakterom",
  text: "Kuća ima četiri spavaće sobe na spratu, sa klima uređajem u svakoj. Kliknite na fotografiju za veći prikaz.",
};

/** Spavaće sobe — redom kao fotografije u `roomImages` (lib/images.ts) */
export const rooms: { name: string; bed: string; features: string[] }[] = [
  {
    name: "Spavaća soba 1",
    bed: "Bračni krevet",
    features: ["Izlaz na balkon", "Kupatilo uz sobu", "Ormar sa ogledalom", "Klima uređaj"],
  },
  {
    name: "Spavaća soba 2",
    bed: "Krevet",
    features: ["Gaming kutak sa monitorom", "Radni sto", "Klima uređaj"],
  },
  {
    name: "Spavaća soba 3",
    bed: "Bračni krevet",
    features: ["Toaletni sto sa osvijetljenim ogledalom", "Klizni ormar sa ogledalom", "Izlaz na balkon", "Klima uređaj"],
  },
  {
    name: "Spavaća soba 4",
    bed: "Bračni krevet",
    features: ["Izlaz na balkon", "Veliki ormar i komoda", "Klima uređaj"],
  },
];

export const equipmentIntro = {
  eyebrow: "Oprema",
  title: "Sve što vam treba, već je tu",
  text: "Kompletno opremljena kuća, ljetnikovac i SPA zona — dođete sa stvarima, ostalo vas čeka.",
};

export type EquipmentGroup = {
  key: "kitchen" | "living" | "summer" | "spa" | "rooms" | "outdoor";
  title: string;
  items: string[];
};

export const equipment: EquipmentGroup[] = [
  {
    key: "kitchen",
    title: "Kuhinja u kući",
    items: [
      "Automatski aparat za espresso i kafu sa mlijekom",
      "Ugradna rerna (Gorenje)",
      "Ugradna mikrotalasna (Gorenje)",
      "Indukciona ploča za kuvanje",
      "Kosa napa",
      "Side-by-side frižider sa aparatom za vodu i led",
      "Trpezarijski sto za šest osoba",
    ],
  },
  {
    key: "living",
    title: "Dnevni boravak",
    items: ["Veliki TV na zidu", "Električni kamin", "Kožne garniture za sjedenje", "Zvučnik", "Klima uređaj"],
  },
  {
    key: "summer",
    title: "Ljetnikovac i pečenjara",
    items: [
      "Zidana pečenjara i roštilj",
      "Kuhinja sa rernom i pločom za kuvanje",
      "Frižider sa aparatom za vodu",
      "Vitrina za hlađenje pića",
      "Muzička linija sa zvučnicima",
      "Kuhinjsko ostrvo i sudopera",
      "Dugi trpezarijski sto za veće društvo",
    ],
  },
  {
    key: "spa",
    title: "SPA zona",
    items: [
      "Hidromasažni jacuzzi",
      "Finska sauna (Harvia grijač)",
      "Tuš kabina",
      "Kupatilo sa osvijetljenim ogledalom",
      "Klima uređaj",
    ],
  },
  {
    key: "rooms",
    title: "Sobe i kupatila",
    items: [
      "Četiri spavaće sobe sa klima uređajem",
      "Tri kupatila sa tuš kabinom",
      "Ormari sa ogledalom",
      "Balkoni uz tri sobe",
    ],
  },
  {
    key: "outdoor",
    title: "Dvorište",
    items: [
      "Bazen sa ležaljkama i suncobranima",
      "Ratan garnitura i trpezarijski sto na terasi",
      "Sto za stoni tenis pod pergolom",
      "Košarkaški teren",
      "Vrt sa maslinama",
      "Garaža",
    ],
  },
];
