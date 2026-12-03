"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ImageTunnel = dynamic(() => import("./ImageTunnel"), { ssr: false });

export default function DeferredImageTunnel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[90svh] min-h-[420px] max-h-[820px]"
      data-navbar-theme="dark"
    >
      {isNearViewport && (
        <ImageTunnel className="!h-full !min-h-0 !max-h-none" />
      )}
    </div>
  );
}
