"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { PRODUCTS } from "@/lib/data/products";
import { FilterState, applyFilters } from "@/lib/filters";
import CollectionHero from "@/components/collection/CollectionHero";
import FilterBar from "@/components/collection/FilterBar";
import ProductCard from "@/components/collection/ProductCard";
import EmptyState from "@/components/collection/EmptyState";
import FitSizingGuide from "@/components/collection/FitSizingGuide";
import RelatedCollections from "@/components/collection/RelatedCollections";
import FAQSection from "@/components/home/FAQs";

export default function CollectionPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [filters, setFilters] = useState<FilterState>({
    sizes: [],
    fits: [],
    priceBand: null,
    sort: slug === "new" ? "newest" : "bestseller",
  });

  useEffect(() => {
    setFilters({
      sizes: [],
      fits: [],
      priceBand: null,
      sort: slug === "new" ? "newest" : "bestseller",
    });
  }, [slug]);

  const categoryProducts = useMemo(
    () => {
      if (slug === "all") return PRODUCTS;
      if (slug === "new") return PRODUCTS.filter((product) => product.badge === "New");
      if (slug === "best") return PRODUCTS.filter((product) => product.badge === "Bestseller");
      return PRODUCTS.filter((product) => product.categorySlug === slug);
    },
    [slug]
  );

  const filtered = useMemo(
    () => applyFilters(categoryProducts, filters),
    [categoryProducts, filters]
  );

  const resetAll = () => setFilters({ sizes: [], fits: [], priceBand: null, sort: filters.sort });

  return (
    <main>
      <CollectionHero slug={slug} />
      <FilterBar
        allProducts={categoryProducts}
        state={filters}
        onChange={setFilters}
        resultCount={filtered.length}
      />

      <section className="layout-section w-full" style={{ background: "var(--color-cream)" }}>
        {filtered.length === 0 ? (
          <EmptyState onReset={resetAll} />
        ) : (
          <div className="layout-container grid grid-cols-2 gap-x-[var(--layout-grid-gap)] gap-y-[var(--layout-grid-row-gap)] md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <FitSizingGuide />
      {slug !== "all" && <RelatedCollections currentSlug={slug} />}
      <FAQSection />
    </main>
  );
}