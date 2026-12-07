import Link from "next/link";
import type { CSSProperties } from "react";
import { FaqList } from "@/components/faq-list";
import { Icon, type AnyIconName } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import {
  ChatScreen,
  DashboardScreen,
  MeasurementsScreen,
  NewOrderScreen,
  OrderPaymentScreen,
  Phone,
  RemindersScreen,
} from "@/components/phone";
import { ScrollFan } from "@/components/scroll-fan";
import { Connector, FeatureCard, FloatChip, JoinSection, Marquee, TrustRow } from "@/components/sections";
import { Badge, ButtonLink, Container, IconTile, SectionHeading, cn } from "@/components/ui";
import { WaitlistForm } from "@/components/waitlist-form";
import {
  aiAssistant,
  comparison,
  extras,
  features,
  homeFaqs,
  homeSteps,
  languageTerms,
  pricing,
  type Accent,
} from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { appSchema, graph, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const marqueeItems = [
  "Client measurements",
  "Stitching orders",
  "Delivery reminders",
  "Cash & UPI payments",
  "WhatsApp updates",
  "Staff wages",
  "Revenue reports",
  "Works offline",
  "English · हिंदी · ગુજરાતી",
];

const dueChips: { icon: AnyIconName; accent: Accent; title: string; value: string }[] = [
  { icon: "calendar", accent: "blue", title: "Due today", value: "4 orders" },
  { icon: "clock", accent: "rose", title: "Overdue", value: "#1038 · 2 days late" },
  { icon: "rupee", accent: "amber", title: "Payment pending", value: "₹2,500 · Ramesh" },
  { icon: "chart", accent: "green", title: "This month", value: "₹48,600 received" },
];

const messageTypes: { icon: AnyIconName; title: string; text: string }[] = [
  { icon: "check", title: "Order ready", text: "Tell a client their clothes are ready for pickup." },
  { icon: "receipt", title: "Bill summary", text: "Total, paid and pending — in one message." },
  { icon: "rupee", title: "Payment reminder", text: "A polite reminder with the amount still pending." },
];

const glance: [string, string][] = [
  ["What it is", "An app for running a tailor shop"],
  ["Phones", "Android (no iPhone version yet)"],
  ["Languages", "English, Hindi and Gujarati"],
  ["Price", "Free during early access"],
  ["Without internet", "Works offline, syncs when back online"],
  ["Client updates", "WhatsApp — you check and press send"],
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/", name: site.title, description: site.description }),
          appSchema(),
        )}
      />

      {/* ───────────── Hero ───────────── */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-56 left-1/2 h-[38rem] w-[70rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(37_99_235_/_0.16),transparent)]"
        />
        <Container className="relative pt-14 text-center sm:pt-20">
          <Badge>Early access · Android app</Badge>
          <h1
            id="hero-title"
            className="text-display mx-auto mt-7 max-w-4xl text-[2.75rem] text-balance text-ink sm:text-6xl lg:text-[5.25rem]"
          >
            The simple app for running a <span className="text-brand-600">tailor shop.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            <strong className="font-semibold text-ink-2">TrueFit</strong> saves client measurements, tracks stitching
            orders and delivery dates, records cash and UPI payments, and sends WhatsApp updates to clients — in
            English, <span lang="hi">हिंदी</span> or <span lang="gu">ગુજરાતી</span>.
          </p>
          <WaitlistForm className="mx-auto mt-9 max-w-lg" />
          <TrustRow />
        </Container>

        <div className="relative mt-14 h-[30rem] overflow-hidden sm:mt-16 sm:h-[34rem] lg:h-[36rem]">
          <ScrollFan className="fade-bottom absolute inset-0 flex items-start justify-center gap-8 px-4">
            <Phone
              label="TrueFit measurement screen with a client's shirt measurements"
              className="fan-side mt-20 hidden origin-top-right -rotate-6 scale-90 md:block"
              style={{ "--fan-from": "calc(100% + 2rem)", "--fan-tilt": "6deg" } as CSSProperties}
            >
              <MeasurementsScreen />
            </Phone>
            <Phone label="TrueFit home screen with today's orders, revenue and money owed" className="relative z-10">
              <DashboardScreen />
            </Phone>
            <Phone
              label="TrueFit order screen with the balance due and payments received"
              className="fan-side mt-20 hidden origin-top-left rotate-6 scale-90 md:block"
              style={{ "--fan-from": "calc(-100% - 2rem)", "--fan-tilt": "-6deg" } as CSSProperties}
            >
              <OrderPaymentScreen />
            </Phone>
          </ScrollFan>
        </div>
      </section>

      <div className="border-y border-line bg-surface/70">
        <Marquee items={marqueeItems} />
      </div>

      {/* ───────────── Features ───────────── */}
      <section id="features" aria-labelledby="features-title" className="scroll-mt-24 py-24 sm:py-32 lg:py-40">
        <Container>
          <SectionHeading
            id="features-title"
            eyebrow={<Badge icon="sparkles">Features</Badge>}
            title="Everything your shop runs on, in one app."
            description="From the first measurement to the final payment, TrueFit keeps the whole order in one place — so nothing depends on a register, a diary or your memory."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <FeatureCard key={feature.slug} feature={feature} delay={(i % 3) * 120} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <ButtonLink href="/features" variant="light" arrow>
              Explore all features
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ───────────── What's due (phone with stitched chips) ───────────── */}
      <section aria-labelledby="due-title" className="relative overflow-hidden border-y border-line bg-surface/50 py-24 sm:py-32 lg:py-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_50%_70%,#000_10%,transparent_65%)]"
        />
        <Container className="relative">
          <SectionHeading
            id="due-title"
            eyebrow={<Badge icon="bell">Reminders</Badge>}
            title="Know what's due before a client has to call you."
            description="Late orders, today's and tomorrow's deliveries and pending payments are listed for you — with a count on the bell for anything new."
          />
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#join" variant="dark" arrow>
              Join the waitlist
            </ButtonLink>
            <ButtonLink href="/features/whatsapp-reminders" variant="light">
              How reminders work
            </ButtonLink>
          </div>

          <div className="relative mx-auto mt-16 flex max-w-[64rem] justify-center">
            <div data-reveal="">
              <Phone label="TrueFit notifications with overdue orders, deliveries due and pending payments">
                <RemindersScreen />
              </Phone>
            </div>
            <Connector side="left" className="top-[16%]">
              <FloatChip {...dueChips[0]} />
            </Connector>
            <Connector side="left" className="top-[56%]">
              <FloatChip {...dueChips[1]} />
            </Connector>
            <Connector side="right" className="top-[30%]">
              <FloatChip {...dueChips[2]} />
            </Connector>
            <Connector side="right" className="top-[70%]">
              <FloatChip {...dueChips[3]} />
            </Connector>
          </div>
          <div className="mx-auto mt-10 grid max-w-xl gap-3 sm:grid-cols-2 lg:hidden">
            {dueChips.map((chip) => (
              <FloatChip key={chip.title} {...chip} />
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────── How it works ───────────── */}
      <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-24 py-24 sm:py-32 lg:py-40">
        <Container>
          <div data-reveal="zoom" className="relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand-500 via-brand-600 to-brand-800 px-6 pt-14 text-white sm:px-12 lg:px-16 lg:pt-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(255_255_255_/_0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255_/_0.07)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,#000,transparent)]"
            />
            <div className="relative grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
              <div className="pb-4 lg:pb-16">
                <Badge tone="dark" icon="bolt">
                  How it works
                </Badge>
                <h2 id="how-title" className="text-heading mt-6 text-[2.25rem] text-balance sm:text-5xl lg:text-[3.25rem]">
                  From measurement to delivery in three steps.
                </h2>
                <ol className="mt-10 flex flex-col gap-7">
                  {homeSteps.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-base font-extrabold text-brand-700">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold">{step.title}</h3>
                        <p className="mt-1 leading-relaxed text-white/80">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-10">
                  <ButtonLink href="#join" variant="light" arrow>
                    Join the waitlist
                  </ButtonLink>
                </div>
              </div>

              <div className="relative flex h-[27rem] justify-center sm:h-[31rem] lg:h-auto lg:min-h-[36rem]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 text-[7.5rem] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap text-white/[0.13] sm:text-[10rem] lg:text-[11.5rem]"
                >
                  3 STEPS
                </span>
                <Phone label="TrueFit new order screen, step 3: delivery date and payment" className="absolute top-16 sm:top-20">
                  <NewOrderScreen />
                </Phone>
                <div className="absolute top-40 left-1/2 z-10 hidden w-64 translate-x-12 items-center gap-3 rounded-2xl bg-white/95 p-3 text-ink sm:flex lg:top-48">
                  <IconTile icon="check" accent="green" size={38} className="rounded-xl" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">Order #1046 created</p>
                    <p className="truncate text-sm font-bold">Delivery Fri, 12 Dec</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────── WhatsApp ───────────── */}
      <section aria-labelledby="wa-title" className="py-24 sm:py-32 lg:py-40">
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <div data-reveal="left">
            <Badge icon="whatsapp">Reminders &amp; WhatsApp</Badge>
            <h2 id="wa-title" className="text-heading mt-6 text-[2.25rem] text-balance text-ink sm:text-5xl lg:text-[3.25rem]">
              One tap. The right message, in your client&apos;s language.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">
              TrueFit writes the message for you, then opens WhatsApp so you can check it and press send. Nothing is
              sent on its own, and it works with WhatsApp Business too.
            </p>
            <ul className="mt-9 flex flex-col gap-3">
              {messageTypes.map((m) => (
                <li key={m.title} className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-4">
                  <IconTile icon={m.icon} accent="green" size={40} className="rounded-xl" />
                  <div>
                    <h3 className="font-bold text-ink">{m.title}</h3>
                    <p className="text-[0.9375rem] text-muted">{m.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/features/whatsapp-reminders"
              className="group mt-8 inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800"
            >
              More about reminders and WhatsApp
              <Icon name="arrowRight" size={16} strokeWidth={2.4} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div data-reveal="right" className="relative flex justify-center py-6">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 size-[30rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(37_211_102_/_0.16),transparent)]"
            />
            <Phone label="WhatsApp chat with a bill summary and an order-ready message sent from TrueFit" className="relative">
              <ChatScreen />
            </Phone>
            <figure className="absolute bottom-40 -left-2 hidden w-64 rounded-2xl border border-line bg-surface p-4 sm:block lg:-left-8">
              <figcaption className="text-xs font-bold tracking-wide text-success-700 uppercase">हिंदी</figcaption>
              <p lang="hi" className="mt-1.5 text-sm leading-relaxed text-ink-2">
                नमस्ते Ramesh, आपका ऑर्डर #1042 Shree Tailors पर तैयार है। सुविधा अनुसार ले जाइएगा। धन्यवाद!
              </p>
            </figure>
            <figure className="absolute -right-2 bottom-2 hidden w-64 rounded-2xl border border-line bg-surface p-4 sm:block lg:-right-8">
              <figcaption className="text-xs font-bold tracking-wide text-success-700 uppercase">ગુજરાતી</figcaption>
              <p lang="gu" className="mt-1.5 text-sm leading-relaxed text-ink-2">
                નમસ્તે Ramesh, તમારો ઓર્ડર #1042 Shree Tailors માં તૈયાર છે. અનુકૂળતાએ લઈ જશો. આભાર!
              </p>
            </figure>
          </div>
        </Container>
      </section>

      {/* ───────────── Languages ───────────── */}
      <section aria-labelledby="lang-title" className="overflow-hidden border-y border-line bg-surface/50 py-24 sm:py-32 lg:py-40">
        <Container>
          <SectionHeading
            id="lang-title"
            eyebrow={<Badge icon="language">Languages</Badge>}
            title={
              <>
                Speaks English,{" "}
                <span lang="hi" className="inline-block pt-[0.15em]">
                  हिंदी
                </span>{" "}
                and{" "}
                <span lang="gu" className="inline-block pt-[0.15em]">
                  ગુજરાતી
                </span>
                .
              </>
            }
            description="Use the whole app in the language you're most comfortable with, and switch any time. Messages to clients follow your choice."
          />
          <div className="relative mx-auto mt-16 h-[25rem] max-w-4xl sm:h-[31rem]">
            <ScrollFan className="fade-bottom absolute inset-0 flex justify-center">
              <Phone
                label="TrueFit home screen in Hindi"
                className="fan-side absolute top-12 hidden -translate-x-[68%] -rotate-[8deg] scale-[0.86] sm:block"
                style={{ "--fan-from": "68%", "--fan-tilt": "8deg" } as CSSProperties}
              >
                <div lang="hi" className="contents">
                  <DashboardScreen lang="hi" showList={false} />
                </div>
              </Phone>
              <Phone
                label="TrueFit home screen in Gujarati"
                className="fan-side absolute top-12 hidden translate-x-[68%] rotate-[8deg] scale-[0.86] sm:block"
                style={{ "--fan-from": "-68%", "--fan-tilt": "-8deg" } as CSSProperties}
              >
                <div lang="gu" className="contents">
                  <DashboardScreen lang="gu" showList={false} />
                </div>
              </Phone>
              <Phone label="TrueFit home screen in English" className="relative z-10">
                <DashboardScreen lang="en" showList={false} />
              </Phone>
            </ScrollFan>
          </div>
          <div data-reveal="" className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-card border border-line bg-surface">
            <table className="w-full text-left text-[0.9375rem]">
              <caption className="sr-only">Words used in the TrueFit app in English, Hindi and Gujarati</caption>
              <thead className="border-b border-line bg-canvas text-sm text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold sm:px-7">
                    English
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold sm:px-7" lang="hi">
                    हिंदी
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold sm:px-7" lang="gu">
                    ગુજરાતી
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {languageTerms.map(([en, hi, gu]) => (
                  <tr key={en}>
                    <th scope="row" className="px-5 py-3 font-semibold text-ink sm:px-7">
                      {en}
                    </th>
                    <td className="px-5 py-3 text-ink-2 sm:px-7" lang="hi">
                      {hi}
                    </td>
                    <td className="px-5 py-3 text-ink-2 sm:px-7" lang="gu">
                      {gu}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ───────────── Built for real shops ───────────── */}
      <section aria-labelledby="extras-title" className="py-24 sm:py-32 lg:py-40">
        <Container>
          <SectionHeading
            id="extras-title"
            eyebrow={<Badge icon="store">Built for the counter</Badge>}
            title="Made for the way tailor shops really work."
            description="Patchy internet, a busy counter, more than one language — TrueFit is built around them."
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
        </Container>
      </section>

      {/* ───────────── Paper vs TrueFit ───────────── */}
      <section aria-labelledby="compare-title" className="border-y border-line bg-surface/50 py-24 sm:py-32 lg:py-40">
        <Container>
          <SectionHeading
            id="compare-title"
            eyebrow={<Badge icon="clipboard">Paper vs TrueFit</Badge>}
            title="Everything your register does, without the paper."
            description="How everyday jobs change when your shop moves from a paper register to TrueFit."
          />
          <div data-reveal="" className="mx-auto mt-16 max-w-5xl overflow-hidden rounded-card border border-line bg-surface">
            <table className="w-full text-left text-[0.9375rem] max-md:block">
              <caption className="sr-only">Comparison of a paper register and the TrueFit app</caption>
              <thead className="border-b border-line bg-canvas text-sm max-md:hidden">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold text-muted">
                    Everyday job
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-muted">
                    Paper register
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-brand-700">
                    With TrueFit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line max-md:block">
                {comparison.map((row) => (
                  <tr key={row.label} className="max-md:grid max-md:gap-2 max-md:px-5 max-md:py-5">
                    <th scope="row" className="px-6 py-4 font-bold text-ink max-md:p-0">
                      {row.label}
                    </th>
                    <td className="px-6 py-4 text-muted max-md:p-0">
                      <span className="flex items-start gap-2">
                        <Icon name="x" size={17} strokeWidth={2.4} className="mt-0.5 shrink-0 text-subtle" />
                        <span>
                          <span className="sr-only">Paper register: </span>
                          {row.paper}
                        </span>
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-ink max-md:p-0">
                      <span className="flex items-start gap-2">
                        <Icon name="check" size={17} strokeWidth={2.6} className="mt-0.5 shrink-0 text-success-600" />
                        <span>
                          <span className="sr-only">With TrueFit: </span>
                          {row.truefit}
                        </span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ───────────── AI assistant (coming) ───────────── */}
      <section aria-labelledby="ai-title" className="py-24 sm:py-32 lg:py-40">
        <Container>
          <div data-reveal="zoom" className="relative grid gap-10 overflow-hidden rounded-[2.5rem] border border-violet-100 bg-linear-to-br from-violet-50 via-surface to-brand-50 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:p-14">
            <div>
              <Badge tone="brand" icon="mic">
                {aiAssistant.status}
              </Badge>
              <h2 id="ai-title" className="text-heading mt-6 text-[2.25rem] text-balance text-ink sm:text-5xl">
                {aiAssistant.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{aiAssistant.text}</p>
              <p className="mt-4 text-sm font-medium text-subtle">
                Not available yet — everything else on this page is in the app today.
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {aiAssistant.examples.map((example, i) => (
                <li
                  key={example}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl bg-surface px-4 py-3.5 ring-1 ring-line",
                    i === 1 && "lg:ml-10",
                  )}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white">
                    <Icon name="mic" size={17} strokeWidth={2} />
                  </span>
                  <span className="font-medium text-ink-2">{example}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ───────────── Pricing ───────────── */}
      <section aria-labelledby="pricing-title" className="border-y border-line bg-surface/50 py-24 sm:py-32 lg:py-40">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div data-reveal="left">
            <Badge icon="rupee">Pricing</Badge>
            <h2 id="pricing-title" className="text-heading mt-6 text-[2.25rem] text-balance text-ink sm:text-5xl lg:text-[3.25rem]">
              Free while we&apos;re in early access.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{pricing.note}</p>
            <div className="mt-8">
              <ButtonLink href="/pricing" variant="light" arrow>
                Pricing details
              </ButtonLink>
            </div>
          </div>
          <div data-reveal="right" className="rounded-card border border-line bg-surface p-8 sm:p-10">
            <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
              <span className="text-display text-7xl text-ink">{pricing.price}</span>
              <span className="pb-2 text-lg font-semibold text-muted">{pricing.label}</span>
            </div>
            <ul className="mt-8 grid gap-3 border-t border-dashed border-line pt-8 sm:grid-cols-2">
              {pricing.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] font-medium text-ink-2">
                  <Icon name="check" size={17} strokeWidth={2.6} className="mt-0.5 shrink-0 text-success-600" />
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="#join" variant="brand" arrow size="lg" className="mt-9 w-full">
              Join the waitlist
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section aria-labelledby="faq-title" className="py-24 sm:py-32 lg:py-40">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.35fr]">
          <div data-reveal="" className="lg:sticky lg:top-28 lg:self-start">
            <Badge icon="asterisk">FAQ</Badge>
            <h2 id="faq-title" className="text-heading mt-6 text-[2.25rem] text-balance text-ink sm:text-5xl">
              Questions tailors ask us.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Can&apos;t find your answer?{" "}
              <Link href="/faq" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800">
                See all questions
              </Link>
              .
            </p>
            <div className="mt-10 overflow-hidden rounded-card border border-line bg-surface">
              <h3 className="border-b border-line bg-canvas px-6 py-4 text-sm font-bold text-ink">TrueFit at a glance</h3>
              <dl className="divide-y divide-line">
                {glance.map(([term, detail]) => (
                  <div key={term} className="grid grid-cols-[8.5rem_1fr] gap-4 px-6 py-3.5 text-[0.9375rem]">
                    <dt className="text-muted">{term}</dt>
                    <dd className="font-semibold text-ink">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <FaqList faqs={homeFaqs} openFirst />
        </Container>
      </section>

      <JoinSection id="join" />
    </>
  );
}
