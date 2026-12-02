import type { Metadata } from "next";
import { Suspense } from "react";
import { Space_Grotesk, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import "aos/dist/aos.css";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import Navbar, { NavbarFallback } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransitions from "@/components/layout/PageTransitions";
import "@/lib/animations/gsapUtils";
import Preloader from "@/components/layout/Preloader";
import AOSProvider from "@/components/layout/AOSProvider";
import { DEFAULT_DESCRIPTION, SITE_URL } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-ui",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: "VOLT & ASH | Contemporary Clothing, Engineered for Motion",
    template: "%s | VOLT & ASH",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "VOLT & ASH",
  category: "fashion",
  creator: "VOLT & ASH",
  publisher: "VOLT & ASH",
  keywords: [
    "VOLT & ASH",
    "contemporary fashion",
    "designer clothing",
    "streetwear",
    "fashion collection",
    "engineered for motion",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "VOLT & ASH",
    title: "VOLT & ASH | Contemporary Clothing, Engineered for Motion",
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/assets/hero/streetwear.jpg",
        width: 1328,
        height: 736,
        alt: "VOLT & ASH contemporary fashion collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VOLT & ASH | Contemporary Clothing, Engineered for Motion",
    description: DEFAULT_DESCRIPTION,
    images: ["/images/assets/hero/streetwear.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${cormorant.variable}`}>
      <body>
        <Preloader />
        <SmoothScrollProvider>
          <Suspense
            fallback={
              <>
                <NavbarFallback />
                {children}
                <Footer />
              </>
            }
          >
            <PageTransitions>
              <Navbar />
              {children}
              <Footer />
            </PageTransitions>
          </Suspense>
          <Suspense fallback={null}>
            <AOSProvider />
          </Suspense>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}