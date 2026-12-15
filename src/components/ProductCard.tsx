import Image from "next/image";
import Link from "next/link";
import { BrandBadge } from "@/components/Brand";
import { ColourSwatches } from "@/components/ColourSwatches";
import { type Category, type Product, formatPrice, productHref } from "@/lib/catalog";

export function ProductCard({ category, product }: { category: Category; product: Product }) {
  return (
    <Link
      href={productHref(category, product)}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-safety-500 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-contain p-3 transition duration-500 ease-out group-hover:scale-110"
          />
        ) : null}
        {/* Bottom corner: some product photos have size labels printed along the top. */}
        <BrandBadge className="absolute bottom-2 left-2" />
      </div>
      <div className="flex flex-1 flex-col border-t border-slate-100 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-safety-600">{category.name}</p>
        <h3 className="mt-1 line-clamp-2 text-sm font-bold text-navy-900 transition group-hover:text-safety-600">{product.name}</h3>
        <ColourSwatches product={product} size="sm" />
        <p className="mt-auto pt-3 text-base font-extrabold text-navy-800">{formatPrice(product)}</p>
        {product.moq && <p className="text-xs text-slate-500">Min. order: {product.moq}</p>}
      </div>
    </Link>
  );
}

export function ProductGrid({ items }: { items: { category: Category; product: Product }[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map(({ category, product }) => (
        <ProductCard key={`${category.slug}/${product.slug}`} category={category} product={product} />
      ))}
    </div>
  );
}
