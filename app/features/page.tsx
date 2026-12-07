import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Phone, featureScreens } from "@/components/phone";
import { JoinSection } from "@/components/sections";
import { Badge, ButtonLink, Container, IconTile, SectionHeading, accentStyles, cn } from "@/components/ui";
import { aiAssistant, extras, features } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

const title = "Features: Measurements, Orders, Billing, WhatsApp & Staff";
const description =
  "Everything in the TrueFit tailor shop app: measurements, orders and deliveries, cash and UPI payments, WhatsApp updates, staff wages and revenue reports.";
const path = "/features";

export const metadata = pageMetadata({ title, description, path });

export default function FeaturesPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Features", path },
  ];
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: title, description, type: "CollectionPage" }),
          breadcrumbSchema(crumbs),
          {
            "@type": "ItemList",
            name: "TrueFit features",
            itemListElement: features.map((f, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: f.name,
              description: f.summary,
              url: absoluteUrl(`/features/${f.slug}`),
            })),
          },
        )}
      />

      <section aria-labelledby="features-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,#000_25%,transparent_75%)]"
        />
        <Container className="relative pt-10 pb-16 sm:pt-14">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <Badge icon="sparkles">Features</Badge>
            <h1 id="features-title" className="text-display mt-7 text-[2.75rem] text-balance text-ink sm:text-6xl lg:text-7xl">
              Every part of your tailor shop, in one app.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
              TrueFit covers the whole job — from taking measurements to getting paid — and it works in English, Hindi
              and Gujarati, even without internet.
            </p>
          </div>
          <nav aria-label="Features on this page" className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2">
            {features.map((f) => (
              <a
                key={f.slug}
                href={`#${f.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
              >
                <Icon name={f.icon} size={16} strokeWidth={2} className={accentStyles[f.accent].text} />
                {f.name}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <div className="border-t border-line">
        {features.map((feature, i) => {
          const { screen: Screen, label } = featureScreens[feature.slug];
          const flip = i % 2 === 1;
          return (
            <section
              key={feature.slug}
              id={feature.slug}
              aria-labelledby={`${feature.slug}-title`}
              className={cn("scroll-mt-24 border-b border-line py-24 sm:py-32", flip && "bg-surface/50")}
            >
              <Container className="grid items-center gap-14 lg:grid-cols-2">
                <div data-reveal={flip ? "right" : "left"} className={cn(flip && "lg:order-2")}>
                  <IconTile icon={feature.icon} accent={feature.accent} size={48} />
                  <h2
                    id={`${feature.slug}-title`}
                    className="text-heading mt-6 text-[2rem] text-balance text-ink sm:text-[2.75rem]"
                  >
                    {feature.name}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{feature.intro}</p>
                  <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {feature.highlights.map((h) => (
                      <li key={h.title} className="flex items-start gap-2.5 font-medium text-ink-2">
                        <Icon
                          name="check"
                          size={18}
                          strokeWidth={2.6}
                          className={cn("mt-0.5 shrink-0", accentStyles[feature.accent].text)}
                        />
                        {h.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9">
                    <ButtonLink href={`/features/${feature.slug}`} variant="dark" arrow>
                      More about {feature.name.toLowerCase()}
                    </ButtonLink>
                  </div>
                </div>
                <div data-reveal="zoom" className={cn("relative flex h-[30rem] justify-center overflow-hidden sm:h-[34rem]", flip && "lg:order-1")}>
                  <div className="fade-bottom absolute inset-0 flex justify-center pt-2">
                    <Phone label={label}>
                      <Screen />
                    </Phone>
                  </div>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="extras-title" className="py-24 sm:py-32 lg:py-40">
        <Container>
          <SectionHeading
            id="extras-title"
            eyebrow={<Badge icon="store">In every shop</Badge>}
            title="And everything around it."
            description="The small things that make TrueFit easy to rely on every day."
          />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {extras.map((item) => (
              <div key={item.title} data-reveal="" className="rounded-3xl border border-line bg-surface p-6 sm:p-7">
                <IconTile icon={item.icon} accent="blue" size={42} className="rounded-xl" />
                <h3 className="mt-5 font-bold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start gap-5 rounded-card border border-violet-100 bg-linear-to-br from-violet-50 to-surface p-7 sm:flex-row sm:items-center">
            <IconTile icon="mic" accent="violet" size={48} />
            <div className="flex-1">
              <p className="font-bold text-ink">
                {aiAssistant.title} <span className="ml-1 rounded-full bg-violet-100 px-2 py-0.5 text-xs font-semibold text-violet-700">{aiAssistant.status}</span>
              </p>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{aiAssistant.text}</p>
            </div>
          </div>

          <p className="mt-10 text-center text-muted">
            Have a question about a feature?{" "}
            <Link href="/faq" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800">
              Read the FAQ
            </Link>
            .
          </p>
        </Container>
      </section>

      <JoinSection />
    </>
  );
}
