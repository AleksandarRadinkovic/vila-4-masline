/**
 * English home page copy — translated from content/sr/home.ts.
 * Keep the same structure and keys as the Serbian file.
 */
import type { Amenity } from "@/content/sr/home";

export const hero = {
  eyebrow: "Šušnjari · Laktaši · 15 min from Banja Luka",
  lead: "A private villa with a pool, jacuzzi and sauna — for getaways, wellness and celebrations to remember.",
  primaryCta: "Send an enquiry",
  secondaryCta: "Call us",
  slides: ["Pool & villa", "The estate from above", "SPA — jacuzzi & sauna", "Summer house", "Pool & summer house"],
  slider: { pause: "Pause slideshow", play: "Play slideshow", slide: "Photo" },
};

export const about = {
  eyebrow: "The villa",
  title: "Your private oasis of luxury, calm and unforgettable moments",
  paragraphs: [
    "Just a 15-minute drive from Banja Luka, far from the city bustle and everyday obligations, lies a villa that brings together comfort, elegance, privacy and pleasure — a place to rest, unwind, spend time together and celebrate life's special moments.",
    "From a quiet morning coffee and lazy afternoons by the pool to an evening in the sauna or a gathering over grilled specialities — every part of the day brings a new reason to slow down and enjoy.",
  ],
  quote: "True luxury is not just the place you stay in, but the way that place makes you feel.",
  pillars: [
    { title: "Privacy", text: "without compromise" },
    { title: "Pleasure", text: "without hurry" },
    { title: "Memories", text: "that never expire" },
  ],
};

export const amenitiesIntro = {
  eyebrow: "Amenities",
  title: "One destination. Endless possibilities.",
  text: "The comfort of a private residence, the atmosphere of a wellness retreat, days by the pool and the freedom to host your own events your way — all in one place.",
};

export const amenities: Amenity[] = [
  {
    key: "spa",
    title: "Private spa",
    detail: "Jacuzzi & sauna",
    text: "Relaxing evenings in the jacuzzi and the warmth of the sauna after an active day — a wellness experience in an intimate setting, just for you.",
  },
  {
    key: "pool",
    title: "Swimming pool",
    detail: "The heart of summer",
    text: "A sunny afternoon by the pool, a cool drink, good music and the people you love — no rush, and nowhere else you need to be.",
  },
  {
    key: "bbq",
    title: "BBQ & summer house",
    detail: "Outdoor dining",
    text: "For grilling your favourite dishes, family lunches, evening get-togethers and long conversations in a relaxed setting.",
  },
  {
    key: "sports",
    title: "Sports courts",
    detail: "Active holidays",
    text: "Recreation and fun for every generation — while the little ones play, the grown-ups find their moment of peace.",
  },
  {
    key: "house",
    title: "Holiday house",
    detail: "4 bedrooms · 3 bathrooms",
    text: "Four comfortable bedrooms, a living room with a kitchen and three bathrooms — the comfort of a private residence for family and friends.",
  },
];

export const occasionsIntro = {
  eyebrow: "Occasions",
  title: "Every occasion deserves a special setting",
  text: "Whether you're planning an intimate gathering, a lively celebration or simply a few days for yourself — you shape the stay around your wishes.",
};

export const occasions: { title: string; text: string; packageSlug: string }[] = [
  {
    title: "Birthdays",
    text: "A pool, a BBQ and outdoor space for a party that will be remembered for a long time.",
    packageSlug: "pool-celebration-experience",
  },
  {
    title: "Kids' birthdays",
    text: "Games and sports for the little ones, shade and calm in the summer house for the adults.",
    packageSlug: "pool-celebration-experience",
  },
  {
    title: "Anniversaries",
    text: "A private jacuzzi and sauna, a romantically decorated space and breakfast on request.",
    packageSlug: "romantic-spa-experience",
  },
  {
    title: "Romantic getaways",
    text: "Evenings in the jacuzzi and precious time for two, far from the everyday.",
    packageSlug: "romantic-spa-experience",
  },
  {
    title: "Family gatherings",
    text: "Four bedrooms, shared meals from the BBQ and a space where everyone finds their own corner.",
    packageSlug: "private-villa-experience",
  },
  {
    title: "Team building",
    text: "Sports courts, a pool and time together over good food — out of the office, close to the city.",
    packageSlug: "pool-celebration-experience",
  },
];

