"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const PARTICLE_COLORS = ["var(--color-red)", "var(--color-green)", "var(--color-cream)"];

function Particle({ i }: { i: number }) {
  const angle = (i / 24) * Math.PI * 2;
  const distance = 120 + ((i * 37) % 80);
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance;
  const rotation = (i * 67) % 360;
  const duration = 1.1 + ((i * 17) % 40) / 100;
  return (
    <motion.div
      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      animate={{ x, y, opacity: 0, scale: 0.3, rotate: rotation }}
      transition={{ duration, ease: "easeOut" }}
      style={{
        position: "absolute",
        width: 7,
        height: 7,
        borderRadius: i % 2 === 0 ? "50%" : 2,
        background: PARTICLE_COLORS[i % 3],
      }}
    />
  );
}

export default function ConfirmationScreen({
  orderNumber, itemCount, total,
}: {
  orderNumber: string; itemCount: number; total: number;
}) {
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowParticles(true), 300);
    return () => clearTimeout(t);
  }, []);

  const today = new Date();
  const shipDate = new Date(today); shipDate.setDate(today.getDate() + 2);
  const deliverDate = new Date(today); deliverDate.setDate(today.getDate() + 5);
  const fmt = (d: Date) => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });

  return (
    <div className="flex flex-col items-center gap-8 px-6 text-center">
      <div className="relative flex h-24 w-24 items-center justify-center">
        {showParticles && Array.from({ length: 24 }).map((_, i) => <Particle key={i} i={i} />)}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
          className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full"
          style={{ background: "var(--color-green)" }}
        >
          <Check size={34} color="var(--color-cream)" strokeWidth={2.5} />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
        className="flex flex-col gap-3"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.4em]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}>
          Order Confirmed
        </span>
        <h1 className="text-[clamp(1.8rem,4vw,2.8rem)]" style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--color-ink)" }}>
          Thank you.
        </h1>
        <span className="text-[13px]" style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.55)" }}>
          Order <strong style={{ color: "var(--color-ink)" }}>{orderNumber}</strong> · {itemCount} {itemCount === 1 ? "item" : "items"} · ${total.toFixed(2)}
        </span>
      </motion.div>

      {/* Delivery timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="flex w-full max-w-[460px] items-center"
      >
        {[
          { label: "Ordered", date: fmt(today), done: true },
          { label: "Shipped", date: fmt(shipDate), done: false },
          { label: "Delivered", date: fmt(deliverDate), done: false },
        ].map((stop, i, arr) => (
          <div key={stop.label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{ background: stop.done ? "var(--color-red)" : "transparent", border: `1.5px solid ${stop.done ? "var(--color-red)" : "rgba(26,26,26,0.3)"}` }}
              />
              <span className="text-[10px] uppercase tracking-[0.1em]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}>{stop.label}</span>
              <span className="text-[10px]" style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.45)" }}>{stop.date}</span>
            </div>
            {i < arr.length - 1 && <div className="mx-1 h-[1.5px] flex-1" style={{ marginBottom: 26, background: i === 0 ? "var(--color-red)" : "rgba(26,26,26,0.15)" }} />}
          </div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <Link
          href="/collections/all"
          className="rounded-full px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.25em]"
          style={{ fontFamily: "var(--font-ui)", background: "var(--color-red)", color: "var(--color-cream)" }}
        >
          Continue Shopping
        </Link>
      </motion.div>
    </div>
  );
}