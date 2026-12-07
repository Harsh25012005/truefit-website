"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades and slides in elements marked with `data-reveal` as they scroll into view.
 * Only elements still below the screen are hidden, so nothing flashes on load, and the
 * page stays fully visible without JavaScript or with reduced motion turned on.
 *
 * data-reveal="" (up) | "left" | "right" | "zoom"; delay with style={{ "--reveal-delay": "120ms" }}.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.classList.add("reveal-in");
          el.classList.remove("reveal-hidden");
          // Hand the element back to its own hover transitions once it has arrived.
          timers.push(window.setTimeout(() => el.classList.remove("reveal-in"), 1400));
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    for (const el of elements) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
      el.classList.add("reveal-hidden");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
      for (const el of elements) el.classList.remove("reveal-hidden", "reveal-in");
    };
  }, [pathname]);

  return null;
}
