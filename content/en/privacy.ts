/** Privacy policy (/en/privacy) — translated from content/sr/privacy.ts, same keys. */
import type { PrivacySection } from "@/content/sr/privacy";
import { site } from "@/lib/site";

export const privacy = {
  eyebrow: "Privacy",
  title: "Privacy and cookie policy",
  updatedLabel: "Last updated",
  updated: "8 December 2026",
  intro:
    "We use your data only as far as we need to reply to your enquiry and arrange your stay. We don't sell it, we don't use it for advertising and we don't collect anything we don't need. This page explains in plain words what happens to your data when you use this website.",
  contents: "Contents",
  sections: [
    {
      id: "rukovalac",
      title: "Who is responsible for your data",
      blocks: [
        `The data controller is ${site.name}, ${site.location.village}, ${site.location.municipality}, Bosnia and Herzegovina.`,
        `For any question about your data, call us or message us on Viber or WhatsApp: ${site.phone.display}.`,
      ],
    },
    {
      id: "podaci",
      title: "What we collect and why",
      blocks: [
        {
          list: [
            "Enquiry form: full name, phone number, email (optional), the chosen package or service, preferred date, number of guests and your message. We use them only to reply, send you an offer and arrange your stay. The enquiry reaches us as an email.",
            "WhatsApp and Viber: the button opens the app with a ready-made message — nothing is sent until you send it yourself. The conversation then runs through that service, under its own privacy rules.",
            "Phone calls: we see your number as with any call and use it only to arrange your stay.",
            "Visit statistics (Google Analytics 4) — only if you click “Accept”: which pages are opened, where the visit comes from (e.g. Google search or social media), device and browser type, approximate location (city or country) and clicks on the call, Viber, WhatsApp and enquiry buttons. This data is aggregated and doesn't tell us who you are. Google Analytics 4 does not store IP addresses, and advertising cookies are always off.",
            "Technical data: the server hosting the site (Vercel) logs basic request data — IP address, time and browser type — for security and to keep the site running. These logs are kept briefly and we don't use them to identify you.",
            "Map: Google Maps loads when you reach the “Location” section. Google then receives your IP address and may set its own cookies, as on any site with an embedded map.",
          ],
        },
      ],
    },
    {
      id: "osnov",
      title: "Legal basis",
      blocks: [
        {
          list: [
            "Enquiries, calls and messages — your request: processing is needed to reply and prepare your booking.",
            "Visit statistics — your consent, which you can withdraw at any time (button below, in the cookies section).",
            "Technical data — our legitimate interest in keeping the site secure and working.",
          ],
        },
      ],
    },
    {
      id: "cuvanje",
      title: "How long we keep data",
      blocks: [
        {
          list: [
            "Enquiries and correspondence are kept while we arrange your stay and for no longer than 12 months after the last contact, unless the law requires longer.",
            "Google Analytics data is kept for no longer than 14 months and then deleted automatically.",
            "Your cookie choice stays in your browser until you change or clear it.",
          ],
        },
      ],
    },
    {
      id: "primaoci",
      title: "Who else has access",
      blocks: [
        "We don't sell your data or hand it over to others for their own purposes. We use trusted services that process it only on our behalf, or when you choose them yourself:",
        {
          list: [
            "Vercel — website hosting",
            "Resend — delivering enquiry-form messages to our inbox",
            "Google — visit statistics (with consent only) and the map",
            "Meta (WhatsApp) and Rakuten Viber — only if you message us through those apps",
          ],
        },
        "Some of these services also process data outside Bosnia and Herzegovina (e.g. in the EU and the US), with the safeguards they provide, such as standard contractual clauses.",
      ],
    },
    {
      id: "kolacici",
      title: "Cookies",
      blocks: [
        "Cookies are small files a website stores in your browser. This site works without them — analytics cookies are only set after you click “Accept”. If you click “Decline”, the Google Analytics script isn't loaded at all.",
        {
          table: {
            head: ["Name", "Purpose", "Duration", "When it is set"],
            rows: [
              ["v4m-consent", "Remembers your choice (Accept / Decline)", "Until you clear it", "When you choose; stored in your browser (localStorage), never sent anywhere"],
              ["_ga", "Google Analytics: tells visitors apart", "2 years", "Only after “Accept”"],
              ["_ga_<ID>", "Google Analytics: keeps track of the current visit", "2 years", "Only after “Accept”"],
              ["Google Maps", "Makes the embedded map work", "Per Google's policy", "When the map loads"],
            ],
          },
        },
        { cookieButton: "Change cookie settings" },
      ],
    },
    {
      id: "prava",
      title: "Your rights",
      blocks: [
        "At any time you can ask us what data we hold about you, ask us to correct or delete it, restrict its processing, hand it over to you, or object to its processing. You can withdraw consent for statistics with the button above, with no consequences.",
        `Contact us on ${site.phone.display} (call, Viber or WhatsApp) — we will reply within 30 days at the latest. If you believe your data hasn't been handled properly, you can contact the Personal Data Protection Agency of Bosnia and Herzegovina (azlp.ba).`,
      ],
    },
    {
      id: "sigurnost",
      title: "Security",
      blocks: [
        "The site runs only over an encrypted connection (HTTPS). Enquiries are accessed only by the villa's owners. The site is not intended for people under 16.",
      ],
    },
    {
      id: "izmjene",
      title: "Changes to this policy",
      blocks: ["If we change how we use data, we will update this page and the “last updated” date at the top."],
    },
  ] satisfies PrivacySection[],
};
