"use client";

import { useEffect, useState } from "react";

/**
 * Tracks whether the viewport matches Tailwind's `lg` breakpoint (1024px+).
 * Defaults to `true` so SSR HTML renders the desktop layout once without duplicate DOM nodes.
 */
export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}
