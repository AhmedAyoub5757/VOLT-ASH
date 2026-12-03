"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    let disposed = false;
    let lenis: Lenis | null = null;
    let unsyncLenis = () => {};

    const initialize = () => {
      void Promise.all([
        import("lenis"),
        import("gsap"),
        import("@/lib/animations/gsapUtils"),
      ]).then(([lenisModule, gsapModule, gsapUtils]) => {
        if (disposed) return;

        lenis = new lenisModule.default({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        gsapUtils.initGsap();
        unsyncLenis = gsapUtils.syncLenisWithScrollTrigger(lenis);
        gsapModule.default.ticker.lagSmoothing(0);
      });
    };

    let cancelScheduledInitialization: () => void;
    if ("requestIdleCallback" in window) {
      const idleCallback = window.requestIdleCallback(initialize, {
        timeout: 2000,
      });
      cancelScheduledInitialization = () =>
        window.cancelIdleCallback(idleCallback);
    } else {
      const timeout = globalThis.setTimeout(initialize, 500);
      cancelScheduledInitialization = () => globalThis.clearTimeout(timeout);
    }

    return () => {
      disposed = true;
      cancelScheduledInitialization();
      unsyncLenis();
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
