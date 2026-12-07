import { features, getFeature } from "@/lib/content";
import { ogSize, renderFeatureImage, renderHomeImage } from "@/lib/og";

export const alt = "A TrueFit feature for tailor shops";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return features.map((feature) => ({ slug: feature.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) return renderHomeImage();
  return renderFeatureImage({
    name: feature.name,
    headline: feature.h1,
    summary: feature.summary,
    icon: feature.icon,
    accent: feature.accent,
  });
}
