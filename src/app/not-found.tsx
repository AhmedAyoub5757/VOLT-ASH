"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <main
      className="flex flex-col items-center justify-center gap-6 text-center"
      style={{ minHeight: "100dvh", background: "var(--color-cream)", padding: "6dvh" }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-[11px] font-medium uppercase tracking-[0.4em]"
        style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}
      >
        Error 404
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.65, 0, 0.35, 1] }}
        style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "clamp(4rem,14vw,9rem)", lineHeight: 1, color: "var(--color-ink)" }}
      >
        404
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="max-w-[40ch] text-[15px]"
        style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.6)" }}
      >
        This look doesn&apos;t exist in our line.
      </motion.p>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.5 }} style={{ height: 1, width: 48, background: "var(--color-red)" }} />

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }}>
        <Link
          href="/"
          className="rounded-full px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.25em]"
          style={{ fontFamily: "var(--font-ui)", background: "var(--color-red)", color: "var(--color-cream)" }}
        >
          Back to Home
        </Link>
      </motion.div>
    </main>
  );
}