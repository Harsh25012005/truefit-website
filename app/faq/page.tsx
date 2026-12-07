import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { JoinSection } from "@/components/sections";
import { Badge, Container } from "@/components/ui";
import { allFaqs, faqGroups } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import { hasRealContact, site, whatsappLink } from "@/lib/site";

const title = "FAQ — Questions About the TrueFit Tailor Shop App";
const description =
  "Answers about TrueFit: what it does, offline use, Hindi and Gujarati, WhatsApp messages, payments, data safety, price and how to get the app.";
const path = "/faq";

export const metadata = pageMetadata({ title, description, path });

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function FaqPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "FAQ", path },
  ];
  return (
    <>
      <JsonLd data={graph(faqSchema(allFaqs, path), breadcrumbSchema(crumbs))} />

      <section aria-labelledby="faq-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,#000_25%,transparent_75%)]"
        />
        <Container className="relative pt-10 pb-14 sm:pt-14">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <Badge icon="asterisk">FAQ</Badge>
            <h1 id="faq-title" className="text-display mt-7 text-[2.75rem] text-balance text-ink sm:text-6xl lg:text-7xl">
              Questions, answered.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
              Everything tailors usually ask about TrueFit — what it does, how it works offline, your data and the
              price.
            </p>
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 pb-8 lg:grid-cols-[15rem_1fr]">
        <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-bold text-ink">Topics</p>
          <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {faqGroups.map((group) => (
              <li key={group.title}>
                <a
                  href={`#${slugify(group.title)}`}
                  className="block rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted hover:text-ink lg:rounded-xl lg:border-0 lg:bg-transparent lg:px-3 lg:hover:bg-surface"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-14">
          {faqGroups.map((group) => (
            <section key={group.title} id={slugify(group.title)} aria-labelledby={`${slugify(group.title)}-title`} className="scroll-mt-28">
              <h2 id={`${slugify(group.title)}-title`} className="text-heading text-2xl text-ink sm:text-3xl">
                {group.title}
              </h2>
              <FaqList faqs={group.items} className="mt-6" />
            </section>
          ))}

          <div className="flex flex-col gap-5 rounded-card border border-line bg-surface p-7 sm:flex-row sm:items-center">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <Icon name="mail" size={22} strokeWidth={1.9} />
            </span>
            <div className="flex-1">
              <p className="font-bold text-ink">Still have a question?</p>
              <p className="mt-1 text-[0.9375rem] text-muted">
                Email us at{" "}
                <a href={`mailto:${site.contact.email}`} className="font-semibold text-brand-700 underline underline-offset-4">
                  {site.contact.email}
                </a>
                {hasRealContact.whatsapp ? (
                  <>
                    {" "}
                    or message us on{" "}
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener"
                      className="font-semibold text-brand-700 underline underline-offset-4"
                    >
                      WhatsApp
                    </a>
                  </>
                ) : null}
                .
              </p>
            </div>
          </div>
        </div>
      </Container>

      <JoinSection />
    </>
  );
}
