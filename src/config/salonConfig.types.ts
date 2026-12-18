export type SectionFlag = "showGallery" | "showTeam" | "showReviews";

export interface NavLink {
  label: string;
  /** In-page anchor, e.g. "#about" */
  href: string;
  /** Hide this link when the matching section toggle is false */
  requires?: SectionFlag;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  /** Leave undefined to hide the "starting from" price */
  startingPrice?: number;
}

export interface PriceMenuItem {
  name: string;
  note?: string;
  /** A number is formatted with the currency symbol; a string is shown as written (e.g. "On request") */
  price: number | string;
}

export interface PriceMenuCategory {
  id: string;
  label: string;
  items: PriceMenuItem[];
}

export interface GalleryItem {
  src: string;
  alt: string;
  category: string;
}

export interface TeamMember {
  name: string;
  specialization: string;
  image: string;
}

export interface Review {
  name: string;
  rating: number;
  text: string;
  /** Optional small label, e.g. "Google Review" */
  source?: string;
}

export interface BusinessHour {
  days: string;
  hours: string;
}

export interface TimeSlot {
  label: string;
  hint?: string;
}

export interface SalonConfig {
  salonName: string;
  /** Browser tab title */
  seoTitle: string;
  tagline: string;
  specialization: string;
  story: string[];
  /** Rendered only when non-empty */
  experienceText: string;

  colors: {
    obsidian: string;
    ivory: string;
    gold: string;
    /** Darker gold used for small text on light backgrounds (accessibility) */
    goldDeep: string;
    beige: string;
  };

  currencySymbol: string;
  /** International format, digits only, no "+" (e.g. 919876543210) */
  whatsappNumber: string;
  /** Dialable number for tel: links (e.g. +919876543210) */
  phoneNumber: string;
  phoneDisplay: string;
  address: string;
  businessHours: BusinessHour[];
  googleMapsUrl: string;
  /** Leave empty to show an address card instead of the embedded map */
  googleMapsEmbedUrl: string;
  /** Leave empty to hide Instagram links */
  instagramUrl: string;

  heroImage: string;
  aboutImage: string;

  sections: Record<SectionFlag, boolean>;

  navLinks: NavLink[];
  serviceCategories: ServiceCategory[];
  priceMenu: PriceMenuCategory[];
  galleryItems: GalleryItem[];
  team: TeamMember[];
  reviews: Review[];
  timeSlots: TimeSlot[];

  content: {
    nav: { bookCta: string; openMenu: string; closeMenu: string };
    hero: {
      headline: string;
      headlineAccent: string;
      subheading: string;
      primaryCta: string;
      secondaryCta: string;
    };
    about: {
      eyebrow: string;
      heading: string;
      specializationLabel: string;
      cta: string;
      imageAlt: string;
    };
    services: {
      eyebrow: string;
      heading: string;
      subheading: string;
      startingFrom: string;
      cta: string;
    };
    menu: { eyebrow: string; heading: string; subheading: string; note: string };
    gallery: {
      eyebrow: string;
      heading: string;
      subheading: string;
      allLabel: string;
      close: string;
      previous: string;
      next: string;
    };
    team: { eyebrow: string; heading: string; subheading: string };
    reviews: { eyebrow: string; heading: string; subheading: string };
    booking: {
      eyebrow: string;
      heading: string;
      subheading: string;
      steps: string[];
      labels: {
        name: string;
        phone: string;
        service: string;
        date: string;
        time: string;
        notes: string;
      };
      placeholders: {
        name: string;
        phone: string;
        service: string;
        notes: string;
      };
      optional: string;
      errors: {
        name: string;
        phone: string;
        date: string;
      };
      submit: string;
      privacyNote: string;
      confirmation: string;
      reopen: string;
      message: {
        intro: string;
        name: string;
        phone: string;
        service: string;
        date: string;
        time: string;
        notes: string;
      };
    };
    contact: {
      eyebrow: string;
      heading: string;
      subheading: string;
      addressLabel: string;
      phoneLabel: string;
      hoursLabel: string;
      callCta: string;
      whatsappCta: string;
      directionsCta: string;
      mapTitle: string;
    };
    floating: { whatsappLabel: string; call: string; book: string };
    footer: {
      quickLinks: string;
      hours: string;
      contact: string;
      instagram: string;
      rights: string;
    };
    generalWhatsappMessage: string;
  };
}
