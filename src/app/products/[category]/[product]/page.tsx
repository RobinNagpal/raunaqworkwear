import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandBadge } from "@/components/Brand";
import { ColourSwatches } from "@/components/ColourSwatches";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { ImageGallery } from "@/components/ImageGallery";
import { ProductGrid } from "@/components/ProductCard";
import { SizeChart } from "@/components/SizeChart";
import { categories, formatPrice, getCategory, getProduct, relatedProducts } from "@/lib/catalog";
import { extendedSizesLine, keywordsForProduct, productGuides, productTitles } from "@/lib/seo";
import { site } from "@/lib/site";
import { sizeChartsFor } from "@/lib/sizeCharts";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.flatMap((c) => c.products.map((p) => ({ category: c.slug, product: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]/[product]">): Promise<Metadata> {
  const { category, product } = await params;
  const p = getProduct(category, product);
  if (!p) return {};
  const keywords = keywordsForProduct(p.slug, p.name);
  return {
    keywords,
    title: productTitles[p.slug] ?? `${p.name} | ${site.brand}`,
    description: `${site.brand} ${p.name} — ${formatPrice(p)}. ${p.features.slice(0, 3).map((f) => `${f}.`).join(" ")}`,
    openGraph: { images: p.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[category]/[product]">) {
  const { category: categorySlug, product: productSlug } = await params;
  const category = getCategory(categorySlug);
  const product = getProduct(categorySlug, productSlug);
  if (!category || !product) notFound();

  const related = relatedProducts(category, product);
  const sameCategory = related.every((r) => r.category.slug === category.slug);
  const message = `Hello ${site.name}, I would like a quote for "${product.name}". Quantity: , Sizes: `;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((i) => `${site.url}${i}`),
    brand: { "@type": "Brand", name: site.brand },
    manufacturer: { "@type": "Organization", name: site.legalName },
    ...(product.price != null && {
      offers: { "@type": "Offer", priceCurrency: "INR", price: product.price, availability: "https://schema.org/InStock" },
    }),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-safety-600">Home</Link> /{" "}
        <Link href="/products/" className="hover:text-safety-600">Products</Link> /{" "}
        <Link href={`/products/${category.slug}/`} className="hover:text-safety-600">{category.name}</Link>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <ImageGallery images={product.images} alt={product.name} />

        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <BrandBadge />
            <p className="text-sm font-bold uppercase tracking-wider text-safety-600">{category.name}</p>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900">{product.name}</h1>
          <p className="mt-4 text-3xl font-extrabold text-navy-800">{formatPrice(product)}</p>
          {product.moq && <p className="mt-1 text-sm text-slate-500">Minimum order quantity: {product.moq}</p>}
          <p className="mt-1 text-sm text-slate-500">
            Plus 5% GST. Bulk and custom-branding prices on request.{" "}
            <Link href="/guides/boiler-suit-hsn-code-and-gst-rate/" className="font-semibold text-navy-900 underline-offset-2 hover:underline">
              HSN code and GST rate
            </Link>
          </p>
          {productGuides[product.slug] && (
            <p className="mt-3 text-sm">
              <span className="font-semibold text-slate-600">Buying guide: </span>
              <Link href={productGuides[product.slug].href} className="font-bold text-safety-600 hover:underline">
                {productGuides[product.slug].label} →
              </Link>
            </p>
          )}

          <ColourSwatches product={product} />

          <div className="mt-6">
            <EnquiryButtons subject={`Quote: ${product.name}`} message={message} />
          </div>

          {product.specs.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-bold text-navy-900">Specifications</h2>
              <dl className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200">
                {product.specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-2 gap-4 px-4 py-2.5 text-sm odd:bg-slate-50">
                    <dt className="font-semibold text-slate-600">{k}</dt>
                    <dd className="text-navy-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {product.features.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-bold text-navy-900">Features</h2>
              <ul className="mt-3 space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-slate-700">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-safety-500" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <section className="mt-16" aria-labelledby="size-chart">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="size-chart" className="text-2xl font-extrabold text-navy-900">Size chart</h2>
          <Link href="/size-guide/" className="text-sm font-bold text-safety-600 hover:underline">
            Full size guide →
          </Link>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Not sure of your size? Tell us your measurements when you order. {extendedSizesLine} Custom sizes can be made on order.
        </p>
        <div className="mt-5 space-y-10">
          {sizeChartsFor(product).map((chart) => (
            <SizeChart key={chart.id} chart={chart} />
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-2xl font-extrabold text-navy-900">{sameCategory ? `More ${category.name}` : "Related products"}</h2>
          <ProductGrid items={related} />
        </section>
      )}
    </div>
  );
}
