import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileContactBar } from "@/components/MobileContactBar";
import { allKeywords } from "@/lib/keywords";
import { mapsHref, site } from "@/lib/site";
import "./globals.css";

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
    images: ["/images/company/manufacturing-unit.webp"],
  },
  icons: { icon: "/images/company/logo.webp" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.legalName,
  url: site.url,
  image: `${site.url}/images/company/manufacturing-unit.webp`,
  telephone: site.phones,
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
  sameAs: [site.indiamartUrl, site.tradeindiaUrl, site.justdialUrl],
  hasMap: mapsHref,
  areaServed: { "@type": "Country", name: "India" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      {/* pb-16 on phones leaves room for the fixed MobileContactBar. */}
      <body className="flex min-h-full flex-col pb-16 md:pb-0">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileContactBar />
      </body>
    </html>
  );
}
