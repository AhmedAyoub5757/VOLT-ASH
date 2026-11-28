"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);

  if (!images.length) return null;

  const hasMultiple = images.length > 1;
  const prev = () => setActive((a) => (a - 1 + images.length) % images.length);
  const next = () => setActive((a) => (a + 1) % images.length);

  return (
    <div className="flex flex-col gap-3.5">
      {/* Main Image Stage */}
      <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[var(--color-ink)]/5">
        <img
          src={images[active]}
          alt={`${name} — view ${active + 1}`}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-ink)]/10 bg-[#fffaf0]/90 text-[var(--color-ink)] shadow-sm backdrop-blur-xs transition hover:scale-105 hover:bg-[#fffaf0] active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-3.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-ink)]/10 bg-[#fffaf0]/90 text-[var(--color-ink)] shadow-sm backdrop-blur-xs transition hover:scale-105 hover:bg-[#fffaf0] active:scale-95"
            >
              <ChevronRight size={18} />
            </button>

            <span className="pointer-events-none absolute bottom-3.5 right-3.5 rounded-full bg-[var(--color-ink)]/65 px-2.5 py-1 font-[var(--font-ui)] text-[11px] font-medium tracking-wide text-[#fffaf0] backdrop-blur-xs">
              {active + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {hasMultiple && (
        <div className="flex flex-wrap gap-2.5">
          {images.map((img, i) => {
            const isSelected = i === active;
            return (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Select ${name} image ${i + 1}`}
                aria-current={isSelected ? "true" : "false"}
                className={`aspect-[4/5] w-16 overflow-hidden rounded-[10px] transition-all ${
                  isSelected
                    ? "ring-2 ring-[var(--color-red)] ring-offset-2 ring-offset-transparent opacity-100"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}