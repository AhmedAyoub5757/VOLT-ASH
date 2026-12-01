"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/data/products";
import QuickAddButton from "@/components/product/QuickAddButton";

interface DropSlide {
  id: string;
  productId: string;
  src: string;
  alt: string;
  piece: string;
  fabric: string;
  weight: string;
  caption: string;
  shutterAngle: string;
}

const SLIDES: DropSlide[] = [
  {
    id: "01",
    productId: "core-field-set",
    src: "/assets/seasonal-drop/voltage-field-1.jpg",
    alt: "Voltage Field — SS26 Look 01",
    piece: "Core Field Set",
    fabric: "Midweight loopback jersey",
    weight: "380 GSM",
    caption: "Balanced proportions built for daylight wear and easy layering.",
    shutterAngle: "polygon(0% 0%, 88% 0%, 100% 100%, 12% 100%)",
  },
  {
    id: "01A",
    productId: "signal-shell",
    src: "/assets/seasonal-drop/voltage-field-1-1.jpg",
    alt: "Voltage Field — SS26 Look 01A",
    piece: "Signal Shell",
    fabric: "Brushed ripstop cotton",
    weight: "240 GSM",
    caption: "The signature capsule. Red as the pulse against ash and cream.",
    shutterAngle: "polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%)",
  },
  {
    id: "01B",
    productId: "ash-utility-pant",
    src: "/assets/seasonal-drop/voltage-field-1-2.jpg",
    alt: "Voltage Field — SS26 Look 01B",
    piece: "Ash Utility Pant",
    fabric: "Garment-dyed canvas",
    weight: "310 GSM",
    caption: "Relaxed drape grounded in muted stone, ash, and cream tones.",
    shutterAngle: "polygon(0% 0%, 92% 0%, 100% 100%, 8% 100%)",
  },
  {
    id: "02",
    productId: "drift-overshirt",
    src: "/assets/seasonal-drop/voltage-field-2.jpg",
    alt: "Voltage Field — SS26 Look 02",
    piece: "Drift Overshirt",
    fabric: "Woven technical twill",
    weight: "210 GSM",
    caption: "Lightweight structure with subtle contrast trim and clean seams.",
    shutterAngle: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)",
  },
];

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SHUTTER_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const SLIDE_DURATION = 4800;
const FIXED_FRAME_ASPECT = "7 / 9";

