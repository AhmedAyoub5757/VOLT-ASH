import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Shipping & Returns",
  "Review VOLT & ASH delivery timelines, shipping options, returns, and exchange information.",
  { canonicalPath: "/shipping" },
);

export default function ShippingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
