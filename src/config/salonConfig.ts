import type { SalonConfig } from "./salonConfig.types";

/**
 * MASTER TEMPLATE CONFIGURATION
 * ---------------------------------------------------------------------------
 * Every business detail, piece of copy, price and image path lives in this file.
 * To customise for a new client, edit this file and drop their photos into
 * /public/images using the file names referenced below.
 *
 * Text placeholders: "{salon}" is replaced with `salonName` automatically.
 * All prices, numbers, hours and reviews below are PLACEHOLDERS – replace them
 * with the client's real information before launch.
 */
export const salonConfig: SalonConfig = {
  // ── Brand ────────────────────────────────────────────────────────────────
  salonName: "Maison Luxe Salon",
  seoTitle: "Maison Luxe Salon | Luxury Unisex Salon",
  tagline: "Personalized hair, beauty and grooming for every individual.",
  specialization: "Hair, skin, bridal makeup and grooming for women and men",
  story: [
    "Maison Luxe Salon is a unisex salon built around one idea: you should leave feeling like the most confident version of yourself.",
    "Every visit begins with a conversation. We listen, recommend what suits your features and lifestyle, and take the time to get the details right — whether it is a precise cut, a fresh colour, a glowing facial or your bridal look.",
  ],
  // Leave as "" to hide. Only add a line you can stand behind, e.g. "Serving the neighbourhood since 2012."
  experienceText: "",

  colors: {
    obsidian: "#111111",
    ivory: "#F8F5F0",
    gold: "#C8A97E",
    goldDeep: "#8A6B3E",
    beige: "#E8DED2",
  },

  // ── Contact & location ───────────────────────────────────────────────────
  currencySymbol: "₹",
  whatsappNumber: "919999999999",
  phoneNumber: "+919999999999",
  phoneDisplay: "+91 99999 99999",
  address: "12, Example Street, Your Locality, Your City – 000000",
  businessHours: [
    { days: "Monday – Saturday", hours: "10:00 AM – 8:00 PM" },
    { days: "Sunday", hours: "11:00 AM – 6:00 PM" },
  ],
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Maison+Luxe+Salon",
  // Paste the "src" value from Google Maps → Share → Embed a map. Empty = address card fallback.
  googleMapsEmbedUrl: "",
  // Empty = Instagram links are hidden everywhere.
  instagramUrl: "",

  // ── Images (place files in /public/images) ───────────────────────────────
  heroImage: "/images/hero.jpg",
  aboutImage: "/images/about.jpg",

  // ── Optional sections ────────────────────────────────────────────────────
  sections: {
    showGallery: true,
    showTeam: false,
    showReviews: true,
  },

  // ── Navigation ───────────────────────────────────────────────────────────
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery", requires: "showGallery" },
    { label: "Reviews", href: "#reviews", requires: "showReviews" },
    { label: "Contact", href: "#contact" },
  ],

  // ── Service cards (also feed the booking dropdown) ───────────────────────
  serviceCategories: [
    {
      id: "haircut-styling",
      title: "Haircut & Styling",
      description: "Precision cuts, blow-dries and finishing for every hair type.",
      image: "/images/service-1.jpg",
      startingPrice: 500,
    },
    {
      id: "hair-coloring",
      title: "Hair Coloring",
      description: "Global colour, highlights and balayage in shades that suit you.",
      image: "/images/service-2.jpg",
      startingPrice: 2500,
    },
    {
      id: "skin-facial",
      title: "Skin & Facial Treatments",
      description: "Facials and skin rituals chosen around your skin's needs.",
      image: "/images/service-3.jpg",
      startingPrice: 1200,
    },
    {
      id: "bridal-makeup",
      title: "Bridal Makeup",
      description: "Considered bridal and occasion looks, trial included on request.",
      image: "/images/service-4.jpg",
      startingPrice: 8000,
    },
    {
      id: "manicure-pedicure",
      title: "Manicure & Pedicure",
      description: "Meticulous hand and foot care with a clean, polished finish.",
      image: "/images/service-5.jpg",
      startingPrice: 700,
    },
    {
      id: "mens-grooming",
      title: "Men's Grooming",
      description: "Sharp haircuts, beard shaping and grooming essentials.",
      image: "/images/service-6.jpg",
      startingPrice: 300,
    },
  ],

  // ── Price menu (tabs + rows are fully data-driven) ───────────────────────
  priceMenu: [
    {
      id: "hair",
      label: "Hair",
      items: [
        { name: "Haircut & Blow-dry", note: "45 min", price: 800 },
        { name: "Hair Wash & Blow-dry", note: "30 min", price: 500 },
        { name: "Hair Spa", note: "60 min", price: 1800 },
        { name: "Global Hair Colour", note: "Length-based", price: 2500 },
        { name: "Highlights / Balayage", note: "Consultation first", price: 4500 },
        { name: "Keratin Smoothing", note: "Length-based", price: 6000 },
      ],
    },
    {
      id: "skin",
      label: "Skin",
      items: [
        { name: "Classic Facial", note: "45 min", price: 1200 },
        { name: "Deep Cleansing Facial", note: "60 min", price: 1800 },
        { name: "Brightening Facial", note: "60 min", price: 2200 },
        { name: "Clean-up", note: "30 min", price: 800 },
        { name: "Threading – Eyebrows", price: 60 },
        { name: "Full Face Threading", price: 250 },
      ],
    },
    {
      id: "makeup",
      label: "Makeup",
      items: [
        { name: "Party Makeup", note: "60 min", price: 3500 },
        { name: "Engagement Makeup", note: "90 min", price: 6000 },
        { name: "Bridal Makeup", note: "Trial available on request", price: 8000 },
        { name: "Saree Draping", price: 700 },
        { name: "Hairstyling for Occasions", price: 1500 },
      ],
    },
    {
      id: "nails",
      label: "Nails",
      items: [
        { name: "Classic Manicure", note: "40 min", price: 700 },
        { name: "Classic Pedicure", note: "50 min", price: 900 },
        { name: "Spa Pedicure", note: "60 min", price: 1400 },
        { name: "Gel Polish", price: 800 },
        { name: "Nail Art", note: "Per design", price: "On request" },
      ],
    },
    {
      id: "mens",
      label: "Men's Grooming",
      items: [
        { name: "Men's Haircut", note: "30 min", price: 300 },
        { name: "Beard Trim & Shape", note: "20 min", price: 200 },
        { name: "Haircut & Beard", note: "45 min", price: 450 },
        { name: "Head Massage", note: "20 min", price: 350 },
        { name: "Men's Facial", note: "45 min", price: 1000 },
        { name: "Hair Colour", price: 700 },
      ],
    },
  ],

  // ── Gallery (used when sections.showGallery = true) ──────────────────────
  galleryItems: [
    { src: "/images/gallery-1.jpg", alt: "Hair styling result", category: "Hair" },
    { src: "/images/gallery-2.jpg", alt: "Bridal makeup look", category: "Bridal" },
    { src: "/images/gallery-3.jpg", alt: "Nail care finish", category: "Nails" },
    { src: "/images/gallery-4.jpg", alt: "Hair colour result", category: "Hair" },
    { src: "/images/gallery-5.jpg", alt: "Glowing skin after facial", category: "Skin" },
    { src: "/images/gallery-6.jpg", alt: "Occasion makeup look", category: "Bridal" },
    { src: "/images/gallery-7.jpg", alt: "Men's grooming result", category: "Men" },
    { src: "/images/gallery-8.jpg", alt: "Salon interior", category: "Salon" },
    { src: "/images/gallery-9.jpg", alt: "Manicure detail", category: "Nails" },
  ],

  // ── Team (used when sections.showTeam = true) ────────────────────────────
  team: [
    { name: "Stylist Name", specialization: "Hair Styling & Colour", image: "/images/team-1.jpg" },
    { name: "Stylist Name", specialization: "Bridal & Makeup Artistry", image: "/images/team-2.jpg" },
    { name: "Stylist Name", specialization: "Skin & Facial Therapy", image: "/images/team-3.jpg" },
    { name: "Stylist Name", specialization: "Men's Grooming", image: "/images/team-4.jpg" },
  ],

  // ── Reviews (paste real Google reviews here) ─────────────────────────────
  reviews: [
    {
      name: "Customer Name",
      rating: 5,
      text: "Replace this text with a real customer review. Keep it short and in the customer's own words.",
    },
    {
      name: "Customer Name",
      rating: 5,
      text: "Replace this text with a real customer review. Keep it short and in the customer's own words.",
    },
    {
      name: "Customer Name",
      rating: 5,
      text: "Replace this text with a real customer review. Keep it short and in the customer's own words.",
    },
  ],

  // ── Booking time slots ───────────────────────────────────────────────────
  timeSlots: [
    { label: "Morning", hint: "10 AM – 12 PM" },
    { label: "Afternoon", hint: "12 PM – 4 PM" },
    { label: "Evening", hint: "4 PM – 8 PM" },
  ],

  // ── All visible copy ─────────────────────────────────────────────────────
  content: {
    nav: {
      bookCta: "Book on WhatsApp",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      headline: "Where Beauty Meets",
      headlineAccent: "Confidence.",
      subheading: "Personalized hair, beauty, and grooming services tailored for you.",
      primaryCta: "Book on WhatsApp",
      secondaryCta: "View Price Menu",
    },
    about: {
      eyebrow: "About the Salon",
      heading: "Your Beauty. Our Passion.",
      specializationLabel: "Specialising in",
      cta: "Explore Services",
      imageAlt: "Inside the salon",
    },
    services: {
      eyebrow: "Services",
      heading: "Crafted around you",
      subheading: "Choose a service to begin your inquiry — we will confirm the details on WhatsApp.",
      startingFrom: "Starting from",
      cta: "Book This Service",
    },
    menu: {
      eyebrow: "Price Menu",
      heading: "Service price menu",
      subheading: "Transparent pricing for our most-requested services.",
      note: "Final price may vary with hair length, density and product choice. We will confirm it with you before your visit.",
    },
    gallery: {
      eyebrow: "Gallery",
      heading: "Our work",
      subheading: "A look at the results and the space.",
      allLabel: "All",
      close: "Close",
      previous: "Previous image",
      next: "Next image",
    },
    team: {
      eyebrow: "Our Team",
      heading: "The people behind the chair",
      subheading: "Meet the specialists who will look after you.",
    },
    reviews: {
      eyebrow: "Reviews",
      heading: "Kind words from our clients",
      subheading: "What our customers say about their experience.",
    },
    booking: {
      eyebrow: "Appointment Inquiry",
      heading: "Request your appointment",
      subheading: "Tell us what you need and when. We will receive your inquiry on WhatsApp and confirm your exact slot.",
      steps: [
        "Fill in your details",
        "Your message opens in WhatsApp, ready to send",
        "Our team replies to confirm your slot",
      ],
      labels: {
        name: "Full name",
        phone: "Phone number",
        service: "Service",
        date: "Preferred date",
        time: "Preferred time",
        notes: "Additional notes",
      },
      placeholders: {
        name: "Your full name",
        phone: "e.g. 98765 43210",
        service: "Select a service",
        notes: "Hair length, occasion, anything we should know",
      },
      optional: "Optional",
      errors: {
        name: "Please enter your full name.",
        phone: "Please enter a valid phone number.",
        date: "Please choose today or a future date.",
      },
      submit: "Send Inquiry on WhatsApp",
      privacyNote: "Your details are only used to prepare your WhatsApp message.",
      confirmation:
        "Your inquiry is ready in WhatsApp. The salon team will confirm your exact slot shortly.",
      reopen: "Open WhatsApp again",
      message: {
        intro: "Hello {salon}, I would like to request an appointment.",
        name: "Name",
        phone: "Phone",
        service: "Service",
        date: "Preferred date",
        time: "Preferred time",
        notes: "Notes",
      },
    },
    contact: {
      eyebrow: "Visit Us",
      heading: "Location & contact",
      subheading: "Walk in, call, or message us on WhatsApp.",
      addressLabel: "Address",
      phoneLabel: "Phone",
      hoursLabel: "Business hours",
      callCta: "Call Now",
      whatsappCta: "Chat on WhatsApp",
      directionsCta: "Get Directions",
      mapTitle: "Salon location map",
    },
    floating: {
      whatsappLabel: "Chat on WhatsApp",
      call: "Call Now",
      book: "Book on WhatsApp",
    },
    footer: {
      quickLinks: "Explore",
      hours: "Hours",
      contact: "Contact",
      instagram: "Instagram",
      rights: "All rights reserved.",
    },
    generalWhatsappMessage: "Hello {salon}, I would like to know more about your services.",
  },
};

export default salonConfig;
