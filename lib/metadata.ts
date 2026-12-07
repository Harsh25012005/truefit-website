import type { Metadata } from "next";
import { site } from "./site";

/**
 * Per-page metadata with its own canonical URL, Open Graph and Twitter card.
 *
 * Open Graph is replaced (not merged) by each page, so the shared social image is added
 * here explicitly. Pages that have their own `opengraph-image` file pass `ownImage: true`
 * so that file is used instead.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  ownImage = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  ownImage?: boolean;
}): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title: socialTitle,
      description,
      ...(ownImage ? {} : { images: [image] }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}
