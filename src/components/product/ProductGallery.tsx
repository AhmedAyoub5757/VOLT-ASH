"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);

  if (!images.length) return null;

  const hasMultiple = images.length > 1;
  const prev = () => setActive((a) => (a - 1 + images.length) % images.length);
  const next = () => setActive((a) => (a + 1) % images.length);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Lookbook Frame */}
      <div
        className="group relative aspect-square w-full overflow-hidden rounded-[24px] border border-[var(--color-ink)]/12"
        style={{ background: "rgba(255, 147, 164, 0.16)" }}
      >
        <Image
          src={images[active]}
          alt={`${name} — look ${active + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          preload={active === 0}
          fetchPriority={active === 0 ? "high" : "auto"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          style={{ transitionTimingFunction: "var(--ease-cinematic)" }}
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-ink)]/15 shadow-sm transition-transform hover:scale-105 active:scale-95"
              style={{
                background: "rgba(255, 250, 240, 0.92)",
                color: "var(--color-ink)",
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-ink)]/15 shadow-sm transition-transform hover:scale-105 active:scale-95"
              style={{
                background: "rgba(255, 250, 240, 0.92)",
                color: "var(--color-ink)",
              }}
            >
              <ChevronRight size={18} />
            </button>

            <span
              className="pointer-events-none absolute bottom-4 right-4 rounded-full px-3 py-1 text-[11px] font-medium tracking-wider"
              style={{
                fontFamily: "var(--font-ui)",
                background: "var(--color-green)",
                color: "var(--color-cream)",
              }}
            >
              {active + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {hasMultiple && (
        <div className="flex flex-wrap gap-3">
          {images.map((img, i) => {
            const isSelected = i === active;
            return (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Select ${name} image ${i + 1}`}
                aria-current={isSelected ? "true" : "false"}
                className="aspect-[4/5] w-16 overflow-hidden rounded-[12px] border transition-all duration-200"
                style={{
                  borderColor: isSelected
                    ? "var(--color-red)"
                    : "rgba(26, 26, 26, 0.14)",
                  boxShadow: isSelected
                    ? "0 0 0 2px rgba(207, 0, 35, 0.25)"
                    : "none",
                  opacity: isSelected ? 1 : 0.65,
                }}
              >
                <Image
                  src={img}
                  alt=""
                  width={64}
                  height={80}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}