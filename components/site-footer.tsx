import Link from "next/link";
import { features } from "@/lib/content";
import { hasRealContact, site, socialLinks, whatsappLink } from "@/lib/site";
import { Logo } from "./logo";
import { Container } from "./ui";

type FooterLink = { href: string; label: string; external?: boolean };

export function SiteFooter() {
  const company: FooterLink[] = [
    { href: `mailto:${site.contact.email}`, label: "Email us", external: true },
    ...(hasRealContact.whatsapp ? [{ href: whatsappLink, label: "WhatsApp us", external: true }] : []),
    { href: "/privacy", label: "Privacy policy" },
    { href: "/terms", label: "Terms of use" },
  ];
  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: "Product",
      links: [
        { href: "/features", label: "All features" },
        { href: "/#how-it-works", label: "How it works" },
        { href: "/pricing", label: "Pricing" },
        { href: "/faq", label: "FAQ" },
        { href: "/#join", label: "Join the waitlist" },
      ],
    },
    { title: "Features", links: features.map((f) => ({ href: `/features/${f.slug}`, label: f.name })) },
    { title: "Company", links: company },
  ];

  return (
    <footer className="overflow-hidden border-t border-line bg-surface/70">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" aria-label="TrueFit home" className="inline-block rounded-xl">
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">
              The tailor shop app for measurements, orders, payments and WhatsApp updates.
            </p>
            <p className="mt-4 text-sm font-medium text-ink-2">Android · English, हिंदी, ગુજરાતી</p>
            {socialLinks.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-2">
                {socialLinks.map((href) => (
                  <li key={href}>
                    <a
                      href={href}
                      rel="me noopener"
                      target="_blank"
                      className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted hover:text-ink"
                    >
                      {new URL(href).hostname.replace(/^www\./, "")}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="text-sm font-bold text-ink">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <a
                          href={link.href}
                          {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                          className="text-[0.9375rem] text-muted transition-colors hover:text-ink"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className="text-[0.9375rem] text-muted transition-colors hover:text-ink">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </Container>

      <div aria-hidden="true" className="relative select-none">
        <p className="text-display bg-linear-to-b from-line-strong to-transparent bg-clip-text text-center text-[clamp(5.5rem,21vw,17rem)] leading-[0.8] text-transparent">
          TrueFit
        </p>
      </div>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.legalName}. All rights reserved.
          </p>
          <p>Made for tailor shops across India.</p>
        </Container>
      </div>
    </footer>
  );
}
