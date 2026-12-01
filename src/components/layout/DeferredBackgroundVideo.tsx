"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

interface DeferredBackgroundVideoProps {
  src: string;
  poster: string;
  className: string;
  style?: CSSProperties;
}

export default function DeferredBackgroundVideo({
  src,
  poster,
  className,
  style,
}: DeferredBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster}
      autoPlay={shouldLoad}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      style={shouldLoad ? style : undefined}
    >
      {shouldLoad && <source src={src} type="video/mp4" />}
    </video>
  );
}
