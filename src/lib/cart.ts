import { CartItem } from "@/lib/store/cartStore";

export const FREE_SHIPPING_THRESHOLD = 150;
export const SHIPPING_FLAT = 12;

export interface PromoCode {
  type: "percent" | "free-shipping";
  value?: number;
}

export const PROMO_CODES: Record<string, PromoCode> = {
  VOLT10: { type: "percent", value: 10 },
  ASHFREE: { type: "free-shipping" },
};

export function computeTotals(items: CartItem[], appliedCode: string | null) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const promo = appliedCode ? PROMO_CODES[appliedCode] : null;

  const discount = promo?.type === "percent" ? (subtotal * (promo.value ?? 0)) / 100 : 0;
  const freeShippingUnlocked = subtotal >= FREE_SHIPPING_THRESHOLD || promo?.type === "free-shipping";
  const shipping = items.length === 0 || freeShippingUnlocked ? 0 : SHIPPING_FLAT;
  const total = subtotal - discount + shipping;

  return { subtotal, discount, shipping, total, freeShippingUnlocked };
}