"use client";

import Image from "next/image";
import { CATEGORIES } from "@/lib/data/categories";

const ALL_HERO = {
  name: "All",
  tagline: "Every category, one edit",
  image: "/assets/seasonal-drop/voltage-field-1.jpg",
};

export default function CollectionHero({ slug }: { slug: string }) {
  const category = CATEGORIES.find((c) => c.slug === slug);
  const isAll = slug === "all";
  const name = isAll ? ALL_HERO.name : (category?.name ?? slug);
  const tagline = isAll ? ALL_HERO.tagline : (category?.tagline ?? "");
  const image = isAll ? ALL_HERO.image : `/images/assets/hero/${slug}.jpg`;

  return (
    <section data-navbar-theme="dark" className="relative w-full overflow-hidden" style={{ height: "56dvh" }}>
      <Image
        src={image}
        alt={name}
        fill
        sizes="100vw"
        preload
        className="object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(0deg, rgba(20,24,18,0.75) 0%, rgba(20,24,18,0.25) 60%, rgba(20,24,18,0.45) 100%)",
        }}
      />
      <div className="layout-container relative z-10 flex h-full flex-col justify-end gap-2 pb-[var(--section-space-compact)]">
        <span
          className="text-[11px] font-medium uppercase tracking-[0.4em]"
          style={{ fontFamily: "var(--font-ui)", color: "var(--color-cream)", opacity: 0.75 }}
        >
          Collection
        </span>
        <h1
          className="text-[clamp(2.2rem,6vw,4.5rem)]"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-cream)", lineHeight: 1 }}
        >
          {name}
        </h1>
        <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "rgba(255,250,240,0.8)", fontSize: 16 }}>
          {tagline}
        </p>
      </div>
    </section>
  );
}