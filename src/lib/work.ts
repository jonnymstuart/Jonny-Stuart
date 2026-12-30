/**
 * Case-study data for the /work hub and /work/[slug] detail pages.
 * Source design: Figma "Rise website 2026 v1M" (hub 11413:1847, detail 11413:1854).
 *
 * Theming: each study sets three independent surface colours (header band on
 * the detail page, thumbnail background and info panel on the hub). Any of
 * them may be light or dark — components flip text automatically via
 * isDark() in lib/theme.ts.
 */

export type ServiceTag =
  | "website"
  | "app"
  | "design"
  | "custom-code"
  | "low-code"
  | "brand";

export const SERVICE_TAGS: Record<
  ServiceTag,
  { label: string; filterLabel: string; icon: string }
> = {
  website: { label: "Website", filterLabel: "Websites", icon: "website" },
  app: { label: "App", filterLabel: "Apps", icon: "app" },
  design: { label: "Design", filterLabel: "Design", icon: "design" },
  "custom-code": { label: "Custom Code", filterLabel: "Custom Code", icon: "custom-code" },
  "low-code": { label: "Low Code", filterLabel: "Low Code", icon: "low-code" },
  brand: { label: "Brand", filterLabel: "Brand", icon: "brand" },
};

/** Order of the filter pills on the hub, per the design. */
export const FILTER_ORDER: ServiceTag[] = [
  "design",
  "custom-code",
  "brand",
  "website",
  "app",
];

export type CaseTheme = {
  /** Detail page header band background. */
  header: string;
  /** Hub card image-section background. */
  thumb: string;
  /** Hub card info-panel background. */
  panel: string;
};

export type WorkCaseStudy = {
  slug: string;
  client: string;
  summary: string;
  tags: ServiceTag[];
  theme: CaseTheme;
  duration: string;
  stats: { value: string; label: string }[];
  team: string;
  inputTags: ServiceTag[];
  deliverableTags: ServiceTag[];
  techStack: string;
  challenge: string;
  results: string[];
  images: {
    /** Hub card artwork. */
    thumb: string;
    /** Detail hero (defaults to thumb when absent). */
    hero?: string;
    /** Full-width gallery screenshots. */
    gallery: string[];
    /** Two-up colour panels, each with a tall screenshot. */
    panels?: { bg: string; src: string }[];
    caption?: string;
  };
};

export const workCaseStudies: WorkCaseStudy[] = [
  {
    slug: "founderful",
    client: "Founderful",
    summary: "We created a webapp to save the worlds oceans, at scale.",
    tags: ["website", "app", "design", "custom-code"],
    theme: { header: "#e7e6e0", thumb: "#e7e6e0", panel: "#ffffff" },
    duration: "13 weeks",
    stats: [
      { value: "35%", label: "Improved Onboarding Process" },
      { value: "25%", label: "Increase in User Retention" },
      { value: "6,500", label: "Increase in Time Spent on Website" },
    ],
    team: "Delivery manager, technical manager, lead designer, lead developer.",
    inputTags: ["design", "custom-code", "low-code", "brand"],
    deliverableTags: ["website", "app"],
    techStack: "Next j.s, webflow, Sanity",
    challenge:
      "Founderful set out to become Switzerland's leading pre-seed fund, backing founders from day zero. They approached Rise to design and build a digital home that matched the ambition of their fund — fast, confident and founder-friendly.",
    results: [
      "We shipped a complete brand site and application flow in thirteen weeks, with a design system that the internal team now runs without us.",
      "Onboarding completion improved measurably within the first quarter, and the site became the fund's primary channel for inbound founder applications.",
    ],
    images: {
      thumb: "/work/founderful-thumb.png",
      gallery: ["/work/founderful-thumb.png"],
    },
  },
  {
    slug: "only-one",
    client: "Only.one",
    summary: "We created a webapp to save the worlds oceans, at scale.",
    tags: ["app", "design", "brand"],
    theme: { header: "#e9cccc", thumb: "#16294a", panel: "#1c2bb0" },
    duration: "3 weeks",
    stats: [
      { value: "35%", label: "Improved Onboarding Process" },
      { value: "25%", label: "Increase in User Retention" },
      { value: "6,500", label: "Increase in Time Spent on Website" },
    ],
    team: "Delivery manager, technical manager, lead designer, lead developer.",
    inputTags: ["design", "custom-code", "low-code", "brand"],
    deliverableTags: ["website", "app"],
    techStack: "Next j.s, webflow, Sanity",
    challenge:
      "Only.one was founded by Paul Niklen, one of Instagram's most followed wildlife photographers, as a membership community supporting ocean conservation initiatives. The team approached Rise to execute the strategy and design of the platform, working.",
    results: [
      "Only.one was founded by Paul Niklen, one of Instagram's most followed wildlife photographers, as a membership community supporting ocean conservation initiatives. The team approached Rise to execute the strategy and design of the platform, working.",
      "Only.one was founded by Paul Niklen, one of Instagram's most followed wildlife photographers, as a membership community supporting ocean conservation team approached Rise to execute the strategy and design of the platform, working",
    ],
    images: {
      thumb: "/work/onlyone-thumb.jpg",
      gallery: ["/work/onlyone-gallery-1.png", "/work/onlyone-gallery-2.png"],
      panels: [
        { bg: "#34c4ab", src: "/work/onlyone-phone-1.png" },
        { bg: "#273a56", src: "/work/onlyone-phone-2.png" },
      ],
      caption: "Brand guidelines showing logo, colour, font and imagery",
    },
  },
  {
    slug: "selina-advance",
    client: "Selina advance",
    summary: "We created a webapp to save the worlds oceans, at scale.",
    tags: ["app", "design"],
    theme: { header: "#3c2419", thumb: "#3c2419", panel: "#e4e2dc" },
    duration: "8 weeks",
    stats: [
      { value: "35%", label: "Improved Onboarding Process" },
      { value: "25%", label: "Increase in User Retention" },
      { value: "6,500", label: "Increase in Time Spent on Website" },
    ],
    team: "Delivery manager, technical manager, lead designer, lead developer.",
    inputTags: ["design", "custom-code"],
    deliverableTags: ["app"],
    techStack: "Next j.s, webflow, Sanity",
    challenge:
      "Selina Advance came to Rise to rethink how homeowners access the value locked in their property. We designed and shipped the eligibility and application experience end to end.",
    results: [
      "A calm, stepped application flow replaced a long static form, and completion rates rose from the first week of release.",
    ],
    images: {
      thumb: "/work/selina-thumb.png",
      gallery: ["/work/selina-thumb.png"],
    },
  },
];

export function getWorkCaseStudy(slug: string): WorkCaseStudy | undefined {
  return workCaseStudies.find((c) => c.slug === slug);
}
