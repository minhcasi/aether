"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Physics-based smooth scroll (Lenis), Safari-safe.
 * - Disabled automatically when the user prefers reduced motion.
 * - Single RAF loop; integrates cleanly with the frame-sequence scroll handler.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const isAppleTouch =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    const lenis = new Lenis({
      duration: 1.1,
      // Safari/iOS stutters with aggressive lerp + syncTouch; soften there.
      lerp: isAppleTouch ? 0.1 : 0.085,
      smoothWheel: true,
      syncTouch: !isAppleTouch,
      touchMultiplier: 1.4,
      wheelMultiplier: 1,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smooth in-page anchor links through Lenis (CSS smooth scroll is disabled
    // while Lenis runs, so without this, #links would jump instantly).
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest?.(
        'a[href*="#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      const samePage =
        url.pathname === window.location.pathname &&
        url.search === window.location.search;
      if (!samePage || !url.hash || url.hash === "#") return;
      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -88 });
      history.pushState(null, "", url.hash);
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onAnchorClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
