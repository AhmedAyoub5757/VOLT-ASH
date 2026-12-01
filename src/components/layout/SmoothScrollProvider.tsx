"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { syncLenisWithScrollTrigger, initGsap } from "@/lib/animations/gsapUtils";

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    initGsap();
    const unsyncLenis = syncLenisWithScrollTrigger(lenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      unsyncLenis();
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
