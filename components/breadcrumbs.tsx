import Link from "next/link";
import { Icon } from "./icons";

/** Visible breadcrumb trail. The matching BreadcrumbList JSON-LD is added by each page. */
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="font-semibold text-ink">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="transition-colors hover:text-ink">
                    {item.name}
                  </Link>
                  <Icon name="chevronDown" size={14} strokeWidth={2.2} className="-rotate-90 text-subtle" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
