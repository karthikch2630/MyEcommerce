import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop - scrolls page to top whenever location changes.
 * useLayoutEffect ensures the scroll happens before paint (avoids jumpy render).
 */
const ScrollToTop: React.FC = () => {
  const { pathname, search, hash } = useLocation();

  useLayoutEffect(() => {
    // Try smooth scroll first; fallback to instant if not allowed.
    try {
      // scroll the documentElement (works for most cases) and fallback to window
      document.documentElement.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    } catch {
      document.documentElement.scrollTop = 0;
      window.scrollTo(0, 0);
    }

    // If there's a hash (anchor) you might want to scroll to that instead, optionally:
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        // small delay to allow element to be painted
        setTimeout(() => (el as HTMLElement).scrollIntoView({ behavior: "smooth" }), 50);
      }
    }
    // run when pathname/search/hash changes
  }, [pathname, search, hash]);

  return null;
};

export default ScrollToTop;
