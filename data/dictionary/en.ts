import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Detailed by HH | Professional Car Detailing, UK",
    description:
      "Detailed by HH is a founder-led professional car detailing brand in the UK. Fully insured. Precision. Perfection. Protection.",
  },
  brand: {
    short: "HH",
    name: "DETAILED BY HH",
    homeAria: "Detailed by HH home",
  },
  nav: {
    menu: "Menu",
    close: "Close",
    home: "Home",
    services: "Services",
    process: "The Process",
    work: "Our Work",
    about: "About",
    contact: "Contact",
    enquire: "Enquire now",
  },
  hero: {
    line1: "Precision.",
    line2: "Perfection.",
    line3: "Protection.",
    body: "Professional car detailing with a focus on precision, care and every finishing detail.",
    ctaPrimary: "Enquire now",
    ctaSecondary: "Explore the work",
    mediaSlot: "Hero photograph: customer vehicle, dark setting",
  },
  services: {
    label: "The services",
    title: "The art is in every detail.",
    items: [
      {
        title: "Exterior detailing",
        body: "Washing, snow foam, shampoo application and vehicle cleaning.",
        mediaSlot: "Snow foam / shampoo wash",
      },
      {
        title: "Wheel & alloy care",
        body: "Wheel cleaning, brushes and product application.",
        mediaSlot: "Wheel and alloy close-up",
      },
      {
        title: "Interior refresh",
        body: "Interior cleaning and refresh.",
        mediaSlot: "Interior refresh",
      },
      {
        title: "Detailing process & finish",
        body: "The care, products and process behind a clean finished vehicle.",
        mediaSlot: "Products and finish",
      },
    ],
  },
  process: {
    label: "Behind the detail",
    title: "Every detail has a process.",
    intro:
      "The satisfying part is the work itself. Foam, shampoo, brushes and microfibre, from start to finish.",
    stripAria: "Process film strip, scroll horizontally",
    hint: "Scroll the strip",
    frames: [
      { label: "Snow foam", mediaSlot: "Video: snow foam" },
      { label: "Shampoo", mediaSlot: "Video: shampoo wash" },
      { label: "Bucket fill", mediaSlot: "Video: bucket filling" },
      { label: "Wheels", mediaSlot: "Video: wheel cleaning" },
      { label: "Pressure wash", mediaSlot: "Video: pressure washing" },
      { label: "Brushes", mediaSlot: "Video: brushes close-up" },
      { label: "Interior", mediaSlot: "Video: interior refresh" },
    ],
  },
  work: {
    label: "The portfolio",
    title: "The finished standard.",
    captions: {
      exteriorFinish: "Exterior finish",
      wheels: "Wheels",
      interior: "Interior",
      exterior: "Exterior",
    },
    slots: {
      featured: "Featured finished vehicle",
      wheel: "Wheel detail",
      fullWidth: "Full-width: customer vehicle",
      interior: "Interior result",
      exterior: "Exterior result",
      before: "Before (real photo only)",
      after: "After (same vehicle)",
    },
    beforeAfterNote:
      "Only add a before and after when both photographs are of the same vehicle.",
  },
  about: {
    label: "Detailed by HH",
    title: "Personal attention. Professional detailing.",
    mediaSlot: "Portrait of Harry Hallam",
    points: [
      {
        title: "Precision",
        body: "A focus on attention to detail.",
      },
      {
        title: "Professional care",
        body: "Professional car detailing, founded and run by Harry Hallam.",
      },
      {
        title: "Fully insured",
        body: "Stated on the Detailed by HH profile.",
        emphasis: true,
      },
    ],
  },
  enquiry: {
    title: "Let’s give your vehicle the attention it deserves.",
    body: "Looking for professional car detailing? Get in touch with Harry to discuss your vehicle and detailing requirements.",
    ctaPrimary: "Get in touch",
    ctaSecondary: "Visit Instagram",
  },
  footer: {
    tagline: "Precision. Perfection. Protection. Professional car detailing, UK.",
    links: {
      exterior: "Exterior detailing",
      wheels: "Wheel & alloy care",
      interior: "Interior refresh",
      process: "Process & finish",
      enquire: "Enquire now",
    },
    social: {
      brandHandle: "@detailedbyhh",
      founder: "Harry Hallam",
    },
    copy: "© 2026 Detailed by HH. All rights reserved.",
  },
};
