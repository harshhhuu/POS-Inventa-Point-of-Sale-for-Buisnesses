import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Initializes Lenis smooth scrolling for the marketing/landing page.
 * Automatically disabled when the user prefers reduced motion.
 */
export function useLenis() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    ) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.1,
      smoothWheel: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);
}
