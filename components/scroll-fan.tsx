"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "./ui";

/**
 * A group of phones where only the middle one shows at first, and the side ones slide out
 * from behind it as you scroll (and tuck back when you scroll up).
 *
 * It sets --fan from 0 (tucked) to 1 (spread). Children with the `fan-side` class move with it:
 * --fan-from is the offset that puts them behind the middle phone, --fan-tilt cancels their tilt.
 * Without JavaScript or with reduced motion the phones are simply shown spread (see globals.css).
 */
export function ScrollFan({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top } = el.getBoundingClientRect();
      const height = window.innerHeight;
      // A group near the top of the page (the hero) must still start tucked at scroll 0.
      const start = Math.min(height * 0.75, top + window.scrollY);
      const progress = Math.min(1, Math.max(0, (start - top) / (height * 0.4)));
      el.style.setProperty("--fan", (1 - (1 - progress) ** 3).toFixed(4));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} className={cn("fan", className)}>
      {children}
    </div>
  );
}
