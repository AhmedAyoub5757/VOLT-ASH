"use client";

import { X } from "lucide-react";
import { SIZE_ROWS, FIT_NOTES } from "@/lib/data/sizing";

export default function SizeGuideModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6" style={{ background: "rgba(20,24,18,0.6)" }} onClick={onClose}>
      <div
        className="relative w-full max-w-[600px] rounded-[20px] p-8"
        style={{ background: "var(--color-cream)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute right-5 top-5" aria-label="Close size guide">
          <X size={18} color="var(--color-ink)" />
        </button>
        <h3 className="mb-6 text-[1.6rem]" style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}>
          Size Guide
        </h3>
        <table className="w-full border-collapse text-center" style={{ fontFamily: "var(--font-ui)" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(26,26,26,0.15)" }}>
              <th className="py-2 text-[11px] uppercase tracking-[0.1em]" style={{ color: "rgba(26,26,26,0.5)" }}>Size</th>
              <th className="py-2 text-[11px] uppercase tracking-[0.1em]" style={{ color: "rgba(26,26,26,0.5)" }}>Chest</th>
              <th className="py-2 text-[11px] uppercase tracking-[0.1em]" style={{ color: "rgba(26,26,26,0.5)" }}>Waist</th>
              <th className="py-2 text-[11px] uppercase tracking-[0.1em]" style={{ color: "rgba(26,26,26,0.5)" }}>Hip</th>
            </tr>
          </thead>
          <tbody>
            {SIZE_ROWS.map((r) => (
              <tr key={r.size} style={{ borderBottom: "1px solid rgba(26,26,26,0.08)" }}>
                <td className="py-2 text-[14px]" style={{ fontFamily: "var(--font-display)" }}>{r.size}</td>
                <td className="py-2 text-[13px]" style={{ color: "rgba(26,26,26,0.7)" }}>{r.chest}</td>
                <td className="py-2 text-[13px]" style={{ color: "rgba(26,26,26,0.7)" }}>{r.waist}</td>
                <td className="py-2 text-[13px]" style={{ color: "rgba(26,26,26,0.7)" }}>{r.hip}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 flex flex-col gap-2">
          {FIT_NOTES.map((f) => (
            <div key={f.fit} className="text-[12px]" style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.6)" }}>
              <strong style={{ color: "var(--color-ink)" }}>{f.fit}:</strong> {f.note}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}