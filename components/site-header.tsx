import Link from "next/link";
import { Icon } from "./icons";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { ButtonLink } from "./ui";

export const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/85 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[76rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="TrueFit home" className="rounded-xl">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-4 py-2 text-[0.9375rem] font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 sm:flex">
            <ButtonLink href="/#join" variant="brand" size="sm" className="h-11 px-5">
              Join waitlist
            </ButtonLink>
            <Link
              href="/#join"
              aria-hidden="true"
              tabIndex={-1}
              className="inline-flex size-11 items-center justify-center rounded-full bg-brand-100 text-brand-700 transition-colors hover:bg-brand-200"
            >
              <Icon name="arrowUpRight" size={19} strokeWidth={2.2} />
            </Link>
          </div>
          <MobileMenu links={navLinks.map((l) => ({ href: l.href, label: l.label }))} />
        </div>
      </div>
    </header>
  );
}
