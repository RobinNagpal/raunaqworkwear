import type { Metadata } from "next";
import { pageKeywordTags } from "@/lib/seo";
import { ProductFinder } from "@/components/ProductFinder";
import { PageHeader } from "@/components/Section";
import { categories, productCount } from "@/lib/catalog";

export const metadata: Metadata = {
  keywords: pageKeywordTags["/products/"],
  title: "All Products",
  description: "Boiler Suits, Coveralls, Safety Dangri Suits, mechanic, worker and security uniforms with prices.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Our Products"
        intro={`${productCount} workwear products across ${categories.length} categories. Prices are per piece unless stated, plus 5% GST; bulk rates on request.`}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ProductFinder categories={categories} />
      </div>
    </>
  );
}
