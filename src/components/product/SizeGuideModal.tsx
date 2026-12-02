"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SIZE_ROWS, FIT_NOTES } from "@/lib/data/sizing";

export default function SizeGuideModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="size-guide-backdrop"
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          style={{ background: "rgba(20,24,18,0.6)" }}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
        >
          <motion.div
            className="relative w-full max-w-[600px] rounded-[20px] p-8"
            style={{
              background: "var(--color-cream)",
              transformPerspective: 1000,
            }}
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, scale: 0.88, y: 28, rotateX: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16, rotateX: 4 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <button onClick={onClose} className="absolute right-5 top-5" aria-label="Close size guide">
              <X size={18} color="var(--color-ink)" />
            </button>
            <h3 id="size-guide-title" className="mb-6 text-[1.6rem]" style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}>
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
                {SIZE_ROWS.map((row) => (
                  <tr key={row.size} style={{ borderBottom: "1px solid rgba(26,26,26,0.08)" }}>
                    <td className="py-2 text-[14px]" style={{ fontFamily: "var(--font-display)" }}>{row.size}</td>
                    <td className="py-2 text-[13px]" style={{ color: "rgba(26,26,26,0.7)" }}>{row.chest}</td>
                    <td className="py-2 text-[13px]" style={{ color: "rgba(26,26,26,0.7)" }}>{row.waist}</td>
                    <td className="py-2 text-[13px]" style={{ color: "rgba(26,26,26,0.7)" }}>{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-6 flex flex-col gap-2">
              {FIT_NOTES.map((fit) => (
                <div key={fit.fit} className="text-[12px]" style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.6)" }}>
                  <strong style={{ color: "var(--color-ink)" }}>{fit.fit}:</strong> {fit.note}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}