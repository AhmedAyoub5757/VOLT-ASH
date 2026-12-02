"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BRAND_CURTAIN_DURATION,
  BRAND_CURTAIN_EASE,
} from "@/lib/animations/transitionMotion";

const WORDS = ["ENGINEERED", "FOR", "MOTION"];
const WORD_DURATION = 650;       // each word's visible time
const WORD_GAP = 450;            // pause after last word before wordmark
const WORDMARK_REVEAL = 900;     // clip-path reveal duration
const WORDMARK_HOLD = 1100;      // how long the fully revealed wordmark sits still
const CURTAIN_DURATION = BRAND_CURTAIN_DURATION * 1000;

export default function Preloader() {
  const [phase, setPhase] = useState<"words" | "wordmark" | "curtain" | "done">("words");
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    if (phase !== "words") return;
    if (wordIdx < WORDS.length - 1) {
      const t = setTimeout(() => setWordIdx((i) => i + 1), WORD_DURATION);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase("wordmark"), WORD_DURATION + WORD_GAP);
    return () => clearTimeout(t);
  }, [phase, wordIdx]);

  useEffect(() => {
    if (phase === "wordmark") {
      const t = setTimeout(() => setPhase("curtain"), WORDMARK_REVEAL + WORDMARK_HOLD);
      return () => clearTimeout(t);
    }
    if (phase === "curtain") {
      const t = setTimeout(() => setPhase("done"), CURTAIN_DURATION);
      return () => clearTimeout(t);
    }
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden" style={{ background: "var(--color-cream)" }}>
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {phase === "words" && (
            <motion.span
              key={WORDS[wordIdx]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-[12px] font-medium uppercase tracking-[0.5em]"
              style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}
            >
              {WORDS[wordIdx]}
            </motion.span>
          )}

          {phase === "wordmark" && (
            <motion.div
              key="wordmark"
              className="relative"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: WORDMARK_REVEAL / 1000, ease: BRAND_CURTAIN_EASE }}
            >
              <span
                style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "clamp(2rem,6vw,4rem)", color: "var(--color-ink)", whiteSpace: "nowrap" }}
              >
                VOLT &amp; ASH
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {phase === "curtain" && (
        <>
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{ duration: BRAND_CURTAIN_DURATION, ease: BRAND_CURTAIN_EASE }}
            className="absolute left-0 top-0 h-full w-1/2"
            style={{ background: "var(--color-cream)" }}
          />
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "100%" }}
            transition={{ duration: BRAND_CURTAIN_DURATION, ease: BRAND_CURTAIN_EASE }}
            className="absolute right-0 top-0 h-full w-1/2"
            style={{ background: "var(--color-cream)" }}
          />
        </>
      )}
    </div>
  );
}