"use client";

import { useState } from "react";
import { PROMO_CODES } from "@/lib/cart";

export default function PromoCodeField({
  appliedCode,
  onApply,
}: {
  appliedCode: string | null;
  onApply: (code: string | null) => void;
}) {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "invalid">("idle");

  const handleApply = () => {
    const code = input.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      onApply(code);
      setStatus("idle");
    } else {
      setStatus("invalid");
    }
  };

  if (appliedCode) {
    return (
      <div className="flex items-center justify-between rounded-full px-4 py-2" style={{ background: "rgba(45,90,39,0.1)" }}>
        <span className="text-[12px]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}>
          ✓ {appliedCode} applied
        </span>
        <button onClick={() => onApply(null)} className="text-[11px] underline" style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}>
          Remove
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: status === "invalid" ? "var(--color-red)" : "rgba(26,26,26,0.25)" }}>
        <input
          value={input}
          onChange={(e) => { setInput(e.target.value); setStatus("idle"); }}
          placeholder="Promo code"
          className="w-full bg-transparent text-[13px] outline-none"
          style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}
        />
        <button onClick={handleApply} className="text-[11px] font-medium uppercase tracking-[0.15em]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}>
          Apply
        </button>
      </div>
      {status === "invalid" && (
        <span className="text-[11px]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-red)" }}>
          Invalid code — try VOLT10 or ASHFREE
        </span>
      )}
    </div>
  );
}