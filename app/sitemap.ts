import type { MetadataRoute } from "next";
import { features } from "@/lib/content";
import { absoluteUrl, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = site.lastUpdated;
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/features"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...features.map((f) => ({
      url: absoluteUrl(`/features/${f.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: absoluteUrl("/pricing"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/faq"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/privacy"), lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms"), lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
