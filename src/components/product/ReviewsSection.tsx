"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Review, averageRating } from "@/lib/data/reviews";

const AUTO_ROTATE_MS = 5500;

export default function ReviewsSection({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const total = reviews.length;

  useEffect(() => {
    if (total <= 1 || paused || hovered) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, AUTO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [total, paused, hovered]);

  if (!total) return null;

  const avg = averageRating(reviews);
  const current = reviews[index] ?? reviews[0];
  const isAdvancing = total > 1 && !paused && !hovered;

  const goTo = (nextIndex: number) => {
    setIndex((nextIndex + total) % total);
  };

  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  const fiveStarPct = Math.round(
    (reviews.filter((r) => r.rating >= 5).length / total) * 100,
  );

  return (
    <section
      aria-label="Customer Reviews"
      data-navbar-theme="dark"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-full overflow-hidden border-t border-[var(--color-cream)]/15"
      style={{
        background: "#0c130f",
        color: "var(--color-cream)",
      }}
    >
      <style>{`
        @keyframes reviewQuoteIn {
          0% {
            opacity: 0;
            transform: translateY(18px) skewY(1deg);
            filter: blur(4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) skewY(0deg);
            filter: blur(0);
          }
        }
        @keyframes reviewProgressFill {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
        @keyframes reviewRedOrbDrift {
          0%, 100% {
            opacity: 0.24;
            transform: translate(0, 0) scale(1);
          }
          50% {
            opacity: 0.36;
            transform: translate(14px, -12px) scale(1.06);
          }
        }
        .review-quote-enter {
          animation: reviewQuoteIn 0.65s var(--ease-cinematic, cubic-bezier(0.65, 0, 0.35, 1)) both;
        }
        .review-timer-fill {
          transform-origin: left center;
          animation: reviewProgressFill ${AUTO_ROTATE_MS}ms linear forwards;
        }
        .review-red-orb {
          animation: reviewRedOrbDrift 9s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Red Accent Orb in Bottom-Left Corner */}
      <div
        aria-hidden="true"
        className="review-red-orb pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(207, 0, 35, 0.42) 0%, rgba(207, 0, 35, 0.12) 48%, transparent 72%)",
          filter: "blur(38px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-32">
        {/* Top Micro-Header */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-cream)]/20 pb-5">
          <div className="flex items-center gap-3">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: "var(--color-pink)" }}
            />
            <span
              className="text-[11px] font-medium uppercase"
              style={{
                fontFamily: "var(--font-ui)",
                letterSpacing: "0.22em",
                color: "var(--color-cream)",
              }}
            >
              Garment Dossier // Wearer Notes
            </span>
          </div>

          <div className="flex items-center gap-4">
            {total > 1 && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume auto-rotation" : "Pause auto-rotation"}
                className="flex items-center gap-1.5 rounded-full border border-[var(--color-cream)]/25 px-3 py-1 text-[11px] uppercase transition-colors hover:border-[var(--color-pink)] hover:bg-[var(--color-cream)]/10"
                style={{
                  fontFamily: "var(--font-ui)",
                  letterSpacing: "0.14em",
                  color: "var(--color-cream)",
                }}
              >
                {paused ? <Play size={11} /> : <Pause size={11} />}
                <span>{paused ? "Paused" : hovered ? "Hold" : "Auto"}</span>
              </button>
            )}

            <span
              className="text-xs tabular-nums"
              style={{
                fontFamily: "var(--font-ui)",
                color: "rgba(255, 250, 240, 0.72)",
              }}
            >
              {String(index + 1).padStart(2, "0")} — {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Asymmetrical Split: Giant Score Monolith + Active Quote */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 4 Cols: Monumental Score & Fit Consensus */}
          <div className="flex flex-col justify-between border-b border-[var(--color-cream)]/20 pb-10 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-12">
            <div>
              <div className="flex items-baseline gap-2">
                <span
                  key={avg.toFixed(1)}
                  className="review-quote-enter leading-[0.85] tracking-tighter"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(4.5rem, 8vw, 7.5rem)",
                    color: "var(--color-cream)",
                  }}
                >
                  {avg.toFixed(1)}
                </span>
                <span
                  className="text-xl"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "rgba(255, 250, 240, 0.55)",
                  }}
                >
                  / 5
                </span>
              </div>

              {/* Minimal Hairline Progress Meter */}
              <div
                className="mt-6 h-[2px] w-full overflow-hidden"
                style={{ background: "rgba(255, 250, 240, 0.18)" }}
              >
                <div
                  className="h-full transition-all duration-700"
                  style={{
                    width: `${(avg / 5) * 100}%`,
                    background: "var(--color-pink)",
                    transitionTimingFunction: "var(--ease-cinematic)",
                  }}
                />
              </div>

              <div
                className="mt-4 flex items-center justify-between text-xs"
                style={{
                  fontFamily: "var(--font-ui)",
                  color: "rgba(255, 250, 240, 0.75)",
                }}
              >
                <span>
                  {total} verified {total === 1 ? "entry" : "entries"}
                </span>
                <span>{fiveStarPct}% 5-star</span>
              </div>
            </div>

            {/* Bottom Controls + Slide Indicators on Desktop */}
            {total > 1 && (
              <div className="mt-10 hidden flex-col gap-5 lg:flex">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous review"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-cream)]/30 transition-all duration-200 hover:scale-105 hover:border-[var(--color-pink)] hover:bg-[var(--color-pink)] hover:text-[var(--color-ink)] active:scale-95"
                    style={{ color: "var(--color-cream)" }}
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next review"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-cream)]/30 transition-all duration-200 hover:scale-105 hover:border-[var(--color-pink)] hover:bg-[var(--color-pink)] hover:text-[var(--color-ink)] active:scale-95"
                    style={{ color: "var(--color-cream)" }}
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>

                {/* Auto-Rotate Progress Bars */}
                <div className="flex items-center gap-2">
                  {reviews.map((r, i) => {
                    const active = i === index;
                    return (
                      <button
                        key={r.id ?? i}
                        type="button"
                        onClick={() => goTo(i)}
                        aria-label={`Show review ${i + 1} by ${r.author}`}
                        className="relative h-1.5 flex-1 overflow-hidden rounded-full transition-opacity"
                        style={{
                          background: "rgba(255, 250, 240, 0.22)",
                        }}
                      >
                        {active && (
                          <span
                            key={`${index}-${isAdvancing}`}
                            className={`block h-full w-full rounded-full ${
                              isAdvancing ? "review-timer-fill" : ""
                            }`}
                            style={{
                              background: "var(--color-pink)",
                              transform: isAdvancing ? undefined : "scaleX(1)",
                              transformOrigin: "left center",
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right 8 Cols: Editorial Quote Stage */}
          <div className="flex flex-col justify-between lg:col-span-8">
            <div className="min-h-[210px] md:min-h-[250px]">
              {/* Individual Rating Pips */}
              <div className="mb-6 flex items-center gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => {
                  const filled = i < current.rating;
                  return (
                    <span
                      key={i}
                      className="h-1.5 w-6 rounded-full transition-all duration-300"
                      style={{
                        background: filled
                          ? "var(--color-pink)"
                          : "rgba(255, 250, 240, 0.2)",
                        transform: filled ? "scaleX(1)" : "scaleX(0.9)",
                      }}
                    />
                  );
                })}
              </div>

              <blockquote
                key={index}
                className="review-quote-enter leading-[1.12] tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.85rem, 3.6vw, 3.15rem)",
                  color: "var(--color-cream)",
                }}
              >
                &ldquo;{current.text}&rdquo;
              </blockquote>
            </div>

            {/* Footer Attribution + Mobile Controls */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--color-cream)]/20 pt-6">
              <div
                key={`author-${index}`}
                className="review-quote-enter flex items-center gap-4"
              >
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-cream)]/25 text-xs font-medium uppercase"
                  style={{
                    fontFamily: "var(--font-ui)",
                    background: "rgba(255, 250, 240, 0.14)",
                    color: "var(--color-cream)",
                  }}
                >
                  {current.author.slice(0, 2)}
                </div>
                <div>
                  <p
                    className="text-xs font-medium uppercase"
                    style={{
                      fontFamily: "var(--font-ui)",
                      letterSpacing: "0.14em",
                      color: "var(--color-cream)",
                    }}
                  >
                    {current.author}
                  </p>
                  {current.date && (
                    <time
                      className="text-[11px]"
                      style={{
                        fontFamily: "var(--font-ui)",
                        color: "rgba(255, 250, 240, 0.65)",
                      }}
                    >
                      {current.date}
                    </time>
                  )}
                </div>
              </div>

              {/* Mobile Navigation */}
              {total > 1 && (
                <div className="flex items-center gap-2.5 lg:hidden">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-cream)]/30 transition-transform active:scale-95"
                    style={{ color: "var(--color-cream)" }}
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-cream)]/30 transition-transform active:scale-95"
                    style={{ color: "var(--color-cream)" }}
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}