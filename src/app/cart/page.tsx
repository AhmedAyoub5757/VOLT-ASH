"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cartStore";
import { computeTotals } from "@/lib/cart";
import CartHero from "@/components/cart/CartHero";
import CartLineItem from "@/components/cart/CartLineItem";
import FreeShippingBar from "@/components/cart/FreeShippingBar";
import PromoCodeField from "@/components/cart/PromoCodeField";
import EmptyCart from "@/components/cart/EmptyCart";
import CrossSell from "@/components/cart/CrossSell";
import CartAssurance from "@/components/cart/CartAssurance";
import FaqSection from "@/components/home/FAQs";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const { subtotal, discount, shipping, total, freeShippingUnlocked } = computeTotals(items, appliedCode);

  const totalPieces = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <main style={{ paddingTop: "12dvh", paddingBottom: "10dvh", background: "var(--color-cream)", minHeight: "100dvh" }}>
      <div className="mx-auto max-w-[1300px] px-[6dvh]">
        <CartHero
          itemCount={totalPieces}
          subtotal={subtotal}
          freeShippingUnlocked={freeShippingUnlocked}
          appliedCode={appliedCode}
        />

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
            <div className="flex flex-col">
              {items.map((item) => (
                <CartLineItem key={`${item.productId}-${item.size}`} item={item} />
              ))}
              <CrossSell excludeIds={items.map((i) => i.productId)} />
            </div>

            {/* Summary */}
            <div
              className="flex h-fit flex-col gap-6 rounded-[20px] p-7"
              style={{ background: "#ece6d6", position: "sticky", top: "12dvh" }}
            >
              <FreeShippingBar subtotal={subtotal} unlocked={freeShippingUnlocked} />
              <PromoCodeField appliedCode={appliedCode} onApply={setAppliedCode} />
              <div>
                <span
                  className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em]"
                  style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.5)" }}
                >
                  Order Notes
                </span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Delivery instructions (optional)"
                  rows={3}
                  className="w-full resize-none rounded-[12px] border p-3 text-[13px] outline-none"
                  style={{
                    fontFamily: "var(--font-ui)",
                    borderColor: "rgba(26,26,26,0.15)",
                    background: "var(--color-cream)",
                  }}
                />
              </div>
              <div
                className="flex flex-col gap-2 border-t pt-4"
                style={{ borderColor: "rgba(26,26,26,0.12)" }}
              >
                <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                {discount > 0 && <Row label="Discount" value={`-$${discount.toFixed(2)}`} accent />}
                <Row label="Shipping" value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`} />
                <div
                  className="mt-2 flex items-center justify-between border-t pt-3"
                  style={{ borderColor: "rgba(26,26,26,0.12)" }}
                >
                  <span className="text-[14px]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}>
                    Total
                  </span>
                  <span className="text-[1.3rem]" style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}>
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="motion-cta rounded-full py-4 text-center text-[13px] font-medium uppercase tracking-[0.25em]"
                style={{
                  fontFamily: "var(--font-ui)",
                  background: "var(--color-red)",
                  color: "var(--color-cream)",
                }}
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}

        <CartAssurance />
        <FaqSection />
      </div>
    </main>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between text-[13px]" style={{ fontFamily: "var(--font-ui)" }}>
      <span style={{ color: "rgba(26,26,26,0.6)" }}>{label}</span>
      <span style={{ color: accent ? "var(--color-green)" : "var(--color-ink)" }}>{value}</span>
    </div>
  );
}