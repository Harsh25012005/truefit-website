import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Phone, featureScreens } from "@/components/phone";
import { JoinSection, TrustRow } from "@/components/sections";
import { Badge, Container, IconTile, SectionHeading, accentStyles, cn } from "@/components/ui";
import { WaitlistForm } from "@/components/waitlist-form";
import { features, getFeature } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from "@/lib/schema";

export function generateStaticParams() {
  return features.map((feature) => ({ slug: feature.slug }));
}

export async function generateMetadata({ params }: PageProps<"/features/[slug]">) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) return {};
  return pageMetadata({
    title: feature.metaTitle,
    description: feature.metaDescription,
    path: `/features/${feature.slug}`,
    ownImage: true,
  });
}

export default async function FeaturePage({ params }: PageProps<"/features/[slug]">) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) notFound();

  const path = `/features/${feature.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: feature.name, path },
  ];
  const { screen: Screen, label } = featureScreens[feature.slug];
  const others = features.filter((f) => f.slug !== feature.slug);
  const accent = accentStyles[feature.accent];

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: feature.metaTitle, description: feature.metaDescription }),
          breadcrumbSchema(crumbs),
          faqSchema(feature.faqs, path),
        )}
      />

      {/* Hero */}
      <section aria-labelledby="feature-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_70%_at_70%_20%,#000_25%,transparent_75%)]"
        />
        <Container className="relative grid items-center gap-14 pt-10 pb-20 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
          <div>
            <Breadcrumbs items={crumbs} />
            <div className="mt-9 flex items-center gap-3">
              <IconTile icon={feature.icon} accent={feature.accent} size={44} />
              <span className={cn("font-semibold", accent.text)}>{feature.name}</span>
            </div>
            <h1 id="feature-title" className="text-display mt-6 text-[2.6rem] text-balance text-ink sm:text-6xl lg:text-[4.1rem]">
              {feature.h1}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">{feature.intro}</p>
            <WaitlistForm className="mt-9 max-w-lg" />
            <TrustRow align="left" className="px-1" />
          </div>
          <div className="relative flex justify-center lg:justify-end lg:pr-6">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 size-[32rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235_/_0.14),transparent)] lg:left-[60%]"
            />
            <Phone label={label}>
              <Screen />
            </Phone>
          </div>
        </Container>
      </section>

      {/* Highlights */}
      <section aria-labelledby="highlights-title" className="border-y border-line bg-surface/50 py-24 sm:py-32 lg:py-40">
        <Container>
          <SectionHeading
            id="highlights-title"
            eyebrow={<Badge icon={feature.icon}>What you get</Badge>}
            title={`${feature.name} in TrueFit`}
            description={feature.summary}
          />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {feature.highlights.map((h) => (
              <div key={h.title} data-reveal="" className="rounded-3xl border border-line bg-surface p-7">
                <IconTile icon={h.icon} accent={feature.accent} size={44} className="rounded-xl" />
                <h3 className="mt-5 text-lg font-bold tracking-tight text-ink">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{h.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps-title" className="py-24 sm:py-32 lg:py-40">
        <Container>
          <SectionHeading
            id="steps-title"
            eyebrow={<Badge icon="bolt">How it works</Badge>}
            title="Three steps. That's it."
          />
          <ol className="relative mt-16 grid gap-5 md:grid-cols-3">
            <span
              aria-hidden="true"
              className="absolute top-12 right-[16%] left-[16%] hidden border-t-2 border-dashed border-brand-200 md:block"
            />
            {feature.steps.map((step, i) => (
              <li key={step.title} data-reveal="" style={{ "--reveal-delay": `${i * 140}ms` } as CSSProperties} className="relative rounded-card border border-line bg-surface p-7">
                <span className="flex size-11 items-center justify-center rounded-full bg-ink text-base font-extrabold text-white ring-8 ring-canvas">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="feature-faq-title" className="border-y border-line bg-surface/50 py-24 sm:py-32 lg:py-40">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <Badge icon="asterisk">FAQ</Badge>
            <h2 id="feature-faq-title" className="text-heading mt-6 text-[2.25rem] text-balance text-ink sm:text-5xl">
              Questions about {feature.name.toLowerCase()}
            </h2>
            <p className="mt-5 text-lg text-muted">
              More answers on the{" "}
              <Link href="/faq" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800">
                FAQ page
              </Link>
              .
            </p>
          </div>
          <FaqList faqs={feature.faqs} openFirst />
        </Container>
      </section>

      {/* More features */}
      <section aria-labelledby="more-title" className="pt-24 sm:pt-32 lg:pt-40">
        <Container>
          <SectionHeading
            id="more-title"
            title="More in TrueFit"
            description="Every feature works together, so an order's measurements, payments and reminders are always in one place."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((f) => (
              <li key={f.slug}>
                <Link
                  href={`/features/${f.slug}`}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-surface p-5 transition-[border-color,box-shadow] hover:border-line-strong"
                >
                  <IconTile icon={f.icon} accent={f.accent} size={44} className="rounded-xl" />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-bold text-ink">
                      {f.name}
                      <Icon
                        name="arrowRight"
                        size={15}
                        strokeWidth={2.4}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">{f.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <JoinSection />
    </>
  );
}
