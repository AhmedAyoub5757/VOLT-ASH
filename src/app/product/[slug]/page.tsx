"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronDown, Check, ShoppingCart } from "lucide-react";
import { getProductImageSrc, PRODUCTS } from "@/lib/data/products";
import { getReviewsForProduct } from "@/lib/data/reviews";
import { useCartStore } from "@/lib/store/cartStore";
import ProductGallery from "@/components/product/ProductGallery";
import SizeGuideModal from "@/components/product/SizeGuideModal";
import ReviewsSection from "@/components/product/ReviewsSection";
import DeferredImageTunnel from "@/components/product/DeferredImageTunnel";
import FAQSection from "@/components/home/FAQs";

function EditorialAccordion({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-[var(--color-ink)]/12 last:border-b">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="group flex w-full items-center justify-between py-4 text-left transition-colors"
      >
        <span
          className="text-lg transition-colors group-hover:text-[var(--color-red)]"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-ink)",
          }}
        >
          {title}
        </span>
        <ChevronDown
          size={16}
          className={`text-[var(--color-ink)]/60 transition-transform duration-300 ${
            open ? "rotate-180 text-[var(--color-red)]" : ""
          }`}
          style={{ transitionTimingFunction: "var(--ease-cinematic)" }}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        style={{ transitionTimingFunction: "var(--ease-cinematic)" }}
      >
        <div className="overflow-hidden">
          <div
            className="pb-5 text-sm leading-relaxed"
            style={{
              fontFamily: "var(--font-ui)",
              color: "var(--color-ink-soft)",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  return <ProductContent key={params.slug} slug={params.slug} />;
}

function ProductContent({ slug }: { slug: string }) {
  const product = PRODUCTS.find((p) => p.id === slug);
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
        className="flex min-h-[85dvh] flex-col items-center justify-center px-6 text-center"
        style={{
          paddingTop: "12dvh",
          background: "var(--color-cream)",
          color: "var(--color-ink)",
        }}
      >
        <span
          className="mb-3 rounded-full px-3.5 py-1 text-[11px] font-medium uppercase"
          style={{
            fontFamily: "var(--font-ui)",
            letterSpacing: "var(--tracking-label)",
            background: "rgba(255, 147, 164, 0.28)",
            color: "var(--color-ink)",
          }}
        >
          Archive 404
        </span>
        <h1
          className="text-4xl md:text-5xl"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "var(--tracking-display)",
          }}
        >
          Piece not found
        </h1>
        <p
          className="mt-3 max-w-md text-sm"
          style={{
            fontFamily: "var(--font-ui)",
            color: "var(--color-ink-soft)",
          }}
        >
          This garment may have left the current drop or moved to another edit.
        </p>
        <Link
          href="/"
          className="mt-7 rounded-full px-7 py-3 text-xs font-medium uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]"
          style={{
            fontFamily: "var(--font-ui)",
            letterSpacing: "var(--tracking-label)",
            background: "var(--color-green)",
            color: "var(--color-cream)",
          }}
        >
          Return to Studio
        </Link>
      </main>
    );
  }

  const imageSrc = getProductImageSrc(product.image);
  const images = [imageSrc];
  const formattedCategory = product.categorySlug.replace(/-/g, " ");

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      image: imageSrc,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <main
      className="min-h-screen"
      style={{
        paddingTop: "10dvh",
        background: "var(--color-cream)",
        color: "var(--color-ink)",
      }}
    >
      {/* Editorial Breadcrumb Strip */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-[var(--color-ink)]/10"
        style={{ fontFamily: "var(--font-ui)" }}
      >
        <ol className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-2.5 px-6 py-3.5 text-xs md:px-12">
          <li>
            <Link
              href="/"
              className="text-[var(--color-ink)]/60 transition-colors hover:text-[var(--color-ink)]"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-[var(--color-ink)]/30">
            /
          </li>
          <li>
            <Link
              href={`/collections/${product.categorySlug}`}
              className="capitalize text-[var(--color-ink)]/60 transition-colors hover:text-[var(--color-green)]"
            >
              {formattedCategory}
            </Link>
          </li>
          <li aria-hidden="true" className="text-[var(--color-ink)]/30">
            /
          </li>
          <li
            aria-current="page"
            className="truncate font-medium"
            style={{ color: "var(--color-ink)" }}
          >
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main Split Lookbook Layout */}
      <section className="layout-container grid grid-cols-1 gap-[var(--layout-grid-gap)] pt-[var(--section-space-compact)] pb-[var(--section-space)] lg:grid-cols-12 lg:gap-[var(--layout-grid-row-gap)]">
        {/* Left: Gallery */}
        <div className="lg:col-span-7">
          <ProductGallery images={images} name={product.name} />
        </div>

        {/* Right: Sticky Merchandising Panel */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div className="flex flex-col gap-7 lg:sticky lg:top-24">
            {/* Eyebrow, Title & Price */}
            <div className="border-b border-[var(--color-ink)]/12 pb-6">
              <h1
                className="leading-[1.02]"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.35rem, 4.2vw, 3.6rem)",
                  letterSpacing: "var(--tracking-display)",
                  color: "var(--color-ink)",
                }}
              >
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline justify-between">
                <p
                  className="text-2xl tracking-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-ink)",
                  }}
                >
                  ${product.price}
                </p>

                {product.badge === "Low Stock" && product.stockCount && (
                  <span
                    className="text-xs font-medium"
                    style={{
                      fontFamily: "var(--font-ui)",
                      color: "var(--color-red)",
                    }}
                  >
                    Only {product.stockCount} remaining
                  </span>
                )}
              </div>
            </div>

            {/* Size Selector */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-medium uppercase"
                  style={{
                    fontFamily: "var(--font-ui)",
                    letterSpacing: "var(--tracking-label)",
                    color: "var(--color-ink-soft)",
                  }}
                >
                  {selectedSize ? `Size — ${selectedSize}` : "Select Size"}
                </span>

                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="rounded-full px-3 py-1 text-xs font-medium transition-colors"
                  style={{
                    fontFamily: "var(--font-ui)",
                    background: "rgba(255, 147, 164, 0.22)",
                    color: "var(--color-ink)",
                  }}
                >
                  Size Guide
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => {
                  const outOfStock = product.outOfStockSizes.includes(size);
                  const active = selectedSize === size;

                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={outOfStock}
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className="min-w-[3.25rem] rounded-full border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-all duration-200"
                      style={{
                        fontFamily: "var(--font-ui)",
                        borderColor: outOfStock
                          ? "rgba(26, 26, 26, 0.1)"
                          : active
                            ? "var(--color-red)"
                            : "rgba(26, 26, 26, 0.22)",
                        background: outOfStock
                          ? "transparent"
                          : active
                            ? "var(--color-red)"
                            : "rgba(255, 255, 255, 0.35)",
                        color: outOfStock
                          ? "rgba(26, 26, 26, 0.28)"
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

            {/* Primary Add to Cart CTA */}
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className="motion-cart-button flex w-full items-center justify-center gap-2 rounded-full py-4 text-xs font-medium uppercase transition-all duration-300"
                data-added={added ? "true" : undefined}
                style={{
                  fontFamily: "var(--font-ui)",
                  letterSpacing: "0.2em",
                  background: !selectedSize
                    ? "rgba(26, 26, 26, 0.14)"
                    : added
                      ? "var(--color-green)"
                      : "var(--color-red)",
                  color: !selectedSize
                    ? "rgba(26, 26, 26, 0.45)"
                    : "var(--color-cream)",
                  cursor: !selectedSize ? "not-allowed" : "pointer",
                  transitionTimingFunction: "var(--ease-cinematic)",
                }}
              >
                {added ? (
                  <>
                    <Check size={15} />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingCart size={15} />
                    {selectedSize ? `Add to Bag — $${product.price}` : "Select a Size to Add"}
                  </>
                )}
              </button>

              <p
                className="text-center text-[11px]"
                style={{
                  fontFamily: "var(--font-ui)",
                  color: "var(--color-ink-soft)",
                }}
              >
                Complimentary 30-day returns &amp; tracked dispatch
              </p>
            </div>

            {/* Editorial Accordions */}
            <div className="pt-2">
              <EditorialAccordion title="Fabric & Care" defaultOpen>
                Constructed from premium technical and natural-fiber blends
                selected for durability and drape. Machine wash cold with like
                colors, do not bleach, tumble dry low, cool iron if needed.
              </EditorialAccordion>
              <EditorialAccordion title="Delivery & Returns">
                Standard delivery in 3–5 business days. Free returns within 30
                days of delivery, unworn with tags attached.
              </EditorialAccordion>
            </div>
          </div>
        </div>
      </section>

      <section className="layout-section w-full">
        {/* Aligned Editorial Header */}
        <div className="layout-container mb-6 flex items-end justify-between md:mb-8">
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
        <DeferredImageTunnel />
      </section>

      <ReviewsSection reviews={reviews} />

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
      <FAQSection />
    </main>
  );
}