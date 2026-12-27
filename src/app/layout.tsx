import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData";
import SiteChrome from "@/components/SiteChrome";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { getSiteContentMap } from "@/lib/content";
import AuthCallbackCatcher from "@/components/AuthCallbackCatcher";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import { Suspense } from "react";

import { getSiteUrl } from "@/lib/site-url";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mithila Enterprises | Production Fresh & Wholesale Surplus Fabric Rolls (MOQ 20m)",
    template: "%s | Mithila Enterprises",
  },
  description:
    "Delhi wholesale fabric supplier for fresh continuous rolls and export surplus stock lots at mill prices. Pure linen, organic cotton, Harris tweed, merino wool, velvet & corduroy. MOQ 20m. GST 5% invoicing.",
  keywords: [
    "wholesale fabric rolls India",
    "export surplus fabric wholesale Delhi",
    "fresh fabric roll supplier",
    "surplus fabric stock lots",
    "MOQ 20m wholesale fabric",
    "pure linen fabric wholesale India",
    "wholesale cotton fabric Delhi",
    "harris tweed fabric India",
    "merino wool fabric wholesale India",
    "textile wholesaler Okhla Gandhi Nagar"
  ],
  authors: [{ name: "Mithila Enterprises" }],
  creator: "Mithila Enterprises",
  publisher: "Mithila Enterprises",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Mithila Enterprises | Premium Handloom Cotton, Linen & Luxury Textiles",
    description:
      "India's premier artisan fabric wholesaler and D2C textile destination. Certified pure linen, organic cotton, viscose, velvet, wool, and handwoven fabrics inspired by Madhubani heritage.",
    url: siteUrl,
    siteName: "Mithila Enterprises",
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 600,
        alt: "Mithila Enterprises Premium Textiles",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mithila Enterprises | Premium Handloom Cotton, Linen & Luxury Textiles",
    description:
      "India's premier artisan fabric wholesaler and D2C textile destination. Certified pure linen, organic cotton, viscose, velvet, and handwoven fabrics.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getSiteContentMap();
  const announcement = content["announcement"]?.body?.trim();
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <head>
        <StructuredData />
      </head>
      <body className="min-h-full flex flex-col font-sans relative overflow-x-hidden w-full pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
        {/* Google Tag Manager loads only after opt-in, never on admin/account/
            checkout/auth pages (src/components/AnalyticsConsent.tsx). */}
        <AnalyticsConsent />

        <Suspense fallback={null}>
          <AuthCallbackCatcher />
        </Suspense>
        <SiteChrome 
          announcement={announcement}
          header={<Header />}
          footer={<Footer />}
          cartDrawer={<CartDrawer />}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
