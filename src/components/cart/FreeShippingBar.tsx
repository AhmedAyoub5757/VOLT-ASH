import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";

export default function FreeShippingBar({ subtotal, unlocked }: { subtotal: number; unlocked: boolean }) {
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[12px]" style={{ fontFamily: "var(--font-ui)", color: unlocked ? "var(--color-green)" : "rgba(26,26,26,0.6)" }}>
        {unlocked ? "✓ You've unlocked free shipping" : `Add $${remaining.toFixed(2)} more for free shipping`}
      </span>
      <div className="h-[3px] w-full overflow-hidden rounded-full" style={{ background: "rgba(26,26,26,0.1)" }}>
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%`, background: unlocked ? "var(--color-green)" : "var(--color-red)" }}
        />
      </div>
    </div>
  );
}