import type { Metadata } from "next";
import { CATEGORIES } from "@/lib/data/categories";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((item) => item.slug === slug);
  const isAll = slug === "all";
  const specialCollection =
    slug === "new"
      ? "New Arrivals"
      : slug === "best"
        ? "Best Sellers"
        : undefined;
  const name = isAll ? "All Collections" : category?.name ?? specialCollection;
  const description = isAll
    ? "Explore every VOLT & ASH collection: considered contemporary clothing designed and engineered for motion."
    : category
      ? `Explore VOLT & ASH ${category.name}. ${category.tagline}. Discover contemporary clothing engineered for motion.`
      : specialCollection
        ? `Explore VOLT & ASH ${specialCollection.toLowerCase()}, contemporary clothing designed and engineered for motion.`
        : `Explore the VOLT & ASH ${slug.replace(/-/g, " ")} collection.`;

  return createPageMetadata(name ? `${name} Collection` : "Collection Not Found", description, {
    canonicalPath: `/collections/${encodeURIComponent(slug)}`,
    image: category
      ? `/images/assets/hero/${category.slug}.jpg`
      : isAll || specialCollection
        ? "/assets/brand/collections.png"
        : "/assets/seasonal-drop/voltage-field-1.jpg",
    robots: name ? undefined : { index: false, follow: true },
  });
}

export default function CollectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
