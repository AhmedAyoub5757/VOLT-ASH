"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function EmptyCartState() {
  return (
    <div className="mx-auto flex min-h-[72dvh] max-w-[460px] flex-col items-center justify-center gap-6 px-6 text-center">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-full border"
        style={{
          borderColor: "rgba(26,26,26,0.18)",
          color: "var(--color-ink)",
        }}
      >
        <ShoppingBag size={24} strokeWidth={1.5} />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-[10px] font-medium uppercase tracking-[0.35em]"
          style={{ fontFamily: "var(--font-ui)", color: "var(--color-red)" }}
        >
          Bag Empty
        </span>
        <h1
          className="text-[clamp(1.75rem,3.5vw,2.4rem)]"
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            color: "var(--color-ink)",
          }}
        >
          Nothing in your bag yet.
        </h1>
        <p
          className="text-[13px] leading-relaxed"
          style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.6)" }}
        >
          Explore the current collection and add pieces to your bag before proceeding to checkout.
        </p>
      </div>

      <Link
        href="/collections/all"
        className="mt-2 rounded-full px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.25em] transition-opacity hover:opacity-90"
        style={{
          fontFamily: "var(--font-ui)",
          background: "var(--color-red)",
          color: "var(--color-cream)",
        }}
      >
        Continue Shopping
      </Link>
    </div>
  );
}