import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Terms & Conditions",
  "Review the terms and conditions for using the VOLT & ASH website and shopping online.",
  { canonicalPath: "/terms" },
);

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
