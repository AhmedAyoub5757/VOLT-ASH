import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Checkout",
  "Complete your VOLT & ASH order securely.",
  {
    canonicalPath: "/checkout",
    robots: { index: false, follow: false },
  },
);

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
