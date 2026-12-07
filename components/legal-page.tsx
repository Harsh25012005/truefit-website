import type { ReactNode } from "react";
import { Breadcrumbs } from "./breadcrumbs";
import { Container } from "./ui";

export function LegalPage({
  title,
  path,
  updated,
  intro,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  const date = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${updated}T00:00:00Z`),
  );
  return (
    <Container className="pt-10 pb-24 sm:pt-14">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: title, path },
        ]}
      />
      <article className="mx-auto mt-10 max-w-3xl">
        <header className="border-b border-line pb-8">
          <h1 className="text-display text-[2.5rem] text-ink sm:text-6xl">{title}</h1>
          <p className="mt-4 text-sm font-medium text-subtle">
            Last updated: <time dateTime={updated}>{date}</time>
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted">{intro}</p>
        </header>
        <div className="prose-legal">{children}</div>
      </article>
    </Container>
  );
}
