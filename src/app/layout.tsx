import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import { connection } from "next/server";
import { headers } from "next/headers";
import "./globals.css";
import { SITE_CONFIG } from "@/data/content";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { QuoteModal } from "@/components/QuoteModal";
import { QuoteModalProvider } from "@/components/QuoteModalContext";
import { MotionProvider } from "@/components/MotionProvider";
import { StructuredData } from "@/components/StructuredData";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#b3263a",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} — Digital Marketing, Web Development & Growth Services`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "KarrierXcel delivers 40 structured services across Social Media Marketing, Paid Ads, Website Development, Graphic Design & Video Editing, SEO, and Lead Automation.",
  keywords: [
    "KarrierXcel",
    "social media marketing",
    "paid advertising services",
    "website design and development",
    "graphic design and video editing",
    "SEO and local SEO",
    "WhatsApp business automation",
    "CRM and lead management",
    "AI marketing automation",
    "Cuttack Odisha",
  ],
  authors: [{ name: SITE_CONFIG.brandName }],
  creator: SITE_CONFIG.developerCredit.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — Digital Marketing, Web Development & Growth Services`,
    description:
      "Social Media Marketing, Paid Advertising, Website Development, Design & Video, SEO, and Automation services tailored for growing businesses.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.brandName} — Digital Marketing, Web & Automation Services`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — Digital Marketing, Web Development & Growth Services`,
    description:
      "Full-suite digital services spanning Social Media, Paid Ads, Websites, Design & Video, SEO, and Lead Automation.",
    images: ["/images/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/images/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/images/apple-touch-icon.png", sizes: "180x180" }],
  },
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  const headersList = await headers();
  const nonce = headersList.get("x-nonce") ?? undefined;

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--red-600)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <MotionProvider>
          <QuoteModalProvider>
            <Navbar />
            <QuoteModal />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingWhatsApp />
          </QuoteModalProvider>
        </MotionProvider>

        <StructuredData nonce={nonce} />
      </body>
    </html>
  );
}
