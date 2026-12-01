import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Contact the Studio",
  "Contact VOLT & ASH for help with orders, fit, shipping, returns, or personal styling.",
  { canonicalPath: "/contact" },
);

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
