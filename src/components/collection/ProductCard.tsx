"use client";

import Link from "next/link";
import Image from "next/image";
import { getProductImageSrc, type Product } from "@/lib/data/products";
import QuickAddButton from "@/components/product/QuickAddButton";

const BADGE_COLORS: Record<string, string> = {
  New: "var(--color-green)",
  Bestseller: "var(--color-red)",
  "Low Stock": "#b8862b",
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col gap-3">
      <div className="relative" style={{ borderRadius: "16px", aspectRatio: "4 / 5" }}>
        <Link
          href={`/product/${product.id}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 overflow-hidden rounded-[16px]"
        >
          <Image
            src={getProductImageSrc(product.image)}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </Link>
        {product.badge && (
          <span
            className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em]"
            style={{ fontFamily: "var(--font-ui)", background: BADGE_COLORS[product.badge], color: "var(--color-cream)" }}
          >
            {product.badge === "Low Stock" && product.stockCount ? `Only ${product.stockCount} left` : product.badge}
          </span>
        )}
        <QuickAddButton
          product={product}
          className="absolute bottom-3 right-3 z-20"
        />
      </div>

      <div className="flex items-baseline justify-between">
        <Link
          href={`/product/${product.id}`}
          className="text-[13px]"
          style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}
        >
          {product.name}
        </Link>
        <span className="text-[13px]" style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}>
          ${product.price}
        </span>
      </div>
    </article>
  );
}