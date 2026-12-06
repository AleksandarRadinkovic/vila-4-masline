import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const PhoneIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 5 5l1.3-2 4 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);

export const ViberIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3c4.8 0 8 2.3 8 7.2 0 4.6-3 7-8 7-1 0-1.9-.1-2.7-.3L6 19.5v-3.3C4.6 15 4 13 4 10.2 4 5.3 7.2 3 12 3Z" />
    <path d="M9.4 7.6c.3-.3.8-.3 1 0l.8 1.1c.2.3.2.7-.1 1l-.4.4c.4 1 1.2 1.8 2.2 2.2l.4-.4c.3-.3.7-.3 1-.1l1.1.8c.3.2.3.7 0 1-.6.7-1.5 1-2.4.6a7 7 0 0 1-3.9-3.9c-.3-.9-.1-1.8.6-2.4Z" />
  </svg>
);

export const WhatsAppIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 20l1.2-3.8A8 8 0 1 1 8 19l-4 1Z" />
    <path d="M9.2 8.3c.2-.4.6-.4.8-.1l.7 1.4c.1.3 0 .6-.2.8l-.4.4c.5 1 1.3 1.8 2.3 2.3l.4-.4c.2-.2.5-.3.8-.2l1.4.7c.3.2.3.6-.1.8-.6.5-1.4.7-2.2.4a6.4 6.4 0 0 1-3.8-3.8c-.3-.8-.1-1.6.3-2.3Z" />
  </svg>
);

export const MailIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const ArrowIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const CheckIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const MinusIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 12h12" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ChevronIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const InstagramIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </svg>
);

export const FacebookIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.5c0-.3.2-.5.5-.5Z" />
  </svg>
);

/* Ikone sadržaja — tanke linije, u stilu loga */
export const SpaIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 14h18v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2Z" />
    <path d="M8 10c0-1.5 1-1.5 1-3s-1-1.5-1-3M12 10c0-1.5 1-1.5 1-3s-1-1.5-1-3M16 10c0-1.5 1-1.5 1-3s-1-1.5-1-3" />
  </svg>
);
export const PoolIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 17c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1" />
    <path d="M3 13c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1" />
    <path d="M8 11V5a2 2 0 0 1 4 0M14 11V5a2 2 0 0 1 4 0M8 8h6" />
  </svg>
);
export const GrillIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 10h16a8 8 0 0 1-16 0Z" />
    <path d="m8 17-2 4M16 17l2 4M9 7c0-1 1-1 1-2.5M13 7c0-1 1-1 1-2.5" />
  </svg>
);
export const CourtIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5v17M6 5.5a10 10 0 0 1 0 13M18 5.5a10 10 0 0 0 0 13" />
  </svg>
);
export const HouseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3.5 11 12 4l8.5 7" />
    <path d="M5.5 9.5V20h13V9.5M10 20v-5h4v5" />
  </svg>
);
