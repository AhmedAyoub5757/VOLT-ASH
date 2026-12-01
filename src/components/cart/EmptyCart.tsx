"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function EmptyCart() {
  return (
    <div data-navbar-theme="dark" className="relative flex min-h-[70dvh] w-full items-center justify-center overflow-hidden" style={{ borderRadius: "24px" }}>
      <Image
        src="/assets/featured/streetwear-product.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(20,24,18,0.75), rgba(20,24,18,0.55))" }} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        className="relative z-10 flex flex-col items-center gap-5 text-center px-8"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.4em]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-cream)", opacity: 0.75 }}>
          Your Cart
        </span>
        <h2 className="text-[clamp(1.8rem,4vw,3rem)]" style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--color-cream)" }}>
          Feeling a little light.
        </h2>
        <p className="max-w-[40ch] text-[14px]" style={{ fontFamily: "var(--font-ui)", color: "rgba(255,250,240,0.75)" }}>
          Six lines, one wardrobe. Find the piece that moves with you.
        </p>
        <Link
          href="/collections/all"
          className="mt-2 rounded-full px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.25em]"
          style={{ fontFamily: "var(--font-ui)", background: "var(--color-red)", color: "var(--color-cream)" }}
        >
          Shop All Collections
        </Link>
      </motion.div>
    </div>
  );
}