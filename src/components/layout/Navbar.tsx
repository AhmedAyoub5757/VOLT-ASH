"use client";

import { useState, useRef, useEffect, useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Lock,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";
import { CATEGORIES } from "@/lib/data/categories";

const BENTO = [
  {
    slug: "streetwear",
    image: "/assets/products/streetwear-product.jpg",
    layout: "tall" as const,
  },
  {
    slug: "casual-wear",
    image: "/assets/products/casual-wear-product.jpg",
    layout: "wide" as const,
  },
  {
    slug: "smart-casual",
    image: "/assets/products/smart-casual-product.jpg",
    layout: "wide" as const,
  },
];

const IDLE_HIDE_MS = 1400;
const TOP_PX = 12;
const SCROLL_DELTA = 8;

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function categoryBySlug(slug: string) {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function NavbarFallback() {
  return (
    <header
      className="navbar navbar--visible navbar--glass navbar--light"
      aria-hidden="true"
    >
      <nav className="navbar__links navbar__links--left">
        <span className="navbar__shop-trigger">SHOP</span>
        <span>COLLECTIONS</span>
      </nav>
      <span className="navbar__logo">
        <Image
          src="/assets/brand/logo-mark.png"
          alt=""
          width={78}
          height={42}
          sizes="78px"
          style={{ height: 42, width: "auto" }}
        />
      </span>
      <span className="navbar__mobile-toggle">
        <Menu size={22} strokeWidth={1.7} />
      </span>
      <div className="navbar__icons">
        <Lock size={18} strokeWidth={1.6} />
        <ShoppingBag size={19} strokeWidth={1.5} />
      </div>
    </header>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);

  return (
    <NavbarContent
      key={pathname}
      pathname={pathname}
      visible={visible}
      setVisible={setVisible}
    />
  );
}

function NavbarContent({
  pathname,
  visible,
  setVisible,
}: {
  pathname: string;
  visible: boolean;
  setVisible: (visible: boolean) => void;
}) {
  const count = useCartStore((s) => s.totalCount());
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastY = useRef(0);
  const hovering = useRef(false);
  const openRef = useRef(open);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const clearIdle = () => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
  };

  const armIdleHide = useCallback(() => {
    clearIdle();
    idleTimer.current = setTimeout(() => {
      if (hovering.current || openRef.current) return;
      if (window.scrollY <= TOP_PX) return;
      setVisible(false);
    }, IDLE_HIDE_MS);
  }, [setVisible]);

  const surfaceIsLight = useCallback((y: number) => {
    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 72;
    const scanY = Math.min(headerHeight / 2, window.innerHeight - 1);
    const themedSurface = Array.from(
      document.querySelectorAll<HTMLElement>("[data-navbar-theme]"),
    ).find((element) => {
      const bounds = element.getBoundingClientRect();
      return bounds.top <= scanY && bounds.bottom > scanY;
    });

    if (themedSurface) {
      return themedSurface.dataset.navbarTheme === "light";
    }

    const hero =
      (pathname === "/" && y < window.innerHeight * 0.82) ||
      (pathname.startsWith("/collections") && y < window.innerHeight * 0.42);
    return !hero;
  }, [pathname]);

  const getAppearance = useCallback(() => {
    const y = window.scrollY;
    return Number(y > TOP_PX) | (Number(surfaceIsLight(y)) << 1);
  }, [surfaceIsLight]);
  const getServerAppearance = useCallback(
    () => Number(pathname !== "/" && !pathname.startsWith("/collections")) << 1,
    [pathname],
  );
  const appearance = useSyncExternalStore(
    subscribeToScroll,
    getAppearance,
    getServerAppearance,
  );
  const scrolled = (appearance & 1) !== 0;
  const onLight = (appearance & 2) !== 0;

  useEffect(() => {
    lastY.current = window.scrollY;
    if (window.scrollY > TOP_PX) armIdleHide();

    const handleScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      if (Math.abs(delta) < SCROLL_DELTA) return;
      lastY.current = y;

      if (openRef.current || mobileOpen || hovering.current) {
        setVisible(true);
        clearIdle();
        return;
      }

      if (y <= TOP_PX) {
        setVisible(true);
        clearIdle();
        return;
      }

      if (delta > 0) {
        setVisible(false);
        setOpen(false);
        clearIdle();
        return;
      }

      setVisible(true);
      armIdleHide();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearIdle();
    };
  }, [armIdleHide, mobileOpen, setVisible]);

  useEffect(() => {
    if (!open && !mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 767) setMobileOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const handleEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    clearIdle();
    hovering.current = true;
    setVisible(true);
    setOpen(true);
  };

  const handleLeave = () => {
    hovering.current = false;
    closeTimer.current = setTimeout(() => {
      setOpen(false);
      if (window.scrollY > TOP_PX) armIdleHide();
    }, 160);
  };

  return (
    <header
      ref={headerRef}
      onMouseEnter={() => {
        clearIdle();
        hovering.current = true;
        setVisible(true);
      }}
      onMouseLeave={handleLeave}
      className={[
        "navbar",
        visible || open || mobileOpen ? "navbar--visible" : "navbar--hidden",
        open ? "navbar--open" : "",
        mobileOpen ? "navbar--mobile-open" : "",
        scrolled && !open ? "navbar--glass" : "",
        !open ? (onLight ? "navbar--light" : "navbar--over-dark") : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <nav className="navbar__links navbar__links--left">
        <button
          type="button"
          onMouseEnter={handleEnter}
          onClick={() => setOpen((prev) => !prev)}
          className="navbar__shop-trigger"
          aria-expanded={open}
          aria-controls="shop-menu"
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
        <Image
          src="/assets/brand/logo-mark.png"
          alt="VOLT & ASH"
          width={78}
          height={42}
          sizes="78px"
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

      <button
        type="button"
        className="navbar__mobile-toggle"
        onClick={() => {
          setVisible(true);
          setOpen(false);
          setMobileOpen((previous) => !previous);
        }}
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
      >
        {mobileOpen ? (
          <X size={23} strokeWidth={1.7} />
        ) : (
          <Menu size={23} strokeWidth={1.7} />
        )}
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-menu"
            className="navbar__mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/collections/all" onClick={() => setMobileOpen(false)}>
              Shop all collections
            </Link>
            <Link href="/#lookbook" onClick={() => setMobileOpen(false)}>
              Lookbook
            </Link>
            <div className="navbar__mobile-categories">
              <span>Shop by category</span>
              {CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/collections/${category.slug}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
            <div className="navbar__mobile-account">
              <Link href="/cart" onClick={() => setMobileOpen(false)}>
                Bag{count > 0 ? ` (${count})` : ""}
              </Link>
              <Link href="/checkout" onClick={() => setMobileOpen(false)}>
                Checkout
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="shop-bento"
            id="shop-menu"
            className="navbar__panel"
            onMouseEnter={handleEnter}
            role="region"
            aria-label="Shop"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="navbar__panel-inner">
              <div className="navbar__menu-intro">
                <div className="navbar__menu-heading">
                  <span className="navbar__menu-kicker">VOLT &amp; ASH / SHOP</span>
                  <h2>Find your uniform.</h2>
                  <p>
                    Considered pieces for wherever the day takes you.
                  </p>
                </div>

                <Link
                  href="/collections/all"
                  className="navbar__all-link"
                  onClick={() => setOpen(false)}
                >
                  Shop all pieces
                  <ArrowRight size={15} strokeWidth={1.7} />
                </Link>

                <nav className="navbar__category-grid" aria-label="Shop by category">
                  {CATEGORIES.map((category, index) => (
                    <Link
                      key={category.slug}
                      href={`/collections/${category.slug}`}
                      className="navbar__category-link"
                      onClick={() => setOpen(false)}
                    >
                      <span className="navbar__category-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="navbar__category-name">{category.name}</span>
                      <ArrowUpRight
                        className="navbar__category-arrow"
                        size={15}
                        strokeWidth={1.6}
                      />
                    </Link>
                  ))}
                </nav>
              </div>

              <motion.div
                className="navbar__bento"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
                  },
                }}
              >
                {BENTO.filter((item) => item.layout === "tall").map((item) => {
                  const category = categoryBySlug(item.slug);
                  return (
                    <motion.div
                      key={item.slug}
                      variants={{
                        hidden: { opacity: 0, y: 14 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                      }}
                    >
                      <Link
                        href={`/collections/${item.slug}`}
                        className="navbar__card navbar__card--tall"
                        onClick={() => setOpen(false)}
                      >
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="(max-width: 900px) 50vw, 25vw"
                        />
                        <span className="navbar__card-shade" />
                        <span className="navbar__card-copy">
                          <span className="navbar__card-kicker">
                            {category?.tagline}
                          </span>
                          <span className="navbar__card-title">
                            {category?.name}
                          </span>
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="navbar__bento-stack">
                  {BENTO.filter((item) => item.layout === "wide").map((item) => {
                    const category = categoryBySlug(item.slug);
                    return (
                      <motion.div
                        key={item.slug}
                        variants={{
                          hidden: { opacity: 0, y: 14 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: 0.4,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          },
                        }}
                      >
                        <Link
                          href={`/collections/${item.slug}`}
                          className="navbar__card navbar__card--wide"
                          onClick={() => setOpen(false)}
                        >
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="(max-width: 900px) 50vw, 25vw"
                          />
                          <span className="navbar__card-shade" />
                          <span className="navbar__card-copy">
                            <span className="navbar__card-kicker">
                              {category?.tagline}
                            </span>
                            <span className="navbar__card-title">
                              {category?.name}
                            </span>
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}