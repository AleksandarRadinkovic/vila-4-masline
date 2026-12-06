/**
 * English packages — translated from content/sr/packages.ts (same slugs and order).
 */
import type { Package } from "@/content/sr/packages";

export const packages: Package[] = [
  {
    slug: "luxury-spa-experience",
    number: "01",
    name: "Luxury & Spa Experience",
    subtitle: "All-inclusive package – 24 hours",
    duration: "24 hours · all inclusive",
    teaser:
      "The highest level of comfort and privacy, with exclusive use of everything the villa offers, including the private spa.",
    intro: [
      "Experience the highest level of comfort and privacy with exclusive use of all of the villa's amenities. This package is made for guests who want the complete getaway, without compromise.",
    ],
    includesType: "fixed",
    includes: [
      "Holiday house with four bedrooms",
      "Living room and kitchen",
      "Three bathrooms",
      "Private spa with jacuzzi and sauna",
      "Swimming pool",
      "BBQ and summer house",
      "Sports and recreation facilities",
    ],
    notIncluded: [],
    idealFor:
      "The ideal choice for a luxury break, special celebrations, wellness get-togethers and moments you want to make unforgettable.",
    seoTitle: "Luxury & Spa Experience — villa with jacuzzi and sauna, 24h",
    seoDescription:
      "Full 24-hour rental of a private villa with a pool, private spa (jacuzzi and sauna), BBQ and sports courts in Laktaši, 15 minutes from Banja Luka.",
  },
  {
    slug: "private-villa-experience",
    number: "02",
    name: "Private Villa Experience",
    subtitle: "Villa rental – 24 hours",
    duration: "24 hours · without the spa",
    teaser:
      "The comfort of a private residence for family holidays, time with friends and celebrating special occasions.",
    intro: [
      "Enjoy the comfort of a private residence — the perfect setting for family holidays, time with friends and celebrating special occasions.",
    ],
    includesType: "fixed",
    includes: [
      "Holiday house with four bedrooms",
      "Living room and kitchen",
      "Three bathrooms",
      "Swimming pool",
      "BBQ and summer house",
      "Sports and recreation facilities",
    ],
    notIncluded: ["Spa area"],
    idealFor:
      "The perfect mix of comfort, privacy and fun, with the freedom to plan every moment exactly the way you want.",
    seoTitle: "Private Villa Experience — villa with a pool near Banja Luka",
    seoDescription:
      "24-hour rental of a private villa with a pool: four bedrooms, three bathrooms, BBQ, summer house and sports courts. Šušnjari, Laktaši.",
  },
  {
    slug: "pool-celebration-experience",
    number: "03",
    name: "Pool & Celebration Experience",
    subtitle: "Day hire for parties and gatherings",
    duration: "Day hire",
    teaser: "A pool, a BBQ and outdoor space for fun — for celebrations that are remembered for years.",
    intro: [
      "Turn your special occasion into an event to remember. Enjoy a beautiful setting, the pool, great food and plenty of outdoor space for fun.",
    ],
    includesType: "fixed",
    includes: [
      "Swimming pool",
      "BBQ and summer house",
      "Sports and recreation facilities",
      "Space for gatherings and parties",
    ],
    notIncluded: ["Holiday house", "Spa area"],
    idealFor:
      "Ideal for kids' birthdays, family gatherings, private parties, team building events and time with friends.",
    seoTitle: "Pool & Celebration — party and birthday venue near Banja Luka",
    seoDescription:
      "Day hire of a pool, BBQ and summer house for birthdays, kids' parties, family gatherings and team building, 15 minutes from Banja Luka.",
  },
  {
    slug: "weekend-escape",
    number: "04",
    name: "Weekend Escape",
    subtitle: "Exclusive weekend package",
    duration: "Weekend",
    teaser:
      "A weekend away from everyday duties and city crowds — slow mornings, afternoons by the pool and evenings of wellness rituals.",
    intro: [
      "Treat yourself to a weekend away from everyday duties and the city crowds. Spend precious time with family, friends or your loved one in a setting that offers privacy, comfort and complete relaxation.",
      "Picture quiet mornings, lazy afternoons by the pool and evenings filled with good company and wellness rituals.",
    ],
    includesType: "flexible",
    includes: [
      "Stay at the villa",
      "Swimming pool",
      "Private spa with jacuzzi and sauna",
      "Sports activities",
      "Get-togethers over BBQ specialities",
    ],
    notIncluded: [],
    idealFor: "The perfect choice for anyone who wants more than an ordinary weekend.",
    seoTitle: "Weekend Escape — weekend getaway near Banja Luka",
    seoDescription:
      "An exclusive weekend in a private villa with a pool, jacuzzi and sauna in Laktaši — for families, friends or couples, 15 minutes from Banja Luka.",
  },
  {
    slug: "day-retreat",
    number: "05",
    name: "Day Retreat",
    subtitle: "Day break package",
    duration: "One day · no overnight stay",
    teaser:
      "Sometimes one day is all it takes to recharge and focus on yourself — no overnight stay, right next to the city.",
    intro: [
      "Sometimes one day is all it takes to recharge, forget about everyday obligations and focus on yourself.",
      "The day break package is for guests who want to enjoy the villa's amenities without staying overnight, based on the arrangement you choose.",
    ],
    includesType: "flexible",
    includes: ["Swimming pool", "Spa area", "Relaxation area", "Recreation facilities"],
    notIncluded: ["Overnight stay"],
    idealFor:
      "Ideal for a quiet day in nature, a wellness get-together, time off with friends or simply escaping the city routine.",
    closing: "Your little getaway, right next to the city.",
    seoTitle: "Day Retreat — day break with a pool and spa",
    seoDescription:
      "A day break without an overnight stay: pool, spa area and relaxation space in a private villa in Šušnjari, 15 minutes from Banja Luka.",
  },
  {
    slug: "romantic-spa-experience",
    number: "06",
    name: "Romantic Spa Experience",
    subtitle: "Exclusive package for couples",
    duration: "For couples",
    teaser:
      "Time that belongs to the two of you — a private jacuzzi and sauna, a romantically decorated space and breakfast on request.",
    intro: [
      "Give yourself and your loved one time that belongs only to you. Enjoy an intimate atmosphere, privacy and carefully chosen touches that create the perfect setting for a romantic break.",
    ],
    includesType: "flexible",
    includes: [
      "Private spa with jacuzzi and sauna",
      "Stay at the villa",
      "Relaxing by the pool",
      "Romantic decoration",
      "Specially prepared breakfast",
    ],
    notIncluded: [],
    idealFor:
      "The ideal choice for anniversaries, special dates, romantic surprises or simply enjoying time together.",
    closing: "Because the most beautiful gift you can give each other is time spent together.",
    seoTitle: "Romantic Spa Experience — romantic break with a jacuzzi",
    seoDescription:
      "A package for couples: private jacuzzi and sauna, romantic decoration and breakfast in a villa near Banja Luka. Ideal for anniversaries and surprises.",
  },
];

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export const specialServices = {
  title: "Special services",
  subtitle: "A personalised experience, tailored to you",
  intro:
    "To make your stay even more comfortable and memorable, we can arrange additional services tailored to your needs and your occasion.",
  note: "All additional services can be arranged in advance.",
  items: [
    {
      key: "breakfast",
      name: "Breakfast Experience",
      label: "Breakfast served",
      text: [
        "Start the day without rushing, with a carefully prepared breakfast and your favourite morning coffee. Leave the arrangements to us and spend your time relaxing.",
        "Breakfast can be arranged for couples, families and groups, by prior agreement and according to your wishes.",
      ],
    },
    {
      key: "bbq",
      name: "Private BBQ & Gastro Experience",
      label: "Private BBQ",
      text: [
        "Enjoy an authentic food experience without worrying about cooking or arrangements. We offer a private BBQ and preparation of specialities in the grill house, based on your wishes and the number of guests.",
        "The perfect addition to family gatherings, birthday parties, private events and weekend breaks.",
      ],
    },
  ],
} as const;