export default function SeasonalDrop() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showContactSheet, setShowContactSheet] = useState(false);

  const goToSlide = (nextIdx: number) => {
    setActiveIndex((nextIdx + SLIDES.length) % SLIDES.length);
  };

  const nextSlide = () => goToSlide(activeIndex + 1);
  const prevSlide = () => goToSlide(activeIndex - 1);

  // Auto-advance timer (pauses on hover or while viewing contact sheet)
  useEffect(() => {
    if (isPaused || showContactSheet) return;
    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(intervalId);
  }, [isPaused, showContactSheet, activeIndex]);

  // Keyboard left/right navigation when section is in viewport
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const inView =
        rect.top < window.innerHeight * 0.8 &&
        rect.bottom > window.innerHeight * 0.2;
      if (!inView) return;

      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % SLIDES.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Scroll-driven subtle parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  const currentSlide = SLIDES[activeIndex];
  const currentProduct = PRODUCTS.find(
    (product) => product.id === currentSlide.productId,
  );

  return (
    <section
      ref={sectionRef}
      className="layout-section relative w-full overflow-hidden"
      style={{ background: "var(--color-cream)" }}
    >
      <div className="layout-container relative z-10 grid grid-cols-1 items-center gap-[var(--layout-grid-gap)] lg:grid-cols-12 lg:gap-[var(--layout-grid-row-gap)]">
        {/* Left Column: Progress Header, Title, Interactive Look Index & Specs */}
        <motion.div
          style={{ y: copyParallaxY }}
          className="flex flex-col justify-between gap-7 lg:col-span-6"
        >
          {/* Progress Bar (replacing subheading) + Display Title */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            className="flex flex-col gap-5"
          >
            {/* Segmented Progress Track + Arrow Controls */}
            <div className="flex w-full max-w-md items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous look"
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-black/5 focus:outline-none"
                style={{ color: "rgba(26,26,26,0.75)" }}
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>

              <div className="flex flex-1 items-center gap-2">
                {SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${slide.piece}`}
                      className="group relative flex h-4 flex-1 cursor-pointer items-center focus:outline-none"
                    >
                      <div
                        className="h-[2px] w-full overflow-hidden rounded-full"
                        style={{ backgroundColor: "rgba(26,26,26,0.16)" }}
                      >
                        {isActive && (
                          <motion.div
                            key={`${activeIndex}-${isPaused}-${showContactSheet}`}
                            initial={{ scaleX: 0 }}
                            animate={{
                              scaleX: isPaused || showContactSheet ? 0.45 : 1,
                            }}
                            transition={{
                              duration:
                                isPaused || showContactSheet
                                  ? 0.3
                                  : SLIDE_DURATION / 1000,
                              ease: "linear",
                            }}
                            style={{
                              transformOrigin: "left",
                              backgroundColor: "#D93829",
                            }}
                            className="h-full w-full"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next look"
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-black/5 focus:outline-none"
                style={{ color: "rgba(26,26,26,0.75)" }}
              >
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex items-end justify-between gap-4">
              <h2
                className="text-[clamp(2.5rem,5vw,4.25rem)]"
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  color: "rgba(26,26,26,0.94)",
                  lineHeight: 0.96,
                }}
              >
                Voltage Field
              </h2>

              <button
                type="button"
                onClick={() => setShowContactSheet((prev) => !prev)}
                className="mb-1 cursor-pointer text-[10px] uppercase tracking-[0.22em] transition-colors focus:outline-none"
                style={{
                  fontFamily: "var(--font-ui)",
                  color: showContactSheet ? "#D93829" : "rgba(26,26,26,0.6)",
                  fontWeight: showContactSheet ? 600 : 400,
                }}
              >
                {showContactSheet ? "Close Grid" : "Contact Sheet"}
              </button>
            </div>
          </motion.div>

          {/* Interactive Lookbook Index List */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.1, ease: EDITORIAL_EASE }}
            className="flex flex-col divide-y border-y"
            style={{ borderColor: "rgba(26,26,26,0.12)" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative flex cursor-pointer items-center justify-between py-3.5 text-left transition-colors focus:outline-none"
                  style={{ borderColor: "rgba(26,26,26,0.1)" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-look-bar"
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="absolute top-2 bottom-2 left-0 w-[2px]"
                      style={{ backgroundColor: "#D93829" }}
                    />
                  )}

                  <div
                    className={`flex items-baseline gap-4 transition-transform duration-300 ${
                      isActive ? "translate-x-3.5" : "group-hover:translate-x-2"
                    }`}
                  >
                    <span
                      className="font-mono text-[10px] tracking-widest"
                      style={{
                        color: isActive ? "#D93829" : "rgba(26,26,26,0.4)",
                      }}
                    >
                      {slide.id}
                    </span>
                    <span
                      className="text-[14px] uppercase tracking-[0.14em]"
                      style={{
                        fontFamily: "var(--font-ui)",
                        fontWeight: isActive ? 600 : 400,
                        color: isActive
                          ? "rgba(26,26,26,0.95)"
                          : "rgba(26,26,26,0.5)",
                      }}
                    >
                      {slide.piece}
                    </span>
                  </div>

                  <span
                    className="text-[11px] uppercase tracking-[0.15em]"
                    style={{
                      fontFamily: "var(--font-ui)",
                      color: isActive
                        ? "rgba(26,26,26,0.75)"
                        : "rgba(26,26,26,0.35)",
                    }}
                  >
                    {slide.fabric}
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* Masked Editorial Caption + Spec Readout */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
            className="flex min-h-[6.5rem] flex-col justify-between gap-4"
          >
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentSlide.src}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                  className="max-w-md text-[14px] leading-relaxed"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "rgba(26,26,26,0.74)",
                  }}
                >
                  {currentSlide.caption}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-1">
              <div className="flex flex-col gap-0.5">
                <span
                  className="text-[9px] uppercase tracking-[0.25em]"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "rgba(26,26,26,0.45)",
                  }}
                >
                  Spec Weight
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentSlide.weight}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="text-[12px] font-medium"
                    style={{
                      fontFamily: "var(--font-ui)",
                      color: "rgba(26,26,26,0.85)",
                    }}
                  >
                    {currentSlide.weight}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="flex flex-col gap-0.5">
                <span
                  className="text-[9px] uppercase tracking-[0.25em]"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "rgba(26,26,26,0.45)",
                  }}
                >
                  Colorway
                </span>
                <span
                  className="text-[12px] font-medium"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "rgba(26,26,26,0.85)",
                  }}
                >
                  Signal / Ash / Cream
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span
                  className="text-[9px] uppercase tracking-[0.25em]"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "rgba(26,26,26,0.45)",
                  }}
                >
                  Edition
                </span>
                <span
                  className="text-[12px] font-medium"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "rgba(26,26,26,0.85)",
                  }}
                >
                  04-Piece Capsule
                </span>
              </div>
            </div>

            {currentProduct && (
              <div className="flex items-center justify-between border-t border-[var(--color-ink)]/10 pt-4">
                <div className="flex flex-col gap-1">
                  <span
                    className="text-[9px] uppercase tracking-[0.25em]"
                    style={{
                      fontFamily: "var(--font-ui)",
                      color: "rgba(26,26,26,0.45)",
                    }}
                  >
                    {currentProduct.name}
                  </span>
                  <span
                    className="text-lg font-medium"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-ink)",
                    }}
                  >
                    ${currentProduct.price}
                  </span>
                </div>
                <QuickAddButton product={currentProduct} />
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* Right Column: Slanted Shutter + Chromatic Pulse Frame & Contact Sheet */}
        <motion.div
          style={{ y: visualParallaxY }}
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="relative flex w-full flex-col items-center lg:col-span-6"
        >
          <div
            onClick={nextSlide}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{
              aspectRatio: FIXED_FRAME_ASPECT,
              background: "rgba(26,26,26,0.06)",
            }}
            className="group relative w-full max-w-[400px] cursor-pointer overflow-hidden rounded-[20px] shadow-[0_24px_60px_-15px_rgba(26,26,26,0.18)]"
          >
            {/* Slanted Shutter + Signal Pulse Image Transition */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={currentSlide.src}
                initial={{
                  clipPath: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
                  scale: 1.1,
                  x: 16,
                }}
                animate={{
                  clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                  scale: 1,
                  x: 0,
                }}
                exit={{
                  clipPath: currentSlide.shutterAngle,
                  scale: 0.96,
                  x: -14,
                  opacity: 0.25,
                }}
                transition={{
                  duration: 0.85,
                  ease: SHUTTER_EASE,
                }}
                className="relative h-full w-full"
              >
                {/* Signal-Red ghost offset during arrival */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.45, x: 10 }}
                  animate={{ opacity: 0, x: 0 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                  className="pointer-events-none absolute inset-0"
                >
                  <Image
                    src={currentSlide.src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 90vw, 55vw"
                    className="object-cover mix-blend-screen select-none"
                    style={{ filter: "sepia(100%) hue-rotate(-35deg) saturate(3)" }}
                  />
                </motion.div>

                <Image
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 55vw"
                  className="object-cover transition-transform duration-700 ease-out select-none group-hover:scale-[1.03]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Brief Signal-Red shutter flash line on transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`flash-${currentSlide.id}`}
                initial={{ scaleY: 0, opacity: 0.7 }}
                animate={{ scaleY: [0, 1, 0], opacity: [0.7, 0.45, 0] }}
                transition={{ duration: 0.65, ease: SHUTTER_EASE }}
                style={{
                  transformOrigin: "top",
                  backgroundColor: "#D93829",
                }}
                className="pointer-events-none absolute top-0 right-0 z-20 h-full w-[3px]"
              />
            </AnimatePresence>

            {/* Top Editorial Frame Metadata Overlay */}
            <div className="pointer-events-none absolute top-4 right-4 left-4 z-20 flex items-center justify-between">
              <span
                className="rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-md"
                style={{
                  backgroundColor: "rgba(245, 242, 235, 0.82)",
                  color: "#1A1A1A",
                }}
              >
                LOOK {currentSlide.id} / 04
              </span>

              <span
                className="rounded-full px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] backdrop-blur-md"
                style={{
                  backgroundColor: "rgba(26, 26, 26, 0.76)",
                  color: "#F5F2EB",
                }}
              >
                SS26 ARCHIVE
              </span>
            </div>

            {/* Clean Lucide Next Look Pill on Hover */}
            <div className="pointer-events-none absolute right-4 bottom-4 z-20 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] shadow-md backdrop-blur-md"
                style={{
                  backgroundColor: "rgba(26, 26, 26, 0.85)",
                  color: "#F5F2EB",
                  fontFamily: "var(--font-ui)",
                }}
              >
                Next Look
                <ArrowRight className="h-3 w-3" strokeWidth={2} />
              </span>
            </div>
          </div>

          {/* Expandable Contact Sheet Strip */}
          <AnimatePresence initial={false}>
            {showContactSheet && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -6 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="w-full max-w-[400px] overflow-hidden"
              >
                <div className="grid grid-cols-4 gap-2 pt-3">
                  {SLIDES.map((slide, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <motion.button
                        key={`thumb-${slide.id}`}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setActiveIndex(idx)}
                        className="group relative aspect-[7/9] cursor-pointer overflow-hidden rounded-[10px] focus:outline-none"
                        style={{
                          border: isSelected
                            ? "1.5px solid #D93829"
                            : "1px solid rgba(26,26,26,0.14)",
                        }}
                      >
                        <Image
                          src={slide.src}
                          alt={slide.alt}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span
                          className="pointer-events-none absolute bottom-1 left-1 rounded px-1 py-0.5 font-mono text-[8px] uppercase tracking-wider"
                          style={{
                            backgroundColor: isSelected
                              ? "#D93829"
                              : "rgba(26,26,26,0.75)",
                            color: "#F5F2EB",
                          }}
                        >
                          {slide.id}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
