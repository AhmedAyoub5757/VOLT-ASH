import { PRODUCTS } from "@/lib/data/products";
import ProductCard from "@/components/collection/ProductCard";

export default function CrossSell({ excludeIds }: { excludeIds: string[] }) {
  const suggestions = PRODUCTS.filter((p) => !excludeIds.includes(p.id) && p.badge === "Bestseller").slice(0, 4);
  if (suggestions.length === 0) return null;

  return (
    <div className="mt-[8dvh] flex flex-col gap-6">
      <span className="text-[11px] font-medium uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}>
        You May Also Like
      </span>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {suggestions.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}