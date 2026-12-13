import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { ProductGrid } from "@/components/ProductCard";
import { PageHeader } from "@/components/Section";
import { categories, getCategory } from "@/lib/catalog";
import { categoryKeywords } from "@/lib/keywords";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]">): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  // Categories without their own keyword group keep the site-wide keywords from the layout.
  const keywords = categoryKeywords(category.slug);
  return { title: category.name, description: category.description, ...(keywords && { keywords }) };
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  return (
    <>
      <PageHeader
        title={category.name}
        intro={category.description}
        crumbs={
          <>
            <Link href="/" className="hover:text-white">Home</Link> / <Link href="/products/" className="hover:text-white">Products</Link>
          </>
        }
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ProductGrid items={category.products.map((product) => ({ category, product }))} />
        <div className="mt-14 rounded-2xl bg-navy-50 p-8">
          <h2 className="text-xl font-extrabold text-navy-900">Looking for something specific?</h2>
          <p className="mt-2 text-slate-600">
            We make {category.name.toLowerCase()} in your colours, fabric and sizes, with your logo. Call us for a quote.
          </p>
          <div className="mt-5">
            <EnquiryButtons subject={`Enquiry: ${category.name}`} message={`Hello, I would like a quote for ${category.name}.`} />
          </div>
        </div>
      </div>
    </>
  );
}