export const packagesIntro = {
  eyebrow: "Packages",
  title: "Choose the experience that suits you best",
  text: "From exclusive wellness breaks and romantic weekends to family gatherings and unforgettable celebrations — every stay is tailored to your occasion and the way you like to unwind.",
};

export const galleryIntro = {
  eyebrow: "Gallery",
  title: "Imagine mornings filled with calm",
};

export const locationIntro = {
  eyebrow: "Location",
  title: "Close to the city, far from the crowds",
  text: "The villa is in Šušnjari, in the City of Laktaši — only a 15-minute drive from Banja Luka. Getting here is quick and easy, yet the villa feels a world away from the everyday rush.",
};

export const inquiryIntro = {
  eyebrow: "Booking enquiry",
  title: "Don't just book a place. Book an experience.",
  text: "Send us an enquiry for your preferred dates and package — we'll get back to you with availability and all the details. If it's quicker, call us or message us on Viber or WhatsApp.",
};

export const roomsIntro = {
  eyebrow: "Bedrooms",
  title: "Four bedrooms, each with its own character",
  text: "The house has four bedrooms upstairs, each with air conditioning. Tap a photo to see it larger.",
};

/** Bedrooms — in the same order as the photos in `roomImages` (lib/images.ts) */
export const rooms: { name: string; bed: string; features: string[] }[] = [
  {
    name: "Bedroom 1",
    bed: "Double bed",
    features: ["Balcony access", "Adjoining bathroom", "Wardrobe with mirror", "Air conditioning"],
  },
  {
    name: "Bedroom 2",
    bed: "Bed",
    features: ["Gaming corner with monitor", "Desk", "Air conditioning"],
  },
  {
    name: "Bedroom 3",
    bed: "Double bed",
    features: ["Dressing table with lit mirror", "Sliding wardrobe with mirror", "Balcony access", "Air conditioning"],
  },
  {
    name: "Bedroom 4",
    bed: "Double bed",
    features: ["Balcony access", "Large wardrobe and chest of drawers", "Air conditioning"],
  },
];

export const equipmentIntro = {
  eyebrow: "Equipment",
  title: "Everything you need is already here",
  text: "A fully equipped house, summer house and SPA zone — just bring your bags, the rest is waiting for you.",
};

export type EquipmentGroup = {
  key: "kitchen" | "living" | "summer" | "spa" | "rooms" | "outdoor";
  title: string;
  items: string[];
};

export const equipment: EquipmentGroup[] = [
  {
    key: "kitchen",
    title: "House kitchen",
    items: [
      "Bean-to-cup espresso machine with milk system",
      "Built-in oven (Gorenje)",
      "Built-in microwave (Gorenje)",
      "Induction hob",
      "Angled cooker hood",
      "Side-by-side fridge with water and ice dispenser",
      "Dining table for six",
    ],
  },
  {
    key: "living",
    title: "Living room",
    items: ["Large wall-mounted TV", "Electric fireplace", "Leather sofas", "Speaker", "Air conditioning"],
  },
  {
    key: "summer",
    title: "Summer house & BBQ",
    items: [
      "Built-in brick grill and BBQ",
      "Kitchen with oven and hob",
      "Fridge with water dispenser",
      "Drinks cooler",
      "Sound system with speakers",
      "Kitchen island and sink",
      "Long dining table for larger groups",
    ],
  },
  {
    key: "spa",
    title: "SPA zone",
    items: ["Hydromassage jacuzzi", "Finnish sauna (Harvia heater)", "Shower", "Bathroom with lit mirror", "Air conditioning"],
  },
  {
    key: "rooms",
    title: "Bedrooms & bathrooms",
    items: ["Four air-conditioned bedrooms", "Three bathrooms with showers", "Wardrobes with mirrors", "Balconies off three bedrooms"],
  },
  {
    key: "outdoor",
    title: "Grounds",
    items: [
      "Pool with sun loungers and parasols",
      "Rattan lounge set and dining table on the terrace",
      "Table tennis under the pergola",
      "Basketball court",
      "Olive garden",
      "Garage",
    ],
  },
];
