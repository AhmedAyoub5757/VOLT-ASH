"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { getProductImageSrc, type Product } from "@/lib/data/products";
import { useCartStore } from "@/lib/store/cartStore";

export default function QuickAddButton({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const [sizePickerOpen, setSizePickerOpen] = useState(false);
  const [addedSize, setAddedSize] = useState<string | null>(null);
  const availableSizes = product.sizes.filter(
    (size) => !product.outOfStockSizes.includes(size),
  );
  const requiresSizeSelection = product.sizes.length > 1;

  const addToCart = (size: string) => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size,
      image: getProductImageSrc(product.image),
    });
    setAddedSize(size);
    setSizePickerOpen(false);
    window.setTimeout(() => setAddedSize(null), 1400);
  };

  const handleClick = () => {
    if (!availableSizes.length) return;
    if (!requiresSizeSelection) {
      addToCart(availableSizes[0]);
      return;
    }
    setSizePickerOpen((open) => !open);
  };

  return (
    <div
      className={className || "relative"}
      onKeyDown={(event) => {
        if (event.key === "Escape") setSizePickerOpen(false);
      }}
    >
      <button
        type="button"
        onClick={handleClick}
        disabled={!availableSizes.length}
        data-added={addedSize ? "true" : undefined}
        aria-label={
          addedSize
            ? `Added ${product.name}, size ${addedSize}, to cart`
            : requiresSizeSelection
              ? sizePickerOpen
                ? `Close size options for ${product.name}`
                : `Choose a size for ${product.name} and add to cart`
              : `Add ${product.name} to cart`
        }
        aria-expanded={requiresSizeSelection ? sizePickerOpen : undefined}
        className="motion-cart-button flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-cream)]/70 bg-[var(--color-red)] text-[var(--color-cream)] shadow-md transition-colors hover:bg-[var(--color-green)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {addedSize ? <Check size={18} /> : <ShoppingCart size={18} />}
      </button>

      {sizePickerOpen && (
        <div
          role="group"
          aria-label={`Select a size for ${product.name}`}
          className="absolute bottom-full right-0 z-40 mb-2 flex w-max max-w-[min(18rem,80vw)] flex-wrap gap-1.5 rounded-xl border border-[var(--color-ink)]/10 bg-[var(--color-cream)] p-2.5 text-[var(--color-ink)] shadow-xl"
        >
          <span className="w-full px-1 pb-1 text-[10px] font-medium uppercase tracking-[0.16em]">
            Select size
          </span>
          {product.sizes.map((size) => {
            const outOfStock = product.outOfStockSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                disabled={outOfStock}
                onClick={() => addToCart(size)}
                aria-label={`Add ${product.name}, size ${size}, to cart`}
                className="min-w-[2.5rem] rounded-md border border-[var(--color-ink)]/20 px-2.5 py-1.5 text-xs font-medium uppercase transition-colors hover:bg-[var(--color-red)] hover:text-[var(--color-cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-red)] disabled:cursor-not-allowed disabled:opacity-40 disabled:line-through"
              >
                {size}
              </button>
            );
          })}
        </div>
      )}

      <span className="sr-only" aria-live="polite">
        {addedSize ? `${product.name}, size ${addedSize}, added to cart.` : ""}
      </span>
    </div>
  );
}
