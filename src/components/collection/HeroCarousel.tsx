"use client";

import React, { useRef } from "react";
import Image from "next/image";

// Hero images located in public/images/assets/hero
const HERO_IMAGES = [
  "activewear.jpg",
  "boho-chic.jpg",
  "casual-wear.jpg",
  "modest-wear.jpg",
  "smart-casual.jpg",
  "streetwear.jpg",
];

export default function HeroCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollPrev = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: -containerRef.current.clientWidth,
        behavior: "smooth",
      });
    }
  };

  const scrollNext = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: containerRef.current.clientWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative w-full overflow-hidden" style={{ height: "56dvh" }}>
      {/* Navigation arrows */}
      <div className="absolute inset-0 flex items-center justify-between pointer-events-none">
        <button
          onClick={scrollPrev}
          aria-label="Previous slide"
          className="p-2 rounded-full bg-white/70 hover:bg-white transition-colors pointer-events-auto"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <button
          onClick={scrollNext}
          aria-label="Next slide"
          className="p-2 rounded-full bg-white/70 hover:bg-white transition-colors pointer-events-auto"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      <div
        ref={containerRef}
        className="flex overflow-x-auto scroll-snap-x mandatory scrollbar-hide"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {HERO_IMAGES.map((file) => (
          <div
            key={file}
            className="flex-none w-full sm:w-1/2 lg:w-1/3 p-2"
            style={{ scrollSnapAlign: "start" }}
          >
            <Image
              src={`/images/assets/hero/${file}`}
              alt={file.replace(/\.jpg$/, "")}
              fill
              className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
