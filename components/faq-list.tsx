import type { Faq } from "@/lib/content";
import { Icon } from "./icons";
import { cn } from "./ui";

/** Accordion built on <details>, so it works without JavaScript and every answer is in the HTML. */
export function FaqList({ faqs, className, openFirst = false }: { faqs: Faq[]; className?: string; openFirst?: boolean }) {
  return (
    <div data-reveal="" className={cn("divide-y divide-line overflow-hidden rounded-card border border-line bg-surface", className)}>
      {faqs.map((faq, i) => (
        <details key={faq.q} className="group" open={openFirst && i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="text-[1.0625rem] leading-snug font-bold text-ink">{faq.q}</h3>
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-canvas text-muted ring-1 ring-line transition-transform duration-200 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white group-open:ring-brand-600">
              <Icon name="plus" size={15} strokeWidth={2.4} />
            </span>
          </summary>
          <p className="-mt-1 px-6 pb-6 text-[0.9875rem] leading-relaxed text-muted">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
