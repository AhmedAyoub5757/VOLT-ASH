"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

type PolicyCategory = "all" | "shipping" | "returns";

interface PolicyClause {
  id: string;
  index: string;
  category: "shipping" | "returns";
  title: string;
  lead: string;
  body: React.ReactNode;
}

const EASE_CINEMATIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SHIPPING_RETURNS_CLAUSES: PolicyClause[] = [
  {
    id: "order-processing",
    index: "01",
    category: "shipping",
    title: "Order Processing",
    lead: "Preparation timelines from confirmation to carrier handoff.",
    body: (
      <div className="space-y-4">
        <p className="text-[var(--color-ink)]">
          Orders are processed within 1–2 business days (excluding weekends and
          public holidays). Once dispatched, a confirmation email with live
          tracking details is sent automatically.
        </p>
        <p className="border-l-2 border-[var(--color-green)] pl-4 text-sm text-[var(--color-ink)]/80">
          During seasonal drops or high-volume launches, dispatch may require
          an additional 24–48 hours.
        </p>
      </div>
    ),
  },
  {
    id: "shipping-methods",
    index: "02",
    category: "shipping",
    title: "Shipping Methods & Transit Times",
    lead: "Domestic and international delivery tiers calculated at checkout.",
    body: (
      <ul className="divide-y divide-[var(--color-ink)]/12 border-t border-b border-[var(--color-ink)]/12">
        {[
          {
            label: "Standard Delivery",
            detail: "3–5 business days after dispatch. Complimentary on orders above threshold.",
          },
          {
            label: "Express Delivery",
            detail: "1–2 business days after dispatch for orders placed before 1:00 PM.",
          },
          {
            label: "International",
            detail:
              "6–12 business days depending on destination customs clearance.",
          },
        ].map((tier) => (
          <li
            key={tier.label}
            className="grid gap-1 py-3.5 sm:grid-cols-[12rem_1fr] sm:gap-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-ink)]/70">
              {tier.label}
            </span>
            <span className="text-[var(--color-ink)]">{tier.detail}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "duties-taxes",
    index: "03",
    category: "shipping",
    title: "Customs, Duties & Taxes",
    lead: "Import responsibilities for cross-border shipments.",
    body: (
      <p className="text-[var(--color-ink)]">
        International shipments may be subject to local import duties, VAT, or
        customs fees levied once the parcel reaches the destination country.
        These charges are the responsibility of the recipient and are not
        included in checkout shipping rates.
      </p>
    ),
  },
  {
    id: "return-eligibility",
    index: "04",
    category: "returns",
    title: "Return Eligibility",
    lead: "30-day window for unworn, unwashed items with original tags.",
    body: (
      <ul className="space-y-3 text-[var(--color-ink)]">
        {[
          "Returns must be initiated within 30 days of the confirmed delivery date.",
          "Items must be unworn, unwashed, unaltered, and returned in original packaging with all tags attached.",
          "Final-sale items, gift cards, and personalized pieces are not eligible for return or exchange.",
        ].map((rule, i) => (
          <li key={rule} className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-[var(--color-green)]">
              0{i + 1}
            </span>
            <span>{rule}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "exchanges-process",
    index: "05",
    category: "returns",
    title: "How to Start a Return or Exchange",
    lead: "Requesting a prepaid return label and sending your parcel back.",
    body: (
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-xl text-[var(--color-ink)]">
          Send your order number and the item(s) you wish to return or exchange
          to our concierge team. We will issue a return authorization and
          shipping instructions within one business day.
        </p>
        <a
          href="mailto:returns@voltandash.com"
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border border-[var(--color-ink)] px-4 py-2.5 text-xs uppercase tracking-[var(--tracking-label)] transition-colors hover:border-[var(--color-green)] hover:bg-[var(--color-green)] hover:text-[var(--color-cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-green)]"
        >
          <span>returns@voltandash.com</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    ),
  },
  {
    id: "refunds-damaged",
    index: "06",
    category: "returns",
    title: "Refunds & Damaged Items",
    lead: "Inspection turnaround and immediate replacement for transit issues.",
    body: (
      <div className="space-y-4 text-[var(--color-ink)]">
        <p>
          Once your return arrives at our warehouse and passes inspection,
          refunds are issued to your original payment method within 5–7
          business days. Original shipping charges are non-refundable.
        </p>
        <p>
          If an item arrives damaged or defective, notify{" "}
          <a
            href="mailto:support@voltandash.com"
            className="underline underline-offset-4"
          >
            support@voltandash.com
          </a>{" "}
          within 7 days of delivery with photos of the packaging and item for a
          priority replacement.
        </p>
      </div>
    ),
  },
];

export default function ShippingAndReturns() {
  const [filter, setFilter] = useState<PolicyCategory>("all");
  const [activeId, setActiveId] = useState<string>(
    SHIPPING_RETURNS_CLAUSES[0].id
  );
  const [openIds, setOpenIds] = useState<string[]>(
    SHIPPING_RETURNS_CLAUSES.map((c) => c.id)
  );

  const visibleClauses =
    filter === "all"
      ? SHIPPING_RETURNS_CLAUSES
      : SHIPPING_RETURNS_CLAUSES.filter((c) => c.category === filter);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-18% 0px -62% 0px" }
    );

    for (const clause of visibleClauses) {
      const node = document.getElementById(clause.id);
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, [visibleClauses]);

  const toggleClause = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const jumpToClause = (id: string) => {
    if (!openIds.includes(id)) {
      setOpenIds((prev) => [...prev, id]);
    }
    const node = document.getElementById(id);
    if (node) {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-cream)] text-[var(--color-ink)]">
      {/* Hairline scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[var(--color-green)]"
      />

      <main className="layout-container pt-28 pb-20 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
        >
          <Breadcrumbs items={[{ name: "Shipping & Returns" }]} />
        </motion.div>

        {/* Editorial masthead */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
          className="mt-6 border-b border-[var(--color-ink)]/20 pb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/70">
            <span>Volt &amp; Ash / Client Service</span>
            <span>Effective date: November 30, 2026</span>
          </div>

          <h1 className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95]">
            Shipping &amp; Returns
          </h1>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-ink)]/85">
              Everything you need to know about dispatch schedules, delivery
              transit times, and our 30-day return and exchange policy for VOLT
              &amp; ASH orders.
            </p>

            {/* Editorial category filter tabs with shared layout underline */}
            <div
              role="tablist"
              aria-label="Filter policy sections"
              className="flex items-center gap-6 border-b border-[var(--color-ink)]/15 pb-1"
            >
              {(
                [
                  { key: "all", label: "All (06)" },
                  { key: "shipping", label: "Shipping (03)" },
                  { key: "returns", label: "Returns (03)" },
                ] as const
              ).map((tab) => {
                const isSelected = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(tab.key)}
                    className={`relative cursor-pointer pb-2 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] transition-colors ${
                      isSelected
                        ? "text-[var(--color-green)] font-medium"
                        : "text-[var(--color-ink)]/65 hover:text-[var(--color-ink)]"
                    }`}
                  >
                    {tab.label}
                    {isSelected && (
                      <motion.span
                        layoutId="shippingReturnsTab"
                        transition={{ duration: 0.35, ease: EASE_CINEMATIC }}
                        className="absolute right-0 bottom-[-5px] left-0 h-[1.5px] bg-[var(--color-green)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.header>

        {/* Two-column index + hairline-ruled clauses */}
        <div className="mt-12 grid grid-cols-1 gap-[var(--layout-grid-row-gap)] lg:grid-cols-[16rem_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <nav
              aria-label="Shipping and returns sections"
              className="sticky top-28 border-t border-[var(--color-ink)]/20 pt-4"
            >
              <p className="mb-4 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/60">
                Contents
              </p>
              <ul className="space-y-1">
                {visibleClauses.map((clause) => {
                  const active = activeId === clause.id;
                  return (
                    <li key={clause.id}>
                      <button
                        type="button"
                        onClick={() => jumpToClause(clause.id)}
                        className={`group flex w-full cursor-pointer items-baseline gap-3 py-2 text-left text-xs uppercase tracking-[var(--tracking-label)] transition-colors ${
                          active
                            ? "font-medium text-[var(--color-green)]"
                            : "text-[var(--color-ink)]/70 hover:text-[var(--color-ink)]"
                        }`}
                      >
                        <span className="font-mono text-[0.7rem] opacity-70">
                          {clause.index}
                        </span>
                        <span className="relative">
                          {clause.title}
                          <span
                            className={`block h-[1px] bg-current transition-all duration-300 ${
                              active ? "w-full" : "w-0 group-hover:w-full"
                            }`}
                          />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <section className="border-t border-[var(--color-ink)]/20">
            <AnimatePresence mode="popLayout">
              {visibleClauses.map((clause, idx) => {
                const isOpen = openIds.includes(clause.id);
                return (
                  <motion.article
                    layout
                    key={clause.id}
                    id={clause.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.03,
                      ease: EASE_CINEMATIC,
                    }}
                    className="scroll-mt-28 border-b border-[var(--color-ink)]/20 py-7"
                  >
                    <button
                      type="button"
                      onClick={() => toggleClause(clause.id)}
                      aria-expanded={isOpen}
                      className="group flex w-full cursor-pointer items-start justify-between gap-6 text-left"
                    >
                      <div className="grid gap-1.5 sm:grid-cols-[3rem_1fr] sm:items-baseline sm:gap-4">
                        <span className="font-mono text-xs tracking-[0.14em] text-[var(--color-ink)]/55">
                          {clause.index}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h2 className="text-2xl transition-colors group-hover:text-[var(--color-green)] sm:text-3xl">
                              {clause.title}
                            </h2>
                            <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[var(--color-ink)]/50">
                              / {clause.category}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-[var(--color-ink)]/70">
                            {clause.lead}
                          </p>
                        </div>
                      </div>

                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-tl-sm rounded-tr-lg rounded-bl-lg rounded-br-sm border border-[var(--color-ink)]/25 text-[var(--color-ink)] transition-colors group-hover:border-[var(--color-green)] group-hover:text-[var(--color-green)]">
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE_CINEMATIC }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 sm:pl-[4rem]">{clause.body}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </AnimatePresence>

            {/* Closing green band matching .footer */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
              className="mt-12 flex flex-col justify-between gap-6 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm bg-[var(--color-green)] px-6 py-8 text-[var(--color-cream)] sm:flex-row sm:items-center sm:px-8"
            >
              <div>
                <p className="text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-cream)]/70">
                  Order Assistance
                </p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed">
                  Need help tracking a shipment or arranging an exchange? Reach
                  our client service desk at{" "}
                  <a
                    href="mailto:support@voltandash.com"
                    className="underline underline-offset-4"
                  >
                    support@voltandash.com
                  </a>
                  .
                </p>
              </div>
              <a
                href="mailto:support@voltandash.com"
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border border-[var(--color-cream)]/40 px-4 py-2.5 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] transition-colors hover:bg-[var(--color-cream)] hover:text-[var(--color-green)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-cream)]"
              >
                <span>Contact Desk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </section>
        </div>
      </main>
    </div>
  );
}