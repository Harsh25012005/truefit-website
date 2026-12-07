/**
 * Structured data (schema.org JSON-LD). Search engines and AI assistants read this to
 * understand what TrueFit is, who makes it and what it costs. Everything here comes from
 * site.ts and content.ts — never add ratings, reviews or numbers that aren't real.
 */
import { extras, features, pricing, type Faq } from "./content";
import { absoluteUrl, hasRealContact, site, socialLinks } from "./site";

type Thing = Record<string, unknown>;

export const ids = {
  organization: absoluteUrl("/#organization"),
  website: absoluteUrl("/#website"),
  app: absoluteUrl("/#app"),
};

export function organizationSchema(): Thing {
  return {
    "@type": "Organization",
    "@id": ids.organization,
    name: site.name,
    ...(site.legalName !== site.name ? { legalName: site.legalName } : {}),
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl("/icon-512.png"), width: 512, height: 512 },
    description: site.longDescription,
    ...(hasRealContact.email ? { email: site.contact.email } : {}),
    ...(hasRealContact.email || hasRealContact.whatsapp
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            availableLanguage: ["English", "Hindi", "Gujarati"],
            ...(hasRealContact.email ? { email: site.contact.email } : {}),
            ...(hasRealContact.whatsapp ? { telephone: `+${site.contact.whatsapp}` } : {}),
          },
        }
      : {}),
    ...(hasRealContact.address
      ? {
          address: {
            "@type": "PostalAddress",
            addressLocality: site.contact.city,
            addressRegion: site.contact.region,
            addressCountry: site.contact.country,
          },
        }
      : {}),
    ...(socialLinks.length ? { sameAs: socialLinks } : {}),
  };
}

export function websiteSchema(): Thing {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: absoluteUrl("/"),
    name: site.name,
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": ids.organization },
  };
}

export function appSchema(): Thing {
  return {
    "@type": "MobileApplication",
    "@id": ids.app,
    name: site.name,
    url: absoluteUrl("/"),
    description: site.longDescription,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Tailor shop management",
    operatingSystem: "Android",
    inLanguage: ["en", "hi", "gu"],
    image: absoluteUrl("/opengraph-image"),
    publisher: { "@id": ids.organization },
    audience: { "@type": "BusinessAudience", audienceType: "Tailor shops and stitching businesses" },
    featureList: [...features.map((f) => `${f.name}: ${f.summary}`), ...extras.map((e) => e.title)],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      description: pricing.label,
      url: absoluteUrl("/pricing"),
    },
    ...(site.app.playStoreUrl ? { downloadUrl: site.app.playStoreUrl, installUrl: site.app.playStoreUrl } : {}),
  };
}

export function faqSchema(faqs: Faq[], path: string): Thing {
  return {
    "@type": "FAQPage",
    "@id": absoluteUrl(`${path}#faq`),
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "FAQPage" | "AboutPage" | "CollectionPage";
}): Thing {
  return {
    "@type": type,
    "@id": absoluteUrl(path),
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: site.language,
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.app },
    dateModified: site.lastUpdated,
  };
}

/** Wraps several schema objects in one JSON-LD graph. */
export function graph(...items: Thing[]) {
  return { "@context": "https://schema.org", "@graph": items };
}
