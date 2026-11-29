"use client";

import { PackageCheck, RotateCcw, ShieldCheck } from "lucide-react";

const POLICIES = [
  {
    icon: PackageCheck,
    title: "2-Day Dispatch",
    detail: "Orders ship within 48 hours with live tracking.",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    detail: "Unworn garments eligible for easy exchange or refund.",
  },
  {
    icon: ShieldCheck,
    title: "Demo Preview Mode",
    detail: "Simulated payment step — no real card is charged.",
  },
];

export default function TrustStrip() {
  return (
    <div
      className="mt-10 grid grid-cols-1 gap-5 border-t pt-6 sm:grid-cols-3"
      style={{ borderColor: "rgba(26,26,26,0.12)" }}
    >
      {POLICIES.map(({ icon: Icon, title, detail }) => (
        <div key={title} className="flex items-start gap-3">
          <Icon
            size={16}
            strokeWidth={1.75}
            className="mt-0.5 shrink-0"
            style={{ color: "var(--color-red)" }}
          />
          <div className="flex flex-col gap-1">
            <span
              className="text-[10px] font-medium uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}
            >
              {title}
            </span>
            <p
              className="text-[12px] leading-relaxed"
              style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.55)" }}
            >
              {detail}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}