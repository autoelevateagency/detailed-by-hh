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
    work: string;
    about: string;
    contact: string;
    enquire: string;
  };
  hero: {
    line1: string;
    line2: string;
    line3: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
    mediaSlot: string;
  };
  services: {
    label: string;
    title: string;
    items: Array<{
      title: string;
      body: string;
      mediaSlot: string;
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
      mediaSlot: string;
    }>;
  };
  work: {
    label: string;
    title: string;
    captions: {
      exteriorFinish: string;
      wheels: string;
      interior: string;
      exterior: string;
    };
    slots: {
      featured: string;
      wheel: string;
      fullWidth: string;
      interior: string;
      exterior: string;
      before: string;
      after: string;
    };
    beforeAfterNote: string;
  };
  about: {
    label: string;
    title: string;
    mediaSlot: string;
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
