import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Badge, Container } from "@/components/ui";
import { WaitlistForm } from "@/components/waitlist-form";
import { allFaqs, features, pricing, type Faq } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { appSchema, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

const title = "Pricing — Free During Early Access";
const description =
  "TrueFit is free during early access, with every feature included: measurements, orders, billing, WhatsApp updates, staff wages and revenue reports.";
const path = "/pricing";

export const metadata = pageMetadata({ title, description, path });

const pick = (q: string): Faq => {
  const found = [...allFaqs, ...features.flatMap((f) => f.faqs)].find((f) => f.q === q);
  if (!found) throw new Error(`Missing FAQ: ${q}`);
  return found;
};

const pricingFaqs = [
  pick("Is TrueFit free?"),
  pick("How do I get TrueFit?"),
  pick("Does TrueFit collect payments for me?"),
  pick("Which phones does TrueFit work on?"),
  pick("Is the AI voice assistant available?"),
];

export default function PricingPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Pricing", path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path, name: title, description }), breadcrumbSchema(crumbs), appSchema())} />

      <section aria-labelledby="pricing-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,#000_25%,transparent_75%)]"
        />
        <Container className="relative pt-10 pb-20 sm:pt-14 sm:pb-28">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <Badge icon="rupee">Pricing</Badge>
            <h1 id="pricing-title" className="text-display mt-7 text-[2.75rem] text-balance text-ink sm:text-6xl lg:text-7xl">
              Free during early access.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
              Every feature is included and no card is needed while TrueFit is in early access.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-3xl overflow-hidden rounded-[2.25rem] border border-line bg-surface">
            <div className="grid gap-8 p-8 sm:p-10 md:grid-cols-[1fr_1.3fr]">
              <div>
                <p className="text-sm font-bold tracking-wide text-brand-700 uppercase">Early access</p>
                <p className="mt-3 flex items-end gap-2">
                  <span className="text-display text-7xl text-ink">{pricing.price}</span>
                  <span className="pb-2 font-semibold text-muted">/ month</span>
                </p>
                <p className="mt-3 font-semibold text-ink-2">{pricing.label}</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{pricing.note}</p>
              </div>
              <ul className="grid content-start gap-3 border-t border-dashed border-line pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                {pricing.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-medium text-ink-2">
                    <Icon name="check" size={18} strokeWidth={2.6} className="mt-0.5 shrink-0 text-success-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-line bg-canvas px-8 pt-8 pb-4 sm:px-10">
              <p className="font-bold text-ink">Get early access</p>
              <p className="mt-1 text-[0.9375rem] text-muted">
                Leave your email or WhatsApp number — we&apos;ll send the download link when your spot is ready.
              </p>
              <WaitlistForm className="mt-5" />
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="pricing-faq-title" className="border-t border-line bg-surface/50 py-24 sm:py-32 lg:py-40">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <Badge icon="asterisk">FAQ</Badge>
            <h2 id="pricing-faq-title" className="text-heading mt-6 text-[2.25rem] text-balance text-ink sm:text-5xl">
              Questions about price and access
            </h2>
          </div>
          <FaqList faqs={pricingFaqs} openFirst />
        </Container>
      </section>
    </>
  );
}
