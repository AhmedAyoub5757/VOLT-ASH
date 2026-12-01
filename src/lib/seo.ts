import type { Metadata } from "next";

export const SITE_URL = new URL("https://voltandash.com");
export const SITE_NAME = "VOLT & ASH";
export const DEFAULT_DESCRIPTION =
  "Discover contemporary clothing by VOLT & ASH: considered silhouettes, expressive collections, and pieces engineered for motion.";

interface PageMetadataOptions {
  canonicalPath: string;
  image?: string;
  robots?: Metadata["robots"];
}

export function createPageMetadata(
  title: string,
  description: string,
  { canonicalPath, image = "/images/assets/hero/streetwear.jpg", robots }: PageMetadataOptions,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    ...(robots ? { robots } : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalPath,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
