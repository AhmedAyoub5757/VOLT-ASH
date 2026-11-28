"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PRODUCTS } from "@/lib/data/products";
import { getReviewsForProduct } from "@/lib/data/reviews";
import { useCartStore } from "@/lib/store/cartStore";
import ProductGallery from "@/components/product/ProductGallery";
import SizeGuideModal from "@/components/product/SizeGuideModal";
import Accordion from "@/components/product/Accordion";
import ReviewsSection from "@/components/product/ReviewsSection";
import ImageTunnel from "@/components/product/ImageTunnel";

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.id === params.slug);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const reviews = useMemo(
    () => (product ? getReviewsForProduct(product.id) : []),
    [product],
  );

  if (!product) {
    return (
      <main
        style={{
          minHeight: "100dvh",
          paddingTop: "15dvh",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem" }}>
          Product not found
        </h1>
      </main>
    );
  }

  const images = [`/assets/products/${product.image}`]; // single image for now, gallery supports more later

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <main style={{ paddingTop: "12dvh", background: "var(--color-cream)" }}>
      {/* Hero Section */}
      <nav
        className="w-full py-2 bg-gray-900 text-white"
        style={{ fontFamily: "var(--font-ui)" }}
      >
        <ul className="mx-auto flex max-w-[1200px] list-none gap-2 text-sm">
          <li>
            <Link href="/" className="underline">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link
              href={`/collections/${product.categorySlug}`}
              className="underline"
            >
              {product.categorySlug.replace(/-/g, " ")}
            </Link>
          </li>
          <li>/</li>
          <li>{product.name}</li>
        </ul>
      </nav>
      <section
        className="w-full mb-8 text-center py-12 bg-gray-900 text-white"
        style={{ fontFamily: "var(--font-display)" }}
      >
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
        <p className="text-xl">{`$${product.price}`}</p>
      </section>
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-[6dvh] md:grid-cols-2">
        <ProductGallery images={images} name={product.name} />

        <div className="flex flex-col gap-6">
          <div>
            <span
              className="text-[11px] font-medium uppercase tracking-[0.3em]"
              style={{
                fontFamily: "var(--font-ui)",
                color: "var(--color-green)",
              }}
            >
              {product.categorySlug.replace("-", " ")}
            </span>
            <h1
              className="mt-2 text-[2.2rem]"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-ink)",
              }}
            >
              {product.name}
            </h1>
            <span
              className="mt-1 block text-[1.2rem]"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-ink)",
              }}
            >
              ${product.price}
            </span>
          </div>

          {product.badge === "Low Stock" && product.stockCount && (
            <span
              className="text-[13px] font-medium"
              style={{ fontFamily: "var(--font-ui)", color: "#b8862b" }}
            >
              Only {product.stockCount} left in stock
            </span>
          )}

          {/* Size selector */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span
                className="text-[11px] font-medium uppercase tracking-[0.2em]"
                style={{
                  fontFamily: "var(--font-ui)",
                  color: "rgba(26,26,26,0.5)",
                }}
              >
                Size
              </span>
              <button
                onClick={() => setSizeGuideOpen(true)}
                className="text-[11px] underline"
                style={{
                  fontFamily: "var(--font-ui)",
                  color: "var(--color-red)",
                }}
              >
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const outOfStock = product.outOfStockSizes.includes(size);
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    disabled={outOfStock}
                    onClick={() => setSelectedSize(size)}
                    className="rounded-full border px-4 py-2 text-[12px]"
                    style={{
                      fontFamily: "var(--font-ui)",
                      borderColor: active
                        ? "var(--color-red)"
                        : "rgba(26,26,26,0.2)",
                      background: active ? "var(--color-red)" : "transparent",
                      color: outOfStock
                        ? "rgba(26,26,26,0.25)"
                        : active
                          ? "var(--color-cream)"
                          : "var(--color-ink)",
                      textDecoration: outOfStock ? "line-through" : "none",
                      cursor: outOfStock ? "not-allowed" : "pointer",
                    }}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!selectedSize}
            className="rounded-full py-4 text-[13px] font-medium uppercase tracking-[0.25em]"
            style={{
              fontFamily: "var(--font-ui)",
              background: !selectedSize
                ? "rgba(26,26,26,0.15)"
                : added
                  ? "var(--color-green)"
                  : "var(--color-red)",
              color: "var(--color-cream)",
              cursor: !selectedSize ? "not-allowed" : "pointer",
              transition: "background 0.3s",
            }}
          >
            {added
              ? "✓ Added to Cart"
              : selectedSize
                ? "Add to Cart"
                : "Select a Size"}
          </button>

          <div className="mt-2 flex flex-col">
            <Accordion title="Fabric & Care">
              Constructed from premium technical and natural-fiber blends
              selected for durability and drape. Machine wash cold with like
              colors, do not bleach, tumble dry low, cool iron if needed.
            </Accordion>
            <Accordion title="Delivery & Returns">
              Standard delivery in 3–5 business days. Free returns within 30
              days of delivery, unworn with tags attached.
            </Accordion>
          </div>
        </div>
      </div>
      <section className="my-16 w-full md:my-24">
        {/* Aligned Editorial Header */}
        <div className="mx-auto mb-6 flex w-full max-w-[1200px] items-end justify-between px-6 md:mb-8 md:px-12">
          <div>
            <span className="mb-2 block font-[var(--font-ui)] text-[11px] font-medium uppercase tracking-[0.25em] text-[var(--color-green)]">
              Inside the Collection
            </span>
            <h2 className="font-[var(--font-display)] text-2xl tracking-tight text-[var(--color-ink)] md:text-3xl">
              Motion Study
            </h2>
          </div>
          <span className="hidden font-[var(--font-ui)] text-xs text-[var(--color-ink)]/45 sm:inline">
            01 — Editorial Loop
          </span>
        </div>

        {/* Full-Bleed Canvas */}
        <ImageTunnel />
      </section>
      <ReviewsSection reviews={reviews} />

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </main>
  );
}
