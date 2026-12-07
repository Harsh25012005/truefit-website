"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Icon } from "./icons";

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink"
      >
        <Icon name={open ? "close" : "menu"} size={20} strokeWidth={2} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-canvas px-5 pt-2 pb-6"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-4 text-lg font-semibold text-ink"
                >
                  {link.label}
                  <Icon name="arrowRight" size={18} className="text-subtle" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href="/#join"
          onClick={() => setOpen(false)}
          className="mt-5 flex h-13 items-center justify-center rounded-full bg-linear-to-b from-brand-500 to-brand-700 text-base font-semibold text-white"
        >
          Join the waitlist
        </Link>
      </div>
    </div>
  );
}
