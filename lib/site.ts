/**
 * Site-wide settings. Everything marked TODO is a placeholder: fill it in before the
 * site goes live (see README.md → "Before you launch").
 */

/** The live address. NEXT_PUBLIC_SITE_URL overrides it, e.g. once there is a custom domain. */
const DEFAULT_URL = "https://truefitfortailor.vercel.app";

export const site = {
  name: "TrueFit",
  /** Used in <title> on the home page and in social cards. */
  title: "TrueFit — Tailor Shop Management App for Measurements, Orders & Payments",
  tagline: "Tailor shop management app",
  /** Meta description (keep it under ~160 characters). */
  description:
    "TrueFit helps tailor shops save client measurements, track orders and deliveries, record cash & UPI payments and send WhatsApp updates. Free in early access.",
  /** Longer description for structured data and llms.txt. */
  longDescription:
    "TrueFit is an Android app for tailor shops. It saves client measurements, manages stitching orders and delivery dates, records cash and UPI payments, tracks staff wages and earnings, and sends WhatsApp updates to clients — in English, Hindi or Gujarati, even without internet.",
  /**
   * Used for canonical URLs, the sitemap, robots.txt, social cards and structured data.
   * To change it, set NEXT_PUBLIC_SITE_URL in the hosting settings — no trailing slash.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_URL).replace(/\/+$/, ""),
  locale: "en_IN",
  language: "en-IN",
  /** Date the site content was last reviewed (YYYY-MM-DD). Shown in sitemap and llms.txt. */
  lastUpdated: "2026-12-07",
  /** Year shown in the footer copyright line. */
  copyrightYear: "2026",
  contact: {
    /** TODO(before launch): support email */
    email: "hello@your-domain.com",
    /** TODO(before launch): WhatsApp number with country code, digits only (e.g. 919876543210) */
    whatsapp: "910000000000",
    /** TODO(before launch): how the number should be shown */
    whatsappDisplay: "+91 00000 00000",
    /** TODO(before launch): city / state shown in the footer and structured data */
    city: "Your city",
    region: "Your state",
    country: "IN",
  },
  /** TODO(before launch): company or owner name used in Privacy Policy and Terms. */
  legalName: "TrueFit",
  /** TODO(optional): public profile links (used for Google "sameAs"). Leave empty to hide. */
  social: {
    instagram: "" as string,
    youtube: "" as string,
    facebook: "" as string,
    x: "" as string,
    linkedin: "" as string,
  },
  app: {
    platform: "Android",
    /** TODO(after Play Store launch): paste the Play Store link to show a download button. */
    playStoreUrl: "" as string,
    packageId: "com.truefit.app",
    languages: ["English", "Hindi", "Gujarati"],
  },
} as const;

export const socialLinks = Object.values(site.social).filter(Boolean) as string[];

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const whatsappLink = `https://wa.me/${site.contact.whatsapp}`;

/** False while a contact detail is still the placeholder, so it is left out of the page and structured data. */
export const hasRealContact = {
  email: !site.contact.email.endsWith("@your-domain.com"),
  whatsapp: !/^910+$/.test(site.contact.whatsapp),
  address: site.contact.city !== "Your city",
};
