import type { Metadata } from "next";
import { Barlow_Semi_Condensed } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileContactBar } from "@/components/MobileContactBar";
import { allKeywords } from "@/lib/keywords";
import { geo, mapsHref, site } from "@/lib/site";
import "./globals.css";

// Display font for headings (h1–h3); body text keeps the system font. Downloaded at
// build time and served from our own domain, so visitors make no request to Google.
const display = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} by ${site.name} | Boiler Suits, Coveralls & Dangri Suits Manufacturer in India`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [site.brand, ...allKeywords],
  openGraph: {
    type: "website",
    siteName: site.brand,
    // Preview shown when a link is shared on WhatsApp, LinkedIn, Facebook and so on.
    // Product pages use their own product photo instead.
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${site.brand} by ${site.legalName}: Boiler Suits, Coveralls and Industrial Uniforms`,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  // The SG logo on a white disc, so it shows on dark browser tabs too. favicon.ico (16, 32 and
  // 48 px) is for Google Search and older browsers, which also request /favicon.ico directly.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.legalName,
  url: site.url,
  image: `${site.url}/images/company/manufacturing-unit.webp`,
  telephone: site.phones,
  email: site.email,
  description: site.description,
  brand: { "@type": "Brand", name: site.brand },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
    streetAddress: site.address.street,
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating.value, reviewCount: site.rating.count },
  // Other profiles of the same business, so search engines and AI assistants link them.
  sameAs: [site.indiamartUrl, site.tradeindiaUrl, site.justdialUrl, site.exportersindiaUrl, site.aajjoUrl, mapsHref],
  geo: { "@type": "GeoCoordinates", ...geo },
  hasMap: mapsHref,
  areaServed: { "@type": "Country", name: "India" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full ${display.variable}`}>
      {/* pb-16 on phones leaves room for the fixed MobileContactBar. */}
      <body className="flex min-h-full flex-col pb-16 md:pb-0">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileContactBar />
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  );
}
