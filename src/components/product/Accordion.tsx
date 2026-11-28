"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: "1px solid rgba(26,26,26,0.12)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left"
        style={{ fontFamily: "var(--font-ui)", fontSize: 13, letterSpacing: "0.05em", color: "var(--color-ink)" }}
      >
        <span className="uppercase">{title}</span>
        <ChevronDown size={16} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.3s" }} />
      </button>
      {open && (
        <div className="pb-4 text-[13px] leading-relaxed" style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.6)" }}>
          {children}
        </div>
      )}
    </div>
  );
}