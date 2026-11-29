"use client";

import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

export default function CheckoutHeader() {
  return (
    <header
      className="border-b"
      style={{
        borderColor: "rgba(26,26,26,0.1)",
        background: "var(--color-cream)",
      }}
    >
      <div className="mx-auto flex max-w-[1160px] items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/collections/all"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-70"
          style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.65)" }}
        >
          <ArrowLeft size={14} strokeWidth={1.75} />
          <span>Back to Store</span>
        </Link>

        <Link
          href="/"
          className="text-[1.25rem] tracking-[0.04em]"
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            color: "var(--color-ink)",
          }}
        >
          VOLT &amp; ASH
        </Link>

        <div
          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em]"
          style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}
        >
          <Lock size={12} strokeWidth={2} />
          <span className="hidden sm:inline">Simulated Checkout</span>
        </div>
      </div>
    </header>
  );
}