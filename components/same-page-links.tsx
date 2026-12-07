"use client";

import { useEffect } from "react";

/**
 * Makes links that point at the current page always scroll: "Join waitlist" clicked a second
 * time, or the logo while already on the home page. Runs before next/link, which then leaves
 * the click alone because it is already handled.
 */
export function SamePageLinks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element).closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === "_blank") return;

      const url = new URL(anchor.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
      // The skip link keeps the browser's own behaviour so keyboard focus moves with it.
      if (url.hash === "#main") return;

      const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
      if (url.hash && !target) return;

      event.preventDefault();
      if (url.href !== location.href) history.pushState(null, "", url.href);
      if (target) target.scrollIntoView();
      else window.scrollTo({ top: 0 });
    }

    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
