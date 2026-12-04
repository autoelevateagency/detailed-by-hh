export type Locale = "EN" | "UR";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    short: string;
    name: string;
    homeAria: string;
  };
  nav: {
    menu: string;
    close: string;
    home: string;
    services: string;
    process: string;
    testimonials: string;
    about: string;
    contact: string;
    enquire: string;
  };
  hero: {
    brand: string;
    line1: string;
    line2: string;
    line3: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
    mediaAlt: string;
  };
  services: {
    label: string;
    title: string;
    intro: string;
    fromLabel: string;
    note: string;
    cta: string;
    items: Array<{
      index: string;
      title: string;
      body: string;
      price: string;
      features: string[];
      featured?: boolean;
      badge?: string;
    }>;
  };
  process: {
    label: string;
    title: string;
    intro: string;
    stripAria: string;
    hint: string;
    frames: Array<{
      label: string;
      mediaAlt: string;
    }>;
  };
  testimonials: {
    label: string;
    title: string;
    intro: string;
    prev: string;
    next: string;
    items: Array<{
      quote: string;
      name: string;
      detail: string;
      service: string;
    }>;
  };
  about: {
    label: string;
    title: string;
    mediaAlt: string;
    points: Array<{
      title: string;
      body: string;
      emphasis?: boolean;
    }>;
  };
  enquiry: {
    title: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  footer: {
    tagline: string;
    links: {
      exterior: string;
      wheels: string;
      interior: string;
      process: string;
      enquire: string;
    };
    social: {
      brandHandle: string;
      founder: string;
    };
    copy: string;
  };
};
