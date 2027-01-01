import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { ProductGrid } from "@/components/ProductCard";
import { PageHeader } from "@/components/Section";
import { categories, getCategory } from "@/lib/catalog";
import { categoryKeywordTags, categorySeo } from "@/lib/seo";
import { categoryKeywords } from "@/lib/keywords";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]">): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  // Categories without their own keyword group keep the site-wide keywords from the layout.
  const keywords = categoryKeywordTags[category.slug] ?? categoryKeywords(category.slug);
  const seo = categorySeo[category.slug];
  return { title: seo?.title ?? category.name, description: seo?.intro ?? category.description, ...(keywords && { keywords }) };
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const seo = categorySeo[category.slug];
  // The Boiler Suits page lists every boiler suit, coverall and dangri suit in the catalogue, cheapest first.
  const items = seo?.showAllBoilerSuits
    ? categories
        .flatMap((c) => c.products.map((product) => ({ category: c, product })))
        .filter(({ product }) => /boiler|coverall|dangri/i.test(product.name))
        .sort((a, b) => (a.product.price ?? Infinity) - (b.product.price ?? Infinity))
    : category.products.map((product) => ({ category, product }));

  return (
    <>
      <PageHeader
        title={seo?.h1 ?? category.name}
        intro={seo?.intro ?? category.description}
        crumbs={
          <>
            <Link href="/" className="hover:text-white">Home</Link> / <Link href="/products/" className="hover:text-white">Products</Link>
          </>
        }
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ProductGrid items={items} />
        <div className="mt-14 rounded-2xl bg-navy-50 p-8">
          <h2 className="text-xl font-extrabold text-navy-900">Looking for something specific?</h2>
          <p className="mt-2 text-slate-600">
            We make {category.name} in your colours, fabric and sizes, with your logo. Call us for a quote.
          </p>
          <div className="mt-5">
            <EnquiryButtons subject={`Enquiry: ${category.name}`} message={`Hello, I would like a quote for ${category.name}.`} />
          </div>
        </div>
      </div>
    </>
  );
}
