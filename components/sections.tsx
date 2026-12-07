import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Accent, Feature } from "@/lib/content";
import { Icon, type AnyIconName } from "./icons";
import { Badge, Container, IconTile, accentStyles, cn } from "./ui";
import { WaitlistForm } from "./waitlist-form";

/** Honest reassurance under the waitlist form, in place of made-up ratings. */
export function TrustRow({ className, align = "center" }: { className?: string; align?: "center" | "left" }) {
  const items = ["Free during early access", "Works without internet", "English, हिंदी, ગુજરાતી"];
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-muted",
        align === "center" && "justify-center",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex items-center gap-1.5">
          <span className="flex size-4.5 items-center justify-center rounded-full bg-success-100 text-success-700">
            <Icon name="check" size={11} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Small floating stat card used around phone mockups. */
export function FloatChip({
  icon,
  accent = "blue",
  title,
  value,
  className,
}: {
  icon: AnyIconName;
  accent?: Accent;
  title: string;
  value: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl border border-line/80 bg-surface/95 py-2.5 pr-4 pl-2.5 backdrop-blur",
        className,
      )}
    >
      <IconTile icon={icon} accent={accent} size={38} className="rounded-xl" />
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-muted">{title}</p>
        <p className="truncate text-[0.9375rem] font-bold tracking-tight text-ink">{value}</p>
      </div>
    </div>
  );
}

/**
 * Puts a chip beside a centred phone (17.5rem wide) with a dashed "stitch" line running to
 * the phone's edge. Only shown on large screens; smaller screens list the chips below.
 */
export function Connector({
  side,
  className,
  children,
}: {
  side: "left" | "right";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-reveal={side}
      className={cn(
        "absolute z-20 hidden w-[calc(50%-8.75rem)] items-center lg:flex",
        side === "left" ? "left-0" : "right-0 flex-row-reverse",
        className,
      )}
    >
      <div className="w-60 shrink-0">{children}</div>
      <span aria-hidden="true" className="h-0 min-w-6 flex-1 border-t-2 border-dashed border-brand-300" />
      <span
        aria-hidden="true"
        className="size-3 shrink-0 rounded-full border-2 border-white bg-brand-500"
      />
    </div>
  );
}

/** A feature as a card that links to its page. */
export function FeatureCard({ feature, className, delay = 0 }: { feature: Feature; className?: string; delay?: number }) {
  return (
    <Link
      href={`/features/${feature.slug}`}
      data-reveal=""
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={cn(
        "group relative flex flex-col rounded-card border border-line bg-surface p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong",
        className,
      )}
    >
      <IconTile icon={feature.icon} accent={feature.accent} size={48} />
      <h3 className="mt-6 text-xl font-bold tracking-tight text-ink">{feature.name}</h3>
      <p className="mt-2 leading-relaxed text-muted">{feature.summary}</p>
      <ul className="mt-5 flex flex-col gap-2 border-t border-dashed border-line pt-5">
        {feature.highlights.slice(0, 3).map((h) => (
          <li key={h.title} className="flex items-center gap-2.5 text-[0.9375rem] font-medium text-ink-2">
            <Icon name="check" size={16} strokeWidth={2.4} className={accentStyles[feature.accent].text} />
            {h.title}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.9375rem] font-semibold text-ink">
        Learn more
        <Icon
          name="arrowRight"
          size={16}
          strokeWidth={2.4}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}

/** Scrolling strip of what TrueFit covers. Duplicated once so the loop is seamless. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10 text-lg font-semibold whitespace-nowrap text-ink-2">
          {item}
          <Icon name="asterisk" size={18} strokeWidth={2.4} className="text-brand-500" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="fade-x flex overflow-hidden py-6">
      <div className="flex animate-marquee motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/**
 * The closing call to action with the waitlist form. Only the home page passes id="join":
 * Next.js keeps visited pages in the document, so a repeated id would send "#join" links
 * to a hidden copy.
 */
export function JoinSection({
  id,
  title = "Be one of the first shops on TrueFit.",
  description = "Leave your email or WhatsApp number and we'll send you the download link as soon as your spot is ready. Free during early access.",
  headingLevel = "h2",
}: {
  id?: string;
  title?: ReactNode;
  description?: ReactNode;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <section id={id} aria-label="Join the TrueFit waitlist" className="scroll-mt-24 py-24 sm:py-32 lg:py-40">
      <Container>
        <div data-reveal="zoom" className="relative overflow-hidden rounded-[2.5rem] border border-line bg-surface px-6 py-16 text-center sm:px-12 sm:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
          <div
            aria-hidden="true"
            className="absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-brand-200/50 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <Badge tone="brand" icon="sparkles">
              Early access
            </Badge>
            <Heading className="text-heading mt-6 text-[2.25rem] text-balance text-ink sm:text-5xl lg:text-[3.5rem]">
              {title}
            </Heading>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted">{description}</p>
            <WaitlistForm className="mx-auto mt-9 max-w-lg" />
            <p className="text-sm text-subtle">
              We only use your details to tell you when TrueFit is ready.{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
                Privacy policy
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
