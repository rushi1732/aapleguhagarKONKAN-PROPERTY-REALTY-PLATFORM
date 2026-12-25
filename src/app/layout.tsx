import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/env";
import { getSiteSettings } from "@/lib/repository";
import { organizationSchema, webSiteSchema } from "@/lib/seo";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import type { SiteSettings } from "@/lib/types";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#142B25",
  width: "device-width",
  initialScale: 1,
};

async function safeGetSettings(): Promise<SiteSettings | null> {
  try {
    return await getSiteSettings();
  } catch {
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await safeGetSettings();
  const defaultTitle =
    settings?.default_seo_title ||
    "Guhagar Property for Sale | Konkan Land & Real Estate – Aaple Guhagar";
  const defaultDescription =
    settings?.default_seo_description ||
    "Explore agricultural land, mango orchards, bungalows and coastal properties in Guhagar and across Konkan. Discover your dream property with Aaple Guhagar.";
  const ogImage = settings?.default_og_image_url || "/images/hero-guhagar-coast.jpg";
  const googleVerification =
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
    settings?.google_site_verification ||
    undefined;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: defaultTitle,
      template: "%s | Aaple Guhagar",
    },
    description: defaultDescription,
    keywords: [
      "Guhagar Property for Sale",
      "Guhagar Land for Sale",
      "Konkan Property",
      "Konkan Land for Sale",
      "Guhagar Real Estate",
      "Agricultural Land in Guhagar",
      "Mango Orchard for Sale in Konkan",
      "Bungalow for Sale in Guhagar",
      "Sea View Land in Konkan",
      "Ratnagiri Land for Sale",
    ],
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `${SITE_URL}/`,
      siteName: settings?.brand_name || "Aaple Guhagar",
      title: defaultTitle,
      description: defaultDescription,
      images: [
        {
          url: ogImage,
          width: 1280,
          height: 720,
          alt: "Guhagar Konkan coast aerial panorama",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: defaultDescription,
      images: [ogImage],
    },
    alternates: {
      canonical: `${SITE_URL}/`,
    },
    verification: googleVerification ? { google: googleVerification } : undefined,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await safeGetSettings();
  const ga4Id =
    process.env.NEXT_PUBLIC_GA4_ID || settings?.ga4_measurement_id || undefined;

  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoDevanagari.variable}`}
    >
      <body className="min-h-screen bg-ivory text-charcoal antialiased">
        <GoogleAnalytics measurementId={ga4Id} />
        {settings && (
          <>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(organizationSchema(settings)),
              }}
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(webSiteSchema(settings)),
              }}
            />
          </>
        )}
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
