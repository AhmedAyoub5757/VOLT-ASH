import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Shopping Bag",
  "Review your selected VOLT & ASH pieces before checkout.",
  {
    canonicalPath: "/cart",
    robots: { index: false, follow: false },
  },
);

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
