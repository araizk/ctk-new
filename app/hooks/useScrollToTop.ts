"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scrolls to the top on every route change, except when the URL carries a
 * hash (e.g. /case-studies#enthusiast-community-app). Then it scrolls to that
 * element instead, so deep links from other pages land on their target.
 */
export const useScrollToTop = () => {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash));
      if (target) {
        // Honors the target's scroll-margin-top, so it clears the sticky header.
        target.scrollIntoView({ block: "start" });
        // CSS :target doesn't update on client-side navigation, so mark the
        // element for styles like `data-[linked]:border-...`.
        document
          .querySelectorAll("[data-linked]")
          .forEach((el) => el.removeAttribute("data-linked"));
        target.setAttribute("data-linked", "");
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
};
