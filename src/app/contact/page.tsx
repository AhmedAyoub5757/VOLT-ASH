"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

type InquiryTopic = "Order Support" | "Shipping & Returns" | "Privacy & Data" | "General";

interface ContactFormState {
  name: string;
  email: string;
  orderNumber: string;
  topic: InquiryTopic;
  message: string;
}

const EASE_CINEMATIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TOPICS: InquiryTopic[] = [
  "Order Support",
  "Shipping & Returns",
  "Privacy & Data",
  "General",
];

const INITIAL_STATE: ContactFormState = {
  name: "",
  email: "",
  orderNumber: "",
  topic: "General",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(
    null
  );

  const handleFieldChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setSubmittedData(null);
  };

  return (
    <div className="min-h-screen bg-[var(--color-cream)] text-[var(--color-ink)]">
      <main className="layout-container pt-28 pb-20 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
        >
          <Breadcrumbs items={[{ name: "Contact" }]} />
        </motion.div>

        {/* Editorial masthead */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
          className="mt-6 border-b border-[var(--color-ink)]/20 pb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/70">
            <span>Volt &amp; Ash / Client Desk</span>
            <span>Response window: 1–2 business days</span>
          </div>

          <h1 className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95]">
            Contact
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-ink)]/85">
            Reach out to VOLT &amp; ASH regarding active orders, sizing and
            returns, privacy requests, or general questions.
          </p>
        </motion.header>

        {/* Two-column layout: direct channels + frontend form / success UI */}
        <div className="mt-12 grid grid-cols-1 gap-[var(--layout-grid-row-gap)] lg:grid-cols-[16rem_minmax(0,1fr)]">
          <aside className="space-y-8 border-t border-[var(--color-ink)]/20 pt-6">
            <div>
              <p className="text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/60">
                Direct Mail
              </p>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="border-b border-[var(--color-ink)]/12 pb-3">
                  <span className="block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--color-ink)]/60">
                    Orders &amp; General
                  </span>
                  <a
                    href="mailto:support@voltandash.com"
                    className="mt-1 inline-flex items-center gap-1.5 font-medium hover:text-[var(--color-green)]"
                  >
                    <span>support@voltandash.com</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li className="border-b border-[var(--color-ink)]/12 pb-3">
                  <span className="block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--color-ink)]/60">
                    Returns &amp; Exchanges
                  </span>
                  <a
                    href="mailto:returns@voltandash.com"
                    className="mt-1 inline-flex items-center gap-1.5 font-medium hover:text-[var(--color-green)]"
                  >
                    <span>returns@voltandash.com</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <span className="block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--color-ink)]/60">
                    Privacy &amp; Legal
                  </span>
                  <a
                    href="mailto:privacy@voltandash.com"
                    className="mt-1 inline-flex items-center gap-1.5 font-medium hover:text-[var(--color-green)]"
                  >
                    <span>privacy@voltandash.com</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm bg-[var(--color-green)] p-6 text-[var(--color-cream)]">
              <p className="text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-cream)]/70">
                Desk Hours
              </p>
              <p className="mt-2 text-sm leading-relaxed">
                Monday through Friday, 9:00 AM – 6:00 PM. Inquiries received on
                weekends or holidays are answered on the next business day.
              </p>
            </div>
          </aside>

          <section className="border-t border-[var(--color-ink)]/20 pt-8">
            <AnimatePresence mode="wait">
              {submittedData ? (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
                  role="status"
                  aria-live="polite"
                  className="rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border border-[var(--color-ink)]/20 bg-[var(--color-cream)] p-8 sm:p-10"
                >
                  <div className="flex items-center gap-3 text-[var(--color-green)]">
                    <span className="flex h-9 w-9 items-center justify-center bg-[var(--color-green)] text-[var(--color-cream)]">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)]">
                      Message Recorded
                    </span>
                  </div>

                  <h2 className="mt-6 text-3xl sm:text-4xl">
                    Thank you, {submittedData.name}.
                  </h2>

                  <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--color-ink)]/80">
                    Your inquiry has been logged in the client desk view. For
                    direct follow-up regarding{" "}
                    <span className="font-medium text-[var(--color-ink)]">
                      {submittedData.topic.toLowerCase()}
                    </span>
                    , we will reply to{" "}
                    <span className="font-medium text-[var(--color-ink)]">
                      {submittedData.email}
                    </span>
                    .
                  </p>

                  <dl className="mt-8 divide-y divide-[var(--color-ink)]/12 border-t border-b border-[var(--color-ink)]/12 text-sm">
                    <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                      <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-ink)]/60">
                        Topic
                      </dt>
                      <dd>{submittedData.topic}</dd>
                    </div>
                    {submittedData.orderNumber.trim() && (
                      <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                        <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-ink)]/60">
                          Order Ref
                        </dt>
                        <dd className="font-mono">{submittedData.orderNumber}</dd>
                      </div>
                    )}
                    <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                      <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-ink)]/60">
                        Message
                      </dt>
                      <dd className="whitespace-pre-line text-[var(--color-ink)]/85">
                        {submittedData.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border border-[var(--color-ink)] px-5 py-3 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] transition-colors hover:border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-[var(--color-cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-forest)]"
                    >
                      <span>Send Another Message</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
                  className="space-y-8"
                >
                  <div>
                    <span className="block text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/65">
                      01 / Inquiry Subject
                    </span>
                    <div
                      role="group"
                      aria-label="Inquiry subject"
                      className="mt-4 flex flex-wrap gap-2.5"
                    >
                      {TOPICS.map((item) => {
                        const selected = form.topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, topic: item }))
                            }
                            className={`cursor-pointer rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border px-4 py-2 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-green)] ${
                              selected
                                ? "border-[var(--color-green)] bg-[var(--color-green)] text-white"
                                : "border-[var(--color-ink)]/25 text-[var(--color-ink)]/80"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/75"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleFieldChange}
                        placeholder="Your name"
                        className="mt-2 w-full border-b border-[var(--color-ink)]/30 bg-transparent py-2.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/40 focus:border-[var(--color-green)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/75"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleFieldChange}
                        placeholder="you@example.com"
                        className="mt-2 w-full border-b border-[var(--color-ink)]/30 bg-transparent py-2.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/40 focus:border-[var(--color-green)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-order"
                      className="block text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/75"
                    >
                      Order Number (Optional)
                    </label>
                    <input
                      id="contact-order"
                      name="orderNumber"
                      type="text"
                      value={form.orderNumber}
                      onChange={handleFieldChange}
                      placeholder="e.g. VA-10482"
                      className="mt-2 w-full border-b border-[var(--color-ink)]/30 bg-transparent py-2.5 font-mono text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/40 focus:border-[var(--color-green)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-[var(--color-ink)]/75"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleFieldChange}
                      placeholder="How can we help?"
                      className="mt-2 w-full resize-y border-b border-[var(--color-ink)]/30 bg-transparent py-2.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/40 focus:border-[var(--color-green)] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-4 border-t border-[var(--color-ink)]/15 pt-6">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm bg-[var(--color-green)] px-6 py-3.5 text-[var(--fs-label)] uppercase tracking-[var(--tracking-label)] text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-green)]"
                    >
                      <span>Send Inquiry</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>
    </div>
  );
}