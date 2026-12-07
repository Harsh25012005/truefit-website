import type { Metadata } from "next";
import Link from "next/link";
import { Badge, ButtonLink, Container } from "@/components/ui";
import { features } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,#000_25%,transparent_75%)]"
      />
      <Container className="relative py-24 text-center sm:py-32">
        <Badge icon="ruler">404</Badge>
        <h1 className="text-display mt-7 text-5xl text-ink sm:text-7xl">This page doesn&apos;t fit.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
          The page you were looking for has moved or never existed. Try one of these instead.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="dark" arrow>
            Go to the home page
          </ButtonLink>
          <ButtonLink href="/faq" variant="light">
            Read the FAQ
          </ButtonLink>
        </div>
        <ul className="mx-auto mt-14 flex max-w-2xl flex-wrap justify-center gap-2">
          {features.map((f) => (
            <li key={f.slug}>
              <Link
                href={`/features/${f.slug}`}
                className="inline-block rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted hover:text-ink"
              >
                {f.name}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
