"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Lock, ChevronDown } from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";
import { CATEGORIES } from "@/lib/data/categories";

const QUICK_LINKS = [
  { label: "Shop All", href: "/collections/all" },
  { label: "New Arrivals", href: "/collections/all" },
  { label: "Lookbook", href: "/#lookbook" },
  { label: "Seasonal Drop", href: "/#seasonal-drop" },
];

const MODEL_IMAGE_MAP: Record<string, string> = {
  "activewear": "/assets/lookbook/models/model-activewear.jpg",
  "boho-chic": "/assets/lookbook/models/model-boho-chic.jpg",
  "casual-wear": "/assets/lookbook/models/model-casual-wear.jpg",
  "modest-wear": "/assets/lookbook/models/model-modest-wear.jpg",
  "smart-casual": "/assets/lookbook/models/model-smart-casual.jpg",
  "streetwear": "/assets/lookbook/models/model-streetwear.jpg",
};

const HIDE_AFTER_SCROLL_MS = 2500;

export default function Navbar() {
  const count = useCartStore((s) => s.totalCount());
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [fallbackStep, setFallbackStep] = useState(0);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const rawSlug = hoveredSlug ?? CATEGORIES[0]?.slug ?? "streetwear";
  const normalizedSlug = rawSlug.toLowerCase().trim().replace(/\s+/g, "-");

  // Reset fallback chain whenever hovered category changes
  useEffect(() => {
    setFallbackStep(0);
  }, [normalizedSlug]);

  const candidateSources = [
    MODEL_IMAGE_MAP[normalizedSlug] ?? `/assets/lookbook/models/model-${normalizedSlug}.jpg`,
    `/assets/lookbook/models/model-${normalizedSlug}.jpeg`,
    `/assets/lookbook/models/model-${normalizedSlug}.png`,
    `/assets/lookbook/models/model-${normalizedSlug}.webp`,
    `/assets/hero/${normalizedSlug}.jpg`,
  ];

  const activeImageSrc = candidateSources[Math.min(fallbackStep, candidateSources.length - 1)];

  const scheduleScrollHide = useCallback(() => {
    if (scrollHideTimer.current) clearTimeout(scrollHideTimer.current);
    scrollHideTimer.current = setTimeout(() => {
      if (window.scrollY > 80 && !open) {
        setVisible(false);
      }
    }, HIDE_AFTER_SCROLL_MS);
  }, [open]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY <= 80) {
        setVisible(true);
        if (scrollHideTimer.current) clearTimeout(scrollHideTimer.current);
      } else {
        setVisible(true);
        scheduleScrollHide();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollHideTimer.current) clearTimeout(scrollHideTimer.current);
    };
  }, [scheduleScrollHide]);

  const handleEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (scrollHideTimer.current) clearTimeout(scrollHideTimer.current);
    setVisible(true);
    setOpen(true);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => {
      setOpen(false);
      setHoveredSlug(null);
      if (window.scrollY > 80) {
        scheduleScrollHide();
      }
    }, 150);
  };

  return (
    <header
      onMouseEnter={() => {
        setVisible(true);
        if (scrollHideTimer.current) clearTimeout(scrollHideTimer.current);
      }}
      onMouseLeave={handleLeave}
      className={`navbar ${visible || open ? "navbar--visible" : "navbar--hidden"}`}
    >
      <nav className="navbar__links navbar__links--left">
        <button
          type="button"
          onMouseEnter={handleEnter}
          onClick={() => setOpen((prev) => !prev)}
          className="navbar__shop-trigger"
          aria-expanded={open}
        >
          <span>SHOP</span>
          <ChevronDown
            size={14}
            strokeWidth={1.75}
            style={{
              flexShrink: 0,
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.25s ease",
            }}
          />
        </button>
        <Link href="/collections/all">COLLECTIONS</Link>
        <Link href="/#lookbook">LOOKBOOK</Link>
      </nav>

      <Link href="/" className="navbar__logo">
        <img
          src="/assets/brand/logo-mark.png"
          alt="VOLT & ASH"
          style={{ height: 42, width: "auto" }}
        />
      </Link>

      <div className="navbar__icons">
        <Link href="/checkout" aria-label="Checkout" title="Checkout">
          <Lock size={18} strokeWidth={1.6} color="currentColor" />
        </Link>
        <Link href="/cart" aria-label="Cart" style={{ position: "relative" }}>
          <ShoppingBag size={19} strokeWidth={1.5} color="currentColor" />
          {count > 0 && (
            <span
              style={{
                position: "absolute",
                top: -7,
                right: -9,
                background: "var(--color-red)",
                color: "var(--color-cream)",
                borderRadius: "50%",
                width: 16,
                height: 16,
                fontSize: 9,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-ui)",
              }}
            >
              {count}
            </span>
          )}
        </Link>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            onMouseEnter={handleEnter}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
            className="fixed left-0 right-0 z-40 w-full overflow-hidden border-t border-b border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
            style={{
              top: "74px",
              background:
                "radial-gradient(circle at 12% 18%, rgba(28, 72, 47, 0.42) 0%, transparent 48%), radial-gradient(circle at 88% 85%, rgba(168, 36, 36, 0.28) 0%, transparent 50%), linear-gradient(160deg, #090e0b 0%, #0f1913 52%, #070b09 100%)",
              color: "#fffaf0",
            }}
          >
            {/* Rich atmospheric glow orbs */}
            <div
              className="pointer-events-none absolute -top-28 -left-20 h-[420px] w-[420px] rounded-full blur-[120px] opacity-35"
              style={{ background: "var(--color-green, #1e4d34)" }}
            />
            <div
              className="pointer-events-none absolute -bottom-28 -right-20 h-[420px] w-[420px] rounded-full blur-[130px] opacity-30"
              style={{ background: "var(--color-red, #b91c1c)" }}
            />

            <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-12 gap-10 px-[6dvh] py-[5dvh]">
              <motion.div
                className="col-span-4 flex flex-col gap-3"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
              >
                <span
                  className="mb-2 text-[10px] font-medium uppercase tracking-[0.3em]"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "rgba(255,250,240,0.45)",
                  }}
                >
                  Shop By Style
                </span>
                {CATEGORIES.map((cat) => (
                  <motion.div
                    key={cat.slug}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      href={`/collections/${cat.slug}`}
                      onMouseEnter={() => setHoveredSlug(cat.slug)}
                      className="block text-[1.4rem] transition-opacity"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontStyle: "italic",
                        color: "#fffaf0",
                        opacity: hoveredSlug && hoveredSlug !== cat.slug ? 0.4 : 1,
                      }}
                    >
                      {cat.name}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                className="col-span-3 flex flex-col gap-3"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: { staggerChildren: 0.04, delayChildren: 0.1 },
                  },
                }}
              >
                <span
                  className="mb-2 text-[10px] font-medium uppercase tracking-[0.3em]"
                  style={{
                    fontFamily: "var(--font-ui)",
                    color: "rgba(255,250,240,0.45)",
                  }}
                >
                  Discover
                </span>
                {QUICK_LINKS.map((link) => (
                  <motion.div
                    key={link.label}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      href={link.href}
                      className="block text-[13px] uppercase tracking-[0.1em] transition-colors hover:text-white"
                      style={{
                        fontFamily: "var(--font-ui)",
                        color: "rgba(255,250,240,0.75)",
                      }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>

              <div
                className="col-span-5 relative overflow-hidden border border-white/10"
                style={{
                  borderRadius: "16px",
                  aspectRatio: "16 / 10",
                  backgroundColor: "#121c16",
                }}
              >
                <img
                  key={`${normalizedSlug}-${fallbackStep}`}
                  src={activeImageSrc}
                  alt={CATEGORIES.find((c) => c.slug === rawSlug)?.name ?? ""}
                  onError={() => {
                    if (fallbackStep < candidateSources.length - 1) {
                      setFallbackStep((s) => s + 1);
                    }
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
                  style={{ objectPosition: "center top" }}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(9,14,11,0.88) 0%, rgba(9,14,11,0.2) 50%, transparent 100%)",
                  }}
                />
                <span
                  className="absolute bottom-4 left-4 text-[1.1rem]"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    color: "#fffaf0",
                  }}
                >
                  {CATEGORIES.find((c) => c.slug === rawSlug)?.name}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}