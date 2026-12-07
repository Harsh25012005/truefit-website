import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type AnyIconName } from "./icons";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[76rem] px-5 sm:px-8", className)}>{children}</div>;
}

/** Small pill above headings, like "✱ Available on Android". */
export function Badge({
  children,
  icon = "asterisk",
  className,
  tone = "light",
}: {
  children: ReactNode;
  icon?: AnyIconName | null;
  className?: string;
  tone?: "light" | "brand" | "dark";
}) {
  const tones = {
    light: "border-line bg-surface text-ink-2",
    brand: "border-brand-200 bg-brand-50 text-brand-800",
    dark: "border-white/15 bg-white/10 text-white",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.8125rem] font-semibold",
        tones[tone],
        className,
      )}
    >
      {icon ? <Icon name={icon} size={15} strokeWidth={2.2} /> : null}
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  as: Tag = "h2",
  id,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
  id?: string;
}) {
  return (
    <div data-reveal="" className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      {eyebrow ? <div className="mb-5">{eyebrow}</div> : null}
      <Tag id={id} className="text-heading text-balance text-[2.25rem] text-ink sm:text-5xl lg:text-[3.5rem]">
        {title}
      </Tag>
      {description ? (
        <p className={cn("mt-5 text-pretty text-lg leading-relaxed text-muted", align === "center" && "mx-auto max-w-2xl")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

type ButtonVariant = "dark" | "brand" | "light";

const buttonStyles: Record<ButtonVariant, string> = {
  dark: "bg-linear-to-b from-[#353b48] to-ink text-white hover:from-[#414857] hover:to-[#111827]",
  brand:
    "bg-linear-to-b from-brand-500 to-brand-700 text-white hover:from-brand-500 hover:to-brand-600",
  light: "border border-line bg-surface text-ink hover:border-line-strong hover:bg-white",
};

/** Pill button that links somewhere. `arrow` adds an arrow icon after the label. */
export function ButtonLink({
  href,
  children,
  variant = "dark",
  arrow = false,
  size = "md",
  className,
  ...rest
}: Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  arrow?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-[0.9375rem]",
    lg: "h-14 px-7 text-base",
  };
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,border-color,transform,box-shadow] duration-200 active:scale-[0.98]",
        sizes[size],
        buttonStyles[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {arrow ? (
        <Icon name="arrowRight" size={18} strokeWidth={2.2} className="transition-transform duration-200 group-hover:translate-x-0.5" />
      ) : null}
    </Link>
  );
}

/** Full-width hairline with small squares where it meets the page frame. */
export function FrameDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative h-px bg-line", className)}>
      <span className="absolute -top-[3.5px] -left-[4px] size-2 rotate-45 border border-line-strong bg-canvas" />
      <span className="absolute -top-[3.5px] -right-[4px] size-2 rotate-45 border border-line-strong bg-canvas" />
    </div>
  );
}

export const accentStyles = {
  blue: { soft: "bg-brand-50 text-brand-700 ring-brand-100", solid: "bg-brand-600", text: "text-brand-700" },
  green: { soft: "bg-success-50 text-success-700 ring-success-100", solid: "bg-success-600", text: "text-success-700" },
  amber: { soft: "bg-amber-50 text-amber-700 ring-amber-100", solid: "bg-amber-500", text: "text-amber-700" },
  rose: { soft: "bg-rose-50 text-rose-700 ring-rose-100", solid: "bg-rose-500", text: "text-rose-700" },
  violet: { soft: "bg-violet-50 text-violet-700 ring-violet-100", solid: "bg-violet-600", text: "text-violet-700" },
  cyan: { soft: "bg-cyan-50 text-cyan-700 ring-cyan-100", solid: "bg-cyan-600", text: "text-cyan-700" },
} as const;

export function IconTile({
  icon,
  accent = "blue",
  className,
  size = 44,
}: {
  icon: AnyIconName;
  accent?: keyof typeof accentStyles;
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center rounded-2xl ring-1", accentStyles[accent].soft, className)}
      style={{ width: size, height: size }}
    >
      <Icon name={icon} size={Math.round(size * 0.5)} strokeWidth={1.9} />
    </span>
  );
}
