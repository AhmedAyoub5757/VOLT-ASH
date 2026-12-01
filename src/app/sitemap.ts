import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/data/categories";
import { getProductImageSrc, PRODUCTS } from "@/lib/data/products";
import { SITE_URL } from "@/lib/seo";

const publicPaths = ["/", "/contact", "/shipping", "/privacy", "/terms"];

function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publicPaths.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.5,
    })),
    ...CATEGORIES.map((category) => ({
      url: absoluteUrl(`/collections/${category.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [absoluteUrl(`/images/assets/hero/${category.slug}.jpg`)],
    })),
    {
      url: absoluteUrl("/collections/all"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...PRODUCTS.map((product) => ({
      url: absoluteUrl(`/product/${product.id}`),
      changeFrequency: "weekly" as const,
      priority: 0.7,
      images: [absoluteUrl(getProductImageSrc(product.image))],
    })),
  ];
}
