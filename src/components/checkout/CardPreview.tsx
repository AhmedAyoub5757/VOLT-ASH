"use client";

import { useRef, useState } from "react";

export default function CardPreview({
  number, name, expiry, flipped,
}: {
  number: string; name: string; expiry: string; flipped: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -10, y: px * 14 });
  };

  const display = (number || "•••• •••• •••• ••••")
    .padEnd(16, "•")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();

  return (
    <div style={{ perspective: 1200 }}>
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="relative mx-auto"
        style={{
          width: "min(340px, 100%)",
          aspectRatio: "34 / 21",
          borderRadius: 18,
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.x}deg) rotateY(${flipped ? 180 + tilt.y : tilt.y}deg)`,
          transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-6"
          style={{
            borderRadius: 18,
            backfaceVisibility: "hidden",
            background: "linear-gradient(135deg, var(--color-green) 0%, #1a2e16 100%)",
            boxShadow: "0 25px 50px -15px rgba(20,24,18,0.5)",
          }}
        >
          <div className="flex items-center justify-between">
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--color-cream)", fontSize: 18 }}>
              VOLT &amp; ASH
            </span>
            <div style={{ width: 36, height: 24, borderRadius: 4, background: "var(--color-red)", opacity: 0.85 }} />
          </div>
          <span style={{ fontFamily: "var(--font-ui)", color: "var(--color-cream)", fontSize: 19, letterSpacing: "0.12em" }}>
            {display}
          </span>
          <div className="flex items-end justify-between">
            <span style={{ fontFamily: "var(--font-ui)", color: "rgba(255,250,240,0.85)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>
              {name || "CARD HOLDER"}
            </span>
            <span style={{ fontFamily: "var(--font-ui)", color: "rgba(255,250,240,0.85)", fontSize: 12 }}>
              {expiry || "MM/YY"}
            </span>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 flex flex-col p-6"
          style={{
            borderRadius: 18,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: "linear-gradient(135deg, #1a2e16 0%, var(--color-green) 100%)",
            boxShadow: "0 25px 50px -15px rgba(20,24,18,0.5)",
          }}
        >
          <div style={{ height: 36, background: "rgba(0,0,0,0.6)", margin: "20px -24px 0" }} />
          <div className="mt-6 flex justify-end">
            <div
              className="flex h-8 w-16 items-center justify-end rounded px-2"
              style={{ background: "rgba(255,250,240,0.9)" }}
            >
              <span style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--color-ink)" }}>•••</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}