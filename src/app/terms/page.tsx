"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

interface TermsClause {
  id: string;
  index: string;
  title: string;
  lead: string;
  body: React.ReactNode;
}

const EASE_CINEMATIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TERMS_CLAUSES: TermsClause[] = [
  {
    id: "acceptance-of-terms",
    index: "01",
    title: "Acceptance of Terms",
    lead: "Accessing the storefront constitutes agreement to these terms and applicable policies.",
    body: (
      <div className="space-y-4 text-[var(--color-ink)]">
        <p>
          By accessing or placing an order on the VOLT &amp; ASH website, you
          agree to be bound by these Terms and Conditions, our Privacy Policy,
          and our Shipping &amp; Returns terms.
        </p>
        <p className="border-l-2 border-[var(--color-green)] pl-4 text-sm text-[var(--color-ink)]/80">
          If you do not agree with any part of these terms, please discontinue
          use of the site.
        </p>
      </div>
    ),
  },
  {
    id: "products-pricing-orders",
    index: "02",
    title: "Products, Pricing & Order Acceptance",
    lead: "Availability, price revisions, and order confirmation rules.",
    body: (
      <ul className="divide-y divide-[var(--color-ink)]/12 border-t border-b border-[var(--color-ink)]/12">
        {[
          {
            label: "Availability",
            detail:
              "All items are subject to availability during limited runs and seasonal releases.",
          },
          {
            label: "Pricing",
            detail:
              "Prices are displayed in the selected checkout currency and may change without prior notice.",
          },
          {
            label: "Order review",
            detail:
              "We reserve the right to refuse or cancel orders affected by pricing errors, stock discrepancies, or suspected fraud.",
          },
          {
            label: "Color & finish",
            detail:
              "Screen calibration and lighting may cause minor visual differences from physical garments or objects.",
          },
        ].map((item) => (
          <li
            key={item.label}
            className="grid gap-1 py-3.5 sm:grid-cols-[12rem_1fr] sm:gap-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-ink)]/70">
              {item.label}
            </span>
            <span className="text-[var(--color-ink)]">{item.detail}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "intellectual-property",
    index: "03",
    title: "Intellectual Property",
    lead: "Brand marks, editorial imagery, typography, and design assets remain protected.",
    body: (
      <p className="text-[var(--color-ink)]">
        All content on this site—including the VOLT &amp; ASH name, logos,
        graphics, photography, copy, and layout—is the property of VOLT &amp;
        ASH or its licensors and is protected by applicable copyright and
        trademark laws. No part may be reproduced, distributed, or commercially
        exploited without prior written permission.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    index: "04",
    title: "Acceptable Site Use",
    lead: "Prohibited actions affecting storefront security, integrity, or operation.",
    body: (
      <ul className="space-y-3 text-[var(--color-ink)]">
        {[
          "Do not use automated scrapers, bots, or scripts to extract catalog data or bypass checkout limits.",
          "Do not attempt to probe, disrupt, or compromise site security, servers, or payment flows.",
          "Do not submit false contact, billing, or order information.",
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
    id: "liability-disclaimers",
    index: "05",
    title: "Limitation of Liability",
    lead: "Site operation as-is and statutory boundaries on indirect damages.",
    body: (
      <p className="text-[var(--color-ink)]">
        To the fullest extent permitted by law, VOLT &amp; ASH is provided on an
        &ldquo;as available&rdquo; basis without warranties of uninterrupted
        operation. VOLT &amp; ASH shall not be liable for indirect, incidental,
        or consequential damages arising from your use of the site or products,
        except where liability cannot be excluded by applicable law.
      </p>
    ),
  },
  {
    id: "governing-law-updates",
    index: "06",
    title: "Governing Law & Revisions",
    lead: "Jurisdiction alignment and updates published directly on this page.",
    body: (
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-xl text-[var(--color-ink)]">
          These terms are governed by applicable local law without regard to
          conflict-of-law principles. Updated terms take effect upon posting on
          this page.
        </p>
        <a
          href="mailto:legal@voltandash.com"
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border border-[var(--color-ink)] px-4 py-2.5 text-xs uppercase tracking-[var(--tracking-label)] transition-colors hover:border-[var(--color-green)] hover:bg-[var(--color-green)] hover:text-[var(--color-cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-green)]"
        >
          <span>legal@voltandash.com</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    ),
  },
];

export default function TermsAndConditions() {
  const [activeId, setActiveId] = useState<string>(TERMS_CLAUSES[0].id);
  const [openIds, setOpenIds] = useState<string[]>(
    TERMS_CLAUSES.map((c) => c.id)
  );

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

    for (const clause of TERMS_CLAUSES) {
      const node = document.getElementById(clause.id);
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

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
      {/* Hairline scroll indicator */}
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
          <Breadcrumbs items={[{ name: "Terms & Conditions" }]} />
        </motion.div>

        {/* Editorial masthead */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
          className="mt-6 border-b border-[var(--color-ink)]/20 pb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/70">
            <span>Volt &amp; Ash / Legal</span>
            <span>Effective date: November 30, 2026</span>
          </div>

          <h1 className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95]">
            Terms &amp; Conditions
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-ink)]/85">
            These Terms and Conditions govern your access to and use of the
            VOLT &amp; ASH storefront, product catalog, and ordering services.
          </p>
        </motion.header>

        {/* Two-column sticky index + hairline-ruled clauses */}
        <div className="mt-12 grid grid-cols-1 gap-[var(--layout-grid-row-gap)] lg:grid-cols-[16rem_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <nav
              aria-label="Terms sections"
              className="sticky top-28 border-t border-[var(--color-ink)]/20 pt-4"
            >
              <p className="mb-4 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/60">
                Contents
              </p>
              <ul className="space-y-1">
                {TERMS_CLAUSES.map((clause) => {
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
            {TERMS_CLAUSES.map((clause, idx) => {
              const isOpen = openIds.includes(clause.id);
              return (
                <motion.article
                  key={clause.id}
                  id={clause.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.04,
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
                        <h2 className="text-2xl transition-colors group-hover:text-[var(--color-green)] sm:text-3xl">
                          {clause.title}
                        </h2>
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
                  Legal Inquiries
                </p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed">
                  For questions regarding these Terms and Conditions, write to{" "}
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
                <span>Email Support</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </section>
        </div>
      </main>
    </div>
  );
}