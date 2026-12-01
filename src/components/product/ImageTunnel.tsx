"use client";

import { useEffect, useRef } from "react";
import { TEMPLATE } from "@/lib/motion-loops/motion-loops.mjs";

const DPR_CAP = 2;
const LOOP_SECONDS = 10.0;

const PARAMS = {
  cornerRadius: 3,
  padding: 6,
  shadowEnabled: false,
  scaleIntensity: 0.9,
  depthFade: 0.45,
  gap: 10,
  direction: "forward",
  mediaFit: "crop",
  cropAspect: "1:1",
  backgroundType: "color",
  background: "rgba(0,0,0,0)",
};

const BACKGROUND_COLOR = "#0c0b10";

const IMAGE_PATHS = [
  "/images/assets/hero/activewear.jpg",
  "/images/assets/hero/boho-chic.jpg",
  "/images/assets/hero/casual-wear.jpg",
  "/images/assets/hero/modest-wear.jpg",
  "/images/assets/hero/smart-casual.jpg",
  "/images/assets/hero/streetwear.jpg",
  "/images/assets/ring/ring-boho.jpg",
  "/images/assets/ring/ring-streetwear.jpg",
];

function paintBehind(ctx: CanvasRenderingContext2D, color: string, w: number, h: number) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "destination-over";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export default function ImageTunnel({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images: (HTMLImageElement | undefined)[] = new Array(IMAGE_PATHS.length);
    let destroyed = false;

    IMAGE_PATHS.forEach((src, i) => {
      const img = new Image();
      img.onload = () => {
        if (!destroyed) images[i] = img;
      };
      img.src = src;
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      canvas.width = Math.round(container.clientWidth * dpr);
      canvas.height = Math.round(container.clientHeight * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let t = 0.12;
    let last = performance.now();
    let raf = 0;

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      TEMPLATE.render({
        ctx,
        t,
        width: canvas.width,
        height: canvas.height,
        params: PARAMS,
        images,
        background: null,
      });
      paintBehind(ctx, BACKGROUND_COLOR, canvas.width, canvas.height);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t = (t + dt / LOOP_SECONDS) % 1;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ro2: ResizeObserver | null = null;
    if (reduced) {
      draw();
      ro2 = new ResizeObserver(draw);
      ro2.observe(container);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      destroyed = true;
      ro.disconnect();
      ro2?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Featured editorial showcase"
      data-navbar-theme="dark"
      className={`relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen max-w-none overflow-hidden bg-[#0c0b10] h-[90svh] min-h-[420px] max-h-[820px] ${className ?? ""}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </section>
  );
}