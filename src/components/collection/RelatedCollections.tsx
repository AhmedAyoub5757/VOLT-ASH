import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/data/categories";

export default function RelatedCollections({ currentSlug }: { currentSlug: string }) {
  const others = CATEGORIES.filter((c) => c.slug !== currentSlug);

  return (
    <section data-navbar-theme="dark" className="layout-section w-full" style={{ background: "var(--color-forest)" }}>
      <div className="layout-container flex flex-col gap-8">
        <span className="text-[11px] font-medium uppercase tracking-[0.4em] text-center" style={{ fontFamily: "var(--font-ui)", color: "var(--color-cream)" }}>
          Explore More
        </span>
        <div className="grid grid-cols-2 gap-[var(--layout-grid-gap)] md:grid-cols-5">
          {others.map((cat) => (
            <Link
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              className="group relative overflow-hidden rounded-[16px]"
              style={{ aspectRatio: "3 / 4" }}
            >
              <Image
                src={`/images/assets/hero/${cat.slug}.jpg`}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(20,24,18,0.7) 0%, transparent 60%)" }} />
              <span
                className="absolute bottom-3 left-3 text-[13px] font-medium uppercase tracking-[0.1em]"
                style={{ fontFamily: "var(--font-ui)", color: "var(--color-cream)" }}
              >
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}