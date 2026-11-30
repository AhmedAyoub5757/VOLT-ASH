"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Coffee,
  Briefcase,
  Dumbbell,
  Moon,
  Flower2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { CATEGORIES } from "@/lib/data/categories";

const ICONS: Record<string, LucideIcon> = {
  streetwear: Flame,
  "casual-wear": Coffee,
  "smart-casual": Briefcase,
  activewear: Dumbbell,
  "modest-wear": Moon,
  "boho-chic": Flower2,
};

const WATERMARK_PHRASES: Record<string, string> = {
  streetwear: "RAW EDGE",
  "casual-wear": "EASY DAY",
  "smart-casual": "SHARP EASE",
  activewear: "IN MOTION",
  "modest-wear": "GRACE FORM",
  "boho-chic": "FREE DRAPE",
};

const RING_SIZE = 156;
const STROKE = 1.25;
const RADIUS = RING_SIZE / 2 - 8;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function CategoryRings() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const activeWatermark = activeSlug
    ? WATERMARK_PHRASES[activeSlug] ?? "SEASON EDIT"
    : null;

  return (
    <section
      className="relative w-full overflow-hidden py-24 md:py-32 px-6 md:px-12"
      style={{ background: "var(--color-cream)" }}
    >
      {/* Ambient floating shapes */}
      <FloatingShape top="6%" left="4%" size={220} color="var(--color-green)" opacity={0.06} duration={18} />
      <FloatingShape top="58%" left="86%" size={260} color="var(--color-red)" opacity={0.045} duration={22} reverse />
      <FloatingShape top="82%" left="12%" size={150} color="var(--color-green)" opacity={0.05} duration={15} />

      {/* Editorial phrase watermark in the background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <AnimatePresence mode="wait">
          {activeWatermark && (
            <motion.span
              key={activeWatermark}
              initial={{ opacity: 0, letterSpacing: "0.08em", y: 18 }}
              animate={{ opacity: 0.045, letterSpacing: "0.02em", y: 0 }}
              exit={{ opacity: 0, letterSpacing: "-0.02em", y: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap text-[14vw] uppercase"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-ink)",
              }}
            >
              {activeWatermark}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-16 md:gap-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span
            className="text-[11px] font-medium uppercase tracking-[0.36em]"
            style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}
          >
            Shop By Style
          </span>

          <h2
            className="text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98]"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
          >
            Find Your Line
          </h2>
        </motion.div>

        {/* Rings Row */}
        <div className="flex w-full flex-wrap items-start justify-center gap-x-8 gap-y-12 sm:gap-x-10 lg:gap-x-12">
          {CATEGORIES.map((cat, i) => (
            <RingItem
              key={cat.slug}
              category={cat}
              index={i}
              isDimmed={activeSlug !== null && activeSlug !== cat.slug}
              onHoverStart={() => setActiveSlug(cat.slug)}
              onHoverEnd={() => setActiveSlug(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function RingItem({
  category,
  index,
  isDimmed,
  onHoverStart,
  onHoverEnd,
}: {
  category: { slug: string; name: string; tagline: string };
  index: number;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const Icon = ICONS[category.slug] ?? Flame;
  const formattedNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.65, 0, 0.35, 1] }}
      className="transition-opacity duration-500"
      style={{ opacity: isDimmed ? 0.45 : 1 }}
    >
      <Link
        href={`/collections/${category.slug}`}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        className="group flex w-[136px] sm:w-[156px] flex-col items-center gap-5 focus:outline-none"
      >
        {/* Single Ring Container */}
        <div className="relative flex aspect-square w-full items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
          {/* Minimalist Top-Center Index Marker straddling the ring */}
          <span
            className="absolute -top-0.5 left-1/2 z-20 -translate-x-1/2 px-2 text-[10px] font-medium tracking-[0.26em] text-[var(--color-green)]/75 transition-all duration-300 group-hover:tracking-[0.32em] group-hover:text-[var(--color-red)]"
            style={{
              fontFamily: "var(--font-ui)",
              background: "var(--color-cream)",
            }}
          >
            {formattedNumber}
          </span>

          {/* Static base ring */}
          <svg
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            className="absolute inset-0 h-full w-full"
          >
            <circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="var(--color-green)"
              strokeOpacity={0.22}
              strokeWidth={STROKE}
            />
          </svg>

          {/* Draw-on crimson ring */}
          <svg
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="var(--color-red)"
              strokeWidth={STROKE + 0.75}
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE}
              className="transition-[stroke-dashoffset] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[stroke-dashoffset:0]"
            />
          </svg>

          {/* Soft radial fill wash */}
          <div
            className="absolute inset-[10px] rounded-full scale-90 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(45,90,39,0.11) 0%, rgba(180,50,40,0.04) 65%, transparent 100%)",
            }}
          />

          {/* Center Icon */}
          <div className="relative z-10 text-[var(--color-green)] transition-colors duration-500 group-hover:text-[var(--color-red)]">
            <Icon
              size={34}
              strokeWidth={1.35}
              className="transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-[8deg]"
            />
          </div>
        </div>

        {/* Label + Inline Hover Arrow + Tagline */}
        <div className="flex flex-col items-center gap-1.5 text-center">
          <div className="relative inline-flex items-center gap-1">
            <span
              className="relative text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 group-hover:text-[var(--color-red)]"
              style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}
            >
              {category.name}
              <span
                className="absolute -bottom-1 left-1/2 h-[1px] w-0 -translate-x-1/2 transition-all duration-500 ease-out group-hover:w-full"
                style={{ background: "var(--color-red)" }}
              />
            </span>

            <ArrowRight
              size={13}
              strokeWidth={1.75}
              className="-translate-x-1.5 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:opacity-100"
              style={{ color: "var(--color-red)" }}
            />
          </div>

          <span
            className="line-clamp-2 max-w-[150px] translate-y-1 text-[12px] leading-snug opacity-0 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-75"
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              color: "var(--color-ink)",
            }}
          >
            {category.tagline}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Ambient floating shape ──────────────────────────────────── */
function FloatingShape({
  top,
  left,
  size,
  color,
  opacity,
  duration,
  reverse = false,
}: {
  top: string;
  left: string;
  size: number;
  color: string;
  opacity: number;
  duration: number;
  reverse?: boolean;
}) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute rounded-full blur-3xl"
      style={{ top, left, width: size, height: size, background: color, opacity }}
      animate={{
        y: reverse ? [0, 28, 0] : [0, -28, 0],
        x: reverse ? [0, -18, 0] : [0, 18, 0],
      }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}