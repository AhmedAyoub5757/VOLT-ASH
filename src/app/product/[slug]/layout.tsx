import type { Metadata } from "next";
import { getProductImageSrc, PRODUCTS } from "@/lib/data/products";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((item) => item.id === slug);

  if (!product) {
    return createPageMetadata(
      "Product Not Found",
      "This VOLT & ASH piece is no longer available.",
      {
        canonicalPath: `/product/${encodeURIComponent(slug)}`,
        robots: { index: false, follow: true },
      },
    );
  }

  const category = product.categorySlug.replace(/-/g, " ");
  const description = `Shop the ${product.name} from VOLT & ASH. Explore ${product.fit.toLowerCase()}-fit ${category} designed for movement.`;

  return createPageMetadata(product.name, description, {
    canonicalPath: `/product/${product.id}`,
    image: getProductImageSrc(product.image),
  });
}

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
