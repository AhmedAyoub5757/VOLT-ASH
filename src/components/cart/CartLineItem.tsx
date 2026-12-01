"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem, useCartStore } from "@/lib/store/cartStore";
import { getProductImageSrc, PRODUCTS } from "@/lib/data/products";

export default function CartLineItem({ item }: { item: CartItem }) {
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const product = PRODUCTS.find((p) => p.id === item.productId);

  return (
    <div className="flex gap-4 border-b py-8 sm:gap-6" style={{ borderColor: "rgba(26,26,26,0.1)" }}>
      <Link href={`/product/${item.productId}`} className="relative shrink-0 overflow-hidden" style={{ width: "clamp(5.5rem, 30vw, 10rem)", aspectRatio: "4 / 5", borderRadius: "14px" }}>
        <Image
          src={getProductImageSrc(item.image)}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 30vw, 160px"
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[10px] font-medium uppercase tracking-[0.25em]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}>
              {product?.categorySlug.replace("-", " ")}
            </span>
            <Link href={`/product/${item.productId}`}>
              <h3 className="mt-1 break-words text-[1.25rem] sm:text-[1.4rem]" style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}>
                {item.name}
              </h3>
            </Link>
            <span className="text-[12px]" style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.55)" }}>
              Size {item.size}
            </span>
          </div>
          <button onClick={() => removeItem(item.productId, item.size)} aria-label="Remove item">
            <Trash2 size={16} color="rgba(26,26,26,0.4)" />
          </button>
        </div>

        <div className="flex items-end justify-between">
          <div className="flex items-center gap-3 rounded-full border px-2 py-1" style={{ borderColor: "rgba(26,26,26,0.2)" }}>
            <button
              onClick={() => item.qty > 1 && updateQty(item.productId, item.size, item.qty - 1)}
              className="flex h-6 w-6 items-center justify-center"
            >
              <Minus size={13} />
            </button>
            <span className="w-4 text-center text-[13px]" style={{ fontFamily: "var(--font-ui)" }}>{item.qty}</span>
            <button
              onClick={() => updateQty(item.productId, item.size, item.qty + 1)}
              className="flex h-6 w-6 items-center justify-center"
            >
              <Plus size={13} />
            </button>
          </div>
          <span className="text-[1.1rem]" style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}>
            ${(item.price * item.qty).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}