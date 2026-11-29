"use client";

import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";

interface CartHeroProps {
  itemCount: number;
  subtotal: number;
  freeShippingUnlocked: boolean;
  appliedCode: string | null;
}

export default function CartHero({
  itemCount,
  subtotal,
  freeShippingUnlocked,
  appliedCode,
}: CartHeroProps) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <header
      className="mb-[6dvh] border-b pb-8"
      style={{ borderColor: "rgba(26,26,26,0.12)" }}
    >
      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_auto]">
        {/* Left: Editorial Title */}
        <div className="flex flex-col gap-2.5">
          <span
            className="text-[11px] font-medium uppercase tracking-[0.4em]"
            style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}
          >
            Studio Dispatch · Six Lines
          </span>
          <h1
            className="text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05]"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
          >
            Your <span style={{ fontStyle: "italic" }}>Curated Edit</span>
          </h1>
          <p
            className="max-w-[46ch] text-[13px] leading-relaxed"
            style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.6)" }}
          >
            Pieces selected to move with you. Review your sizing, add a studio note, or unlock complimentary dispatch.
          </p>
        </div>

        {/* Right: Live Ledger Strip */}
        <div
          className="grid grid-cols-3 divide-x rounded-[16px] border px-5 py-4"
          style={{
            borderColor: "rgba(26,26,26,0.14)",
            background: "rgba(236,230,214,0.55)",
          }}
        >
          <LedgerCell
            label="Selection"
            value={`${itemCount} ${itemCount === 1 ? "Piece" : "Pieces"}`}
          />
          <LedgerCell
            label="Dispatch"
            value={
              itemCount === 0
                ? "Awaiting Items"
                : freeShippingUnlocked
                  ? "Complimentary"
                  : `$${remaining.toFixed(0)} Away`
            }
            accent={freeShippingUnlocked && itemCount > 0}
          />
          <LedgerCell
            label="Privilege"
            value={appliedCode ? appliedCode : "None Active"}
            accent={Boolean(appliedCode)}
          />
        </div>
      </div>
    </header>
  );
}

function LedgerCell({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1 px-4 first:pl-0 last:pr-0">
      <span
        className="text-[10px] font-medium uppercase tracking-[0.25em]"
        style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.48)" }}
      >
        {label}
      </span>
      <span
        className="text-[13px] font-medium"
        style={{
          fontFamily: "var(--font-ui)",
          color: accent ? "var(--color-green)" : "var(--color-ink)",
        }}
      >
        {value}
      </span>
    </div>
  );
}