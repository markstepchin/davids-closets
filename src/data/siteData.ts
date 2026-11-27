/**
 * ─────────────────────────────────────────────────────────────────────────────
 * SITE DATA — the single file every template user edits
 * ─────────────────────────────────────────────────────────────────────────────
 * Business name, contact info, closet types, reviews, and navigation
 * all live here. Components and pages import from this file so you never need
 * to hunt through markup to update your business details.
 *
 * IMPORTANT: also update the `site` field in astro.config.mjs to match your
 * production domain.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const siteData = {
  // ── Business identity ────────────────────────────────────────────────────
  name: "David's Custom Closets",
  tagline: "Custom closets in Spokane and Coeur d'Alene",
  description:
    "Custom reach-in, walk-in, garage, and pantry closets, built and installed in Spokane and Coeur d'Alene",
  homeTitle:
    "David's Custom Closets · Custom closets in Spokane and Coeur d'Alene",
  url: "https://example.com",
  locale: "en_US",

  /** Business / contractor license number. Displayed in the header and footer
   *  as a trust signal. Set to an empty string to hide it. */
  license: "",

  // ── Contact ──────────────────────────────────────────────────────────────
  email: "[EMAIL]",
  phoneForTel: "+15092515430",
  phoneFormatted: "(509) 251-5430",
  years: "[YEARS]",
  serviceArea:
    "Spokane, Spokane Valley, Liberty Lake, Mead, Coeur d'Alene, Post Falls, and Hayden",
  cities: [
    "Spokane",
    "Spokane Valley",
    "Liberty Lake",
    "Mead",
    "Coeur d'Alene",
    "Post Falls",
    "Hayden",
    "Other",
  ],
  legalLine: "This site is a private draft and is not an offer to the public.",
  hours: [] as { days: string; time: string }[],
  emergencyService: "",

  // ── Social media (set to empty string to hide a link) ────────────────────
  socials: {
    facebook: "",
    instagram: "",
    google: "",
  },

  // ── Navigation (add, remove, or reorder as needed) ───────────────────────
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ],

  // ── Closet types ─────────────────────────────────────────────────────────
  closetTypes: [
    {
      name: "Reach-in Closet",
      subhead: "A built-in system for a standard bedroom closet.",
      price: "From $2,000",
      imageKey: "reachIn" as const,
    },
    {
      name: "Walk-in Closet",
      subhead: "Shelves, hanging, and drawers for a full closet room.",
      price: "From $3,500",
      imageKey: "walkIn" as const,
    },
    {
      name: "Garage Solutions",
      subhead: "Wall cabinets and open shelves for tools, gear, and storage.",
      price: "From $2,500",
      imageKey: "garage" as const,
    },
    {
      name: "Pantry Storage",
      subhead: "Fixed shelves and drawers next to the kitchen.",
      price: "From $1,500",
      imageKey: "pantry" as const,
    },
  ],

  // ── Reviews ──────────────────────────────────────────────────────────────
  // Placeholder figures until the Google listing has a real score. Clear
  // rating and count to hide the summary line.
  reviewSummary: {
    rating: "4.7",
    count: "334",
    writeUrl: "",
  },

  reviews: [
    {
      placeholder: false,
      quote:
        "David was extremely professional and a pleasure to work with. He made the entire process easy, helped recommend shelving for our needs, and left our place cleaner than when he got here. Definitely recommend!",
      name: "Mark S",
      tag: "Spokane",
    },
    {
      placeholder: false,
      quote: "Great job on our walkin closet and pantry",
      name: "Robert Johnson",
      tag: "Coeur d'Alene",
    },
    {
      placeholder: false,
      quote:
        "David was willing to stay late and come in over the weekend to get the closets done before our event. Very helpful and made it work with our schedule",
      name: "Samantha Noris",
      tag: "Spokane Valley",
    },
  ],

  // ── About page ───────────────────────────────────────────────────────────
  about: {
    heading: "About David",
    photoAlt: "David kneeling on a dock with a young child, holding a fish",
    story: [
      "David was born and raised in Spokane, and has spent the last 8 years as a carpenter framing houses from the ground up. Walls, floors, roofs, the structure everything else depends on.",
      "After years of building the bones of homes, he wanted to build the part people actually see and use every day. A good closet requires good planning and design, careful measuring, and an install on walls that are never quite square",
      "He can handle the jobs most closet installers can't. If your project needs a wall opened up, a doorway widened, some light demo or reframing, he can take care of it without bringing in another contractor.",
    ],
    lifeHeading: "Life outside work",
    life: "David is married with two kids, and goes to church in Spokane Valley. When he's not on a job, you'll probably find him fishing.",
    licenseLine: "Licensed and insured in Washington, L&I #[number].",
  },

  // ── Trust row (hero) ─────────────────────────────────────────────────────
  trustItems: [{ label: "Serving the Spokane and Coeur d'Alene area" }],

  // ── Copy ─────────────────────────────────────────────────────────────────
  hero: {
    headingLines: ["Custom closets &", "storage solutions"],
    headingMuted: "in the Spokane area.",
    subhead:
      "Reach-in and walk-in closets, garages, pantries, & more. Design & installs for your home",
    imageAlt:
      "Design concept. Walk-in closet with shelves, hanging, and drawers.",
  },
  cta: {
    heading: "Tell us about your closet",
    subhead: "Send a few photos and we will get back to you with a quote.",
    phoneLine: "Or call",
  },
  quotePage: {
    heading: "Request a Free Consultation",
    subhead:
      "We'll reply within one business day to schedule your free in-home or showroom visit.",
    cityPlaceholder: "Spokane, Coeur d'Alene...",
    messagePlaceholder:
      "Tell us about your space — dimensions, current pain points, style preferences, or any questions you have.",
    submit: "Request My Free Consultation",
    callLabel: "Call us —",
    replyLine: "We reply within one business day",
    aside: {
      eyebrow: "Or get in touch directly",
      nextHeading: "What happens next",
      steps: [
        "We reach out within one business day to confirm details and book a time to see the closet.",
        "On-site measure, plus a conversation about how you use the space.",
        "A written quote after we see the closet.",
      ],
    },
    projects: [
      "Walk-In Closet",
      "Reach-In Closet",
      "Master Closet",
      "Kids Closet",
      "Pantry",
      "Garage Storage / Cabinets",
      "Laundry Room",
      "Mudroom / Lockers",
      "Home Office",
      "Murphy Bed",
      "Entertainment Center",
      "Built-Ins / Custom Cabinets",
      "Multiple Rooms",
      "Not Sure Yet",
    ],
    budgets: [
      "Under $1,500",
      "$1,500 – $3,500",
      "$3,500 – $7,500",
      "$7,500 – $15,000",
      "$15,000+",
      "Not Sure Yet",
    ],
    timelines: [
      "Ready Now",
      "Within 1–3 Months",
      "Within 3–6 Months",
      "Just Exploring",
    ],
  },
  successPage: {
    heading: "Thanks. We will get back to you shortly.",
    bodyPrefix: "If you have photos of the closet, text them to",
    bodySuffix: "A phone snapshot is enough.",
  },

  // ── Footer nav ───────────────────────────────────────────────────────────
  footerNav: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLegal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
} as const;

export type SiteData = typeof siteData;
export type ClosetImageKey = (typeof siteData.closetTypes)[number]["imageKey"];
