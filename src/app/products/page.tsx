import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductCard";
import { PageHeader } from "@/components/Section";
import { categories, productCount } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "All Products",
  description: "Boiler suits, coveralls, safety dangri suits, mechanic, worker and security uniforms with prices.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Our Products"
        intro={`${productCount} workwear products across ${categories.length} categories. Prices are per piece unless stated; bulk rates on request.`}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap gap-2" aria-label="Categories">
          {categories.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              className="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-semibold text-navy-800 hover:border-safety-500 hover:text-safety-600"
            >
              {c.name} <span className="text-slate-400">({c.products.length})</span>
            </a>
          ))}
        </nav>
        {categories.map((c) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-24 pt-12">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-2xl font-extrabold text-navy-900">{c.name}</h2>
                <p className="text-slate-600">{c.description}</p>
              </div>
              <Link href={`/products/${c.slug}/`} className="text-sm font-bold text-safety-600 hover:underline">
                Open category →
              </Link>
            </div>
            <ProductGrid items={c.products.map((product) => ({ category: c, product }))} />
          </section>
        ))}
      </div>
    </>
  );
}
