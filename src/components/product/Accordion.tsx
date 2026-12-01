"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div style={{ borderTop: "1px solid rgba(26,26,26,0.12)" }}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between py-4 text-left"
        style={{ fontFamily: "var(--font-ui)", fontSize: 13, letterSpacing: "0.05em", color: "var(--color-ink)" }}
      >
        <span className="uppercase">{title}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 340, damping: 24 }}
          className="flex"
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="accordion-panel"
            initial={{ height: 0, opacity: 0, y: -5 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -3 }}
            transition={{
              height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.24 },
              y: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
            }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-[13px] leading-relaxed" style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.6)" }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}