"use client";

import Link from "next/link";
import Image from "next/image";
import type { CartItem } from "@/lib/store/cartStore";
import { getProductImageSrc } from "@/lib/data/products";

import FAQSection from "@/components/home/FAQs";

export default function OrderSummaryRail({ items, subtotal, total }: { items: CartItem[]; subtotal: number; total: number }) {
  const shipping = Math.max(0, total - subtotal);
  const unitCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <aside
      className="lg:sticky lg:top-10 flex flex-col gap-6 border-t pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0"
      style={{ borderColor: "rgba(26,26,26,0.12)" }}
    >
      {/* Header */}
      <div
        className="flex items-baseline justify-between border-b pb-4"
        style={{ borderColor: "rgba(26,26,26,0.12)" }}
      >
        <div className="flex items-baseline gap-2.5">
          <h3
            className="text-[1.25rem]"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
          >
            Order Summary
          </h3>
          <span
            className="text-[11px] uppercase tracking-[0.15em]"
            style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.45)" }}
          >
            ({unitCount} {unitCount === 1 ? "item" : "items"})
          </span>
        </div>

        <Link
          href="/collections/all"
          className="text-[11px] uppercase tracking-[0.15em] underline transition-opacity hover:opacity-70"
          style={{ fontFamily: "var(--font-ui)", color: "var(--color-red)" }}
        >
          Add More
        </Link>
      </div>

      {/* Line Items */}
      <div className="flex max-h-[340px] flex-col gap-4 overflow-y-auto pr-1">
        {items.map((item) => (
          <div
            key={`${item.productId}-${item.size}`}
            className="flex items-center gap-4 border-b pb-4 last:border-b-0 last:pb-0"
            style={{ borderColor: "rgba(26,26,26,0.08)" }}
          >
            <div
              className="relative h-16 w-14 shrink-0 overflow-hidden rounded"
              style={{ background: "rgba(26,26,26,0.06)" }}
            >
              {item.image ? (
                <Image
                  src={getProductImageSrc(item.image)}
                  alt={item.name}
                  width={56}
                  height={64}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center text-[10px] uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.35)" }}
                >
                  {item.size}
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-1">
              <span
                className="text-[13px] leading-snug"
                style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}
              >
                {item.name}
              </span>
              <span
                className="text-[11px] uppercase tracking-[0.12em]"
                style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.5)" }}
              >
                Size {item.size} · Qty {item.qty}
              </span>
            </div>

            <span
              className="text-[13px]"
              style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}
            >
              ${(item.price * item.qty).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Totals Breakdown */}
      <div
        className="flex flex-col gap-3 border-t pt-5"
        style={{ borderColor: "rgba(26,26,26,0.12)", fontFamily: "var(--font-ui)" }}
      >
        <div className="flex items-center justify-between text-[13px]">
          <span style={{ color: "rgba(26,26,26,0.6)" }}>Subtotal</span>
          <span style={{ color: "var(--color-ink)" }}>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex items-center justify-between text-[13px]">
          <span style={{ color: "rgba(26,26,26,0.6)" }}>Shipping</span>
          <span style={{ color: shipping === 0 ? "var(--color-green)" : "var(--color-ink)" }}>
            {shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}
          </span>
        </div>

        <div
          className="mt-2 flex items-baseline justify-between border-t pt-4"
          style={{ borderColor: "rgba(26,26,26,0.12)" }}
        >
          <span
            className="text-[12px] uppercase tracking-[0.2em]"
            style={{ color: "var(--color-ink)" }}
          >
            Total
          </span>
          <span
            className="text-[1.5rem]"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
          >
            ${total.toFixed(2)}
          </span>
        </div>
      </div>
    </aside>
  );
}