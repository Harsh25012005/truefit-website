/** The TrueFit "TF" mark, redrawn as a vector from the app icon. */
export const TF_MARK_T =
  "M150 373A145 145 0 0 1 295 228H860A16 16 0 0 1 876 244V279A96 96 0 0 1 780 375H555A85 85 0 0 0 470 460V716A90 90 0 0 1 380 806H339A16 16 0 0 1 323 790V397H166A16 16 0 0 1 150 381Z";
export const TF_MARK_F =
  "M525 492A60 60 0 0 1 585 432H830A16 16 0 0 1 846 448V486A96 96 0 0 1 750 582H672A12 12 0 0 0 660 594V690A116 116 0 0 1 544 806H541A16 16 0 0 1 525 790Z";

export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="1024" height="1024" rx="232" fill="#2563EB" />
      <path d={TF_MARK_T} fill="#fff" />
      <path d={TF_MARK_F} fill="#fff" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark size={34} className="shrink-0" />
      <span className="text-[1.3rem] font-extrabold tracking-[-0.04em] text-ink">TrueFit</span>
    </span>
  );
}
