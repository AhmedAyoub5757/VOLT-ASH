import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Privacy Policy",
  "Read how VOLT & ASH handles personal information, privacy requests, and data protection.",
  { canonicalPath: "/privacy" },
);

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
